/* =========================================================
   Vidhyajan Classes — NCERT online PDF reader
   Loads PDF.js only on this page, opens the chapter directly
   from jsDelivr (or raw.githubusercontent.com for >20 MB
   files), lays out page shells, lazy-renders pages near the
   viewport and provides zoom, page navigation, fit-to-width,
   full screen, download and a back link to the chapter list.
   ========================================================= */

(function () {
  "use strict";

  const VC = window.VC;
  const URLs = window.VC_NCERT_URLS;
  const Download = window.VC_NCERT_DOWNLOAD;
  const shell = document.getElementById("readerShell");
  if (!VC || !URLs || !shell) return;

  const html = VC.escapeHtml;
  const PDFJS_VERSION = "3.11.174";
  const PDFJS_BASE = `https://cdn.jsdelivr.net/npm/pdfjs-dist@${PDFJS_VERSION}`;
  const RANGE_CHUNK_SIZE = 512 * 1024;
  const RANGE_REQUEST_TIMEOUT = 25000;
  const MAX_CANVAS_PIXELS = 2.8e6;
  const MAX_RENDERED_PAGES = 18;
  const MIN_SCALE = 0.35;
  const MAX_SCALE = 4;
  const MAX_FIT_WIDTH = 1180;

  const el = {
    back: document.getElementById("readerBack"),
    title: document.getElementById("readerTitle"),
    subtitle: document.getElementById("readerSubtitle"),
    prev: document.getElementById("readerPrev"),
    next: document.getElementById("readerNext"),
    pageInput: document.getElementById("readerPageInput"),
    pageTotal: document.getElementById("readerPageTotal"),
    zoomOut: document.getElementById("readerZoomOut"),
    zoomIn: document.getElementById("readerZoomIn"),
    zoomLabel: document.getElementById("readerZoomLabel"),
    fit: document.getElementById("readerFit"),
    fullscreen: document.getElementById("readerFullscreen"),
    download: document.getElementById("readerDownload"),
    status: document.getElementById("readerStatus"),
    statusText: document.getElementById("readerStatusText"),
    viewport: document.getElementById("readerViewport"),
    pages: document.getElementById("readerPages"),
    loading: document.getElementById("readerLoading"),
    message: document.getElementById("readerMessage")
  };

  const params = new URLSearchParams(window.location.search);
  const resolved = URLs.resolve(params.get("class") || "", params.get("subject") || "", params.get("file") || "");

  const state = {
    doc: null,
    pdfjsPromise: null,
    totalPages: 0,
    pageStates: [],
    baseWidth: 595,
    baseHeight: 842,
    scale: 1,
    fitMode: true,
    currentPage: 1,
    starting: false,
    downloadBusy: false,
    renderQueue: [],
    activeRender: null,
    layout: null
  };

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  /* ---------- Layout chrome ---------- */

  function syncHeaderHeight() {
    const header = document.querySelector(".site-header");
    const height = header ? Math.round(header.getBoundingClientRect().height) : 72;
    document.documentElement.style.setProperty("--vc-header-h", `${height || 72}px`);
  }

  /* ---------- Status, panels and controls ---------- */

  function setStatus(text, spinning) {
    if (!text) {
      el.status.hidden = true;
      return;
    }
    el.status.hidden = false;
    el.status.classList.toggle("is-idle", !spinning);
    el.statusText.textContent = text;
  }

  function setControlsEnabled(enabled) {
    ["prev", "next", "pageInput", "zoomOut", "zoomIn", "fit", "fullscreen"].forEach((key) => {
      el[key].disabled = !enabled;
    });
    if (enabled) updatePageNav();
  }

  function backHref() {
    if (resolved) return resolved.chaptersHref;
    const classId = params.get("class");
    if (URLs.getClass(classId)) return URLs.href.classPage(classId);
    return "index.html";
  }

  function showMessage(options) {
    const settings = options || {};
    el.loading.hidden = true;
    el.message.hidden = false;
    el.message.innerHTML = `
      <div class="reader-panel__card">
        <span class="reader-panel__icon">${VC.icon("alert-circle")}</span>
        <h2>${html(settings.title || "Something went wrong")}</h2>
        <p>${html(settings.text || "")}</p>
        <div class="reader-panel__actions">
          ${settings.canRetry ? `<button class="btn btn--blue btn--sm" type="button" id="readerRetry">${VC.icon("refresh")} Try again</button>` : ""}
          ${settings.showDownload && resolved ? `<a class="btn btn--outline btn--sm" href="${html(resolved.primary)}" target="_blank" rel="noopener">${VC.icon("download")} Open PDF</a>` : ""}
          <a class="btn btn--outline btn--sm" href="${html(backHref())}">${VC.icon("chevron-left")} Back to chapters</a>
        </div>
      </div>`;
    const retry = document.getElementById("readerRetry");
    if (retry) retry.addEventListener("click", start);
    setControlsEnabled(false);
  }

  /* ---------- Loading PDF.js and the document ---------- */

  function loadPdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    if (!state.pdfjsPromise) {
      state.pdfjsPromise = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = `${PDFJS_BASE}/build/pdf.min.js`;
        script.async = true;
        script.onload = () => {
          if (window.pdfjsLib) {
            resolve(window.pdfjsLib);
          } else {
            state.pdfjsPromise = null;
            reject(new Error("The PDF engine did not initialise."));
          }
        };
        script.onerror = () => {
          state.pdfjsPromise = null;
          script.remove();
          reject(new Error("Could not load the PDF engine."));
        };
        document.head.appendChild(script);
      });
    }
    return state.pdfjsPromise;
  }

  function concatChunks(chunks, totalLength) {
    if (chunks.length === 1) return chunks[0];
    const result = new Uint8Array(totalLength);
    let offset = 0;
    chunks.forEach((chunk) => {
      result.set(chunk, offset);
      offset += chunk.byteLength;
    });
    return result;
  }

  async function fetchByteRange(url, begin, end, signal) {
    const expected = end - begin;
    if (expected <= 0) return new Uint8Array(0);

    const response = await fetch(url, {
      headers: { Range: `bytes=${begin}-${end - 1}` },
      signal,
      credentials: "omit"
    });
    if (!response.ok) {
      throw new Error(`The PDF server returned HTTP ${response.status}.`);
    }
    if (response.status === 206) {
      const buffer = await response.arrayBuffer();
      if (buffer.byteLength < expected) {
        throw new Error("The PDF server returned an incomplete range.");
      }
      return new Uint8Array(buffer, 0, expected);
    }

    // Some hosts ignore the Range header and return the complete file.
    if (!response.body || typeof response.body.getReader !== "function") {
      const buffer = await response.arrayBuffer();
      if (buffer.byteLength < end) {
        throw new Error("The PDF server returned an incomplete file.");
      }
      return new Uint8Array(buffer, begin, expected);
    }
    const reader = response.body.getReader();
    const chunks = [];
    let skip = begin;
    let remaining = expected;
    try {
      while (remaining > 0) {
        const { done, value } = await reader.read();
        if (done) break;
        let chunk = value;
        if (skip >= chunk.byteLength) {
          skip -= chunk.byteLength;
          continue;
        }
        if (skip > 0) {
          chunk = chunk.subarray(skip);
          skip = 0;
        }
        if (chunk.byteLength > remaining) chunk = chunk.subarray(0, remaining);
        chunks.push(chunk);
        remaining -= chunk.byteLength;
      }
    } finally {
      try {
        await reader.cancel();
      } catch (error) {
        /* The stream is already closed. */
      }
    }
    if (remaining > 0) {
      throw new Error("The PDF server returned an incomplete file.");
    }
    return concatChunks(chunks, expected);
  }

  function createRangeTransport(pdfjs, length, initialData, urls, callbacks) {
    const transport = new pdfjs.PDFDataRangeTransport(length, initialData);
    const controllers = new Set();
    let urlIndex = 0;
    let aborted = false;

    transport.requestDataRange = async function (begin, end) {
      if (aborted) return;
      const start = clamp(Math.floor(Number(begin) || 0), 0, length);
      const finish = clamp(Math.floor(Number(end) || 0), start, length);
      if (finish <= start) {
        transport.onDataRange(start, new Uint8Array(0));
        return;
      }
      let lastError = null;
      for (let attempt = 0; attempt < urls.length; attempt += 1) {
        if (aborted) return;
        const index = (urlIndex + attempt) % urls.length;
        const controller = typeof AbortController === "function" ? new AbortController() : null;
        let timer = 0;
        if (controller) {
          controllers.add(controller);
          timer = window.setTimeout(() => {
            try {
              controller.abort();
            } catch (error) {
              /* The request may already be finished. */
            }
          }, RANGE_REQUEST_TIMEOUT);
        }
        try {
          const chunk = await fetchByteRange(
            urls[index],
            start,
            finish,
            controller ? controller.signal : undefined
          );
          if (aborted) return;
          urlIndex = index;
          transport.onDataRange(start, chunk);
          return;
        } catch (error) {
          lastError = error;
          if (aborted) return;
        } finally {
          if (timer) window.clearTimeout(timer);
          if (controller) controllers.delete(controller);
        }
      }
      if (!aborted && callbacks && typeof callbacks.onError === "function") {
        callbacks.onError(lastError || new Error("The PDF range could not be loaded."));
      }
    };

    transport.abort = function () {
      aborted = true;
      controllers.forEach((controller) => {
        try {
          controller.abort();
        } catch (error) {
          /* Ignore requests that already finished. */
        }
      });
      controllers.clear();
    };

    return transport;
  }

  async function fetchInitialChunk(url, length, onController) {
    const controller = typeof AbortController === "function" ? new AbortController() : null;
    let timer = 0;
    if (controller) {
      if (typeof onController === "function") onController(controller);
      timer = window.setTimeout(() => {
        try {
          controller.abort();
        } catch (error) {
          /* The request may already be finished. */
        }
      }, RANGE_REQUEST_TIMEOUT);
    }
    try {
      return await fetchByteRange(
        url,
        0,
        Math.min(length, RANGE_CHUNK_SIZE),
        controller ? controller.signal : undefined
      );
    } finally {
      if (timer) window.clearTimeout(timer);
      if (typeof onController === "function") onController(null);
    }
  }

  async function openPdfDocument(pdfjs) {
    pdfjs.GlobalWorkerOptions.workerSrc = `${PDFJS_BASE}/build/pdf.worker.min.js`;
    const candidates = [resolved.primary, resolved.mirror].filter(
      (url, index, list) => Boolean(url) && list.indexOf(url) === index
    );
    const length = Number(resolved.chapter.size) || 0;
    if (!length) throw new Error("The PDF size is unavailable.");
    let lastError = null;

    // PDF.js range requests only work when the host exposes Content-Range
    // through CORS. Raw GitHub does not, so large files previously fell
    // back to a full download. Fetching byte ranges directly keeps page 1
    // independent of the total PDF size on every host.
    for (let index = 0; index < candidates.length; index += 1) {
      setStatus(
        index === 0 ? "Loading PDF…" : "Primary source unavailable — trying the backup source…",
        true
      );
      let initialData;
      try {
        initialData = await fetchInitialChunk(candidates[index], length);
      } catch (error) {
        lastError = error;
        continue;
      }

      const orderedUrls = candidates.slice(index).concat(candidates.slice(0, index));
      let rejectFatal = null;
      const fatalPromise = new Promise((resolve, reject) => {
        rejectFatal = reject;
      });
      const transport = createRangeTransport(pdfjs, length, initialData, orderedUrls, {
        onError(error) {
          if (rejectFatal) rejectFatal(error);
        }
      });
      let task = null;
      let settled = false;
      try {
        task = pdfjs.getDocument({
          range: transport,
          rangeChunkSize: RANGE_CHUNK_SIZE,
          cMapUrl: `${PDFJS_BASE}/cmaps/`,
          cMapPacked: true,
          standardFontDataUrl: `${PDFJS_BASE}/standard_fonts/`,
          withCredentials: false,
          disableAutoFetch: true
        });
        task.onProgress = ({ loaded, total }) => {
          if (settled) return;
          if (total) {
            setStatus(`Loading PDF… ${Math.min(100, Math.round((loaded / total) * 100))}%`, true);
          } else if (loaded) {
            setStatus(`Loading PDF… ${(loaded / (1024 * 1024)).toFixed(1)} MB`, true);
          }
        };
        const doc = await Promise.race([task.promise, fatalPromise]);
        settled = true;
        task.onProgress = null;
        return doc;
      } catch (error) {
        settled = true;
        lastError = error;
        transport.abort();
        if (task && typeof task.destroy === "function") {
          try {
            await task.destroy();
          } catch (destroyError) {
            /* Ignore cleanup errors and try the next mirror. */
          }
        }
      }
    }
    throw lastError || new Error("The PDF could not be loaded.");
  }

  /* ---------- Page layout and lazy rendering ---------- */

  function invalidateLayout() {
    state.layout = null;
  }

  function ensureLayout() {
    if (state.layout) return state.layout;
    const tops = [];
    const heights = [];
    state.pageStates.forEach((page) => {
      tops.push(page.shell.offsetTop);
      heights.push(page.shell.offsetHeight);
    });
    state.layout = { tops, heights };
    return state.layout;
  }

  function cancelPageRender(page) {
    page.token += 1;
    page.rendering = false;
    if (page.task) {
      const task = page.task;
      page.task = null;
      try {
        task.cancel();
      } catch (error) {
        /* The render task may already be finished. */
      }
      // Keep a handle on the cancelled task so the next render on the same
      // canvas can wait for PDF.js to release it first.
      page.settled = Promise.resolve(task.promise).catch(() => {});
    }
  }

  function resetPage(page) {
    cancelPageRender(page);
    page.rendered = false;
    page.failed = false;
    page.failedScale = 0;
    page.shell.classList.remove("is-rendered", "is-page-error");
    if (page.canvas.width || page.canvas.height) {
      page.canvas.width = 0;
      page.canvas.height = 0;
    }
    page.placeholder.innerHTML = `${VC.icon("file-text")}<span>Page ${page.number}</span>`;
  }

  async function renderPage(page) {
    if (!state.doc || page.rendered || page.rendering) return;
    if (page.failed && page.failedScale === state.scale) return;

    const pageScale = state.scale;
    const token = page.token + 1;
    page.token = token;
    page.rendering = true;

    try {
      if (page.settled) {
        // A previous render at another scale was cancelled on this canvas.
        // Wait for PDF.js to finish cancelling it before drawing again.
        const settled = page.settled;
        await settled;
        if (page.settled === settled) page.settled = null;
        if (token !== page.token || pageScale !== state.scale || !state.doc) return;
      }
      if (!page.page) page.page = await state.doc.getPage(page.number);
      if (token !== page.token || pageScale !== state.scale || !state.doc) return;

      const viewport = page.page.getViewport({ scale: pageScale });
      let outputScale = Math.min(window.devicePixelRatio || 1, 2);
      const pixels = viewport.width * viewport.height * outputScale * outputScale;
      if (pixels > MAX_CANVAS_PIXELS) outputScale *= Math.sqrt(MAX_CANVAS_PIXELS / pixels);

      const canvas = page.canvas;
      canvas.width = Math.max(1, Math.floor(viewport.width * outputScale));
      canvas.height = Math.max(1, Math.floor(viewport.height * outputScale));
      const ratio = `${viewport.width} / ${viewport.height}`;
      if (page.shell.style.aspectRatio !== ratio) {
        page.shell.style.aspectRatio = ratio;
        invalidateLayout();
      }

      const context = canvas.getContext("2d", { alpha: false });
      const task = page.page.render({
        canvasContext: context,
        viewport,
        transform: outputScale !== 1 ? [outputScale, 0, 0, outputScale, 0, 0] : null
      });
      page.task = task;
      await task.promise;
      if (token !== page.token || pageScale !== state.scale) return;
      page.task = null;
      page.rendering = false;
      page.rendered = true;
      page.failed = false;
      page.shell.classList.add("is-rendered");
    } catch (error) {
      // A stale attempt (cancelled by a zoom, resize or newer render) leaves
      // the page state to the attempt that superseded it.
      if (token !== page.token) return;
      page.rendering = false;
      page.task = null;
      if (error && error.name === "RenderingCancelledException") return;
      page.failed = true;
      page.failedScale = pageScale;
      page.shell.classList.add("is-page-error");
      page.placeholder.innerHTML = `${VC.icon("alert-circle")}<span>Page ${page.number} could not be drawn</span>`;
      console.warn(`NCERT reader: page ${page.number} could not be rendered.`, error);
    }
  }

  function pruneRenderedPages() {
    const rendered = state.pageStates.filter((page) => page.rendered);
    if (rendered.length <= MAX_RENDERED_PAGES) return;
    const current = state.currentPage;
    const candidates = rendered
      .filter((page) => Math.abs(page.number - current) > 2)
      .sort((a, b) => Math.abs(b.number - current) - Math.abs(a.number - current));
    const excess = rendered.length - MAX_RENDERED_PAGES;
    for (let index = 0; index < Math.min(excess, candidates.length); index += 1) {
      resetPage(candidates[index]);
    }
  }

  function pumpRenderQueue() {
    if (!state.doc || state.activeRender) return;
    while (state.renderQueue.length) {
      const page = state.renderQueue.shift();
      if (!page || !page.shell.isConnected) continue;
      if (page.rendered || page.rendering) continue;
      if (page.failed && page.failedScale === state.scale) continue;
      state.activeRender = page;
      const job = Promise.resolve(renderPage(page));
      job
        .catch(() => {})
        .then(() => {
          if (state.activeRender === page) state.activeRender = null;
          if (!state.doc) return;
          pruneRenderedPages();
          pumpRenderQueue();
        });
      return;
    }
  }

  function renderNearPages() {
    if (!state.doc || !state.pageStates.length) return;
    const layout = ensureLayout();
    const viewport = el.viewport;
    const scrollTop = viewport.scrollTop;
    const viewportHeight = viewport.clientHeight;
    const ahead = Math.max(viewportHeight * 2.5, 1600);
    const behind = Math.max(viewportHeight * 0.75, 600);
    const top = scrollTop - behind;
    const bottom = scrollTop + viewportHeight + ahead;
    const visibleEnd = scrollTop + viewportHeight;
    const visible = [];
    const after = [];
    const before = [];

    state.pageStates.forEach((page, index) => {
      if (page.rendered) return;
      if (page.failed && page.failedScale === state.scale) return;
      const pageTop = layout.tops[index];
      const pageBottom = pageTop + layout.heights[index];
      if (pageBottom < top || pageTop > bottom) return;
      if (pageBottom >= scrollTop && pageTop <= visibleEnd) visible.push(page);
      else if (pageTop > visibleEnd) after.push(page);
      else before.push(page);
    });

    visible.sort(
      (a, b) => Math.abs(a.number - state.currentPage) - Math.abs(b.number - state.currentPage)
    );
    after.sort((a, b) => a.number - b.number);
    before.sort((a, b) => b.number - a.number);

    const desired = visible.concat(after, before);
    const desiredNumbers = new Set(desired.map((page) => page.number));
    const active = state.activeRender;
    if (active && !desiredNumbers.has(active.number)) {
      state.activeRender = null;
      cancelPageRender(active);
    }

    state.renderQueue = desired.filter(
      (page) =>
        !page.rendered &&
        !page.rendering &&
        !(page.failed && page.failedScale === state.scale)
    );
    pumpRenderQueue();
  }

  /* ---------- Zoom and fit to width ---------- */

  function fitWidth() {
    const styles = window.getComputedStyle(el.pages);
    const horizontalPadding = (parseFloat(styles.paddingLeft) || 0) + (parseFloat(styles.paddingRight) || 0);
    const available = Math.min(Math.max(180, el.viewport.clientWidth - horizontalPadding), MAX_FIT_WIDTH);
    return {
      available,
      scale: clamp(available / state.baseWidth, MIN_SCALE, MAX_SCALE)
    };
  }

  function applyScale(nextScale, options) {
    if (!state.doc) return;
    const settings = options || {};
    const fit = Boolean(settings.fit);
    const rawScale = clamp(Number(nextScale) || 1, MIN_SCALE, MAX_SCALE);
    const scale = fit ? rawScale : Math.round(rawScale * 100) / 100;
    // In fit mode the CSS width is floored against the measured space so
    // rounding the scale can never introduce a horizontal scrollbar.
    const widthPx = fit
      ? Math.floor(Math.min(state.baseWidth * scale, settings.available || Infinity))
      : Math.round(state.baseWidth * scale);
    const anchor = state.pageStates[state.currentPage - 1];
    const viewportTop = el.viewport.scrollTop;
    const beforeTop = anchor ? anchor.shell.offsetTop : 0;
    const beforeHeight = anchor ? Math.max(1, anchor.shell.offsetHeight) : 1;
    const relative = anchor ? (viewportTop - beforeTop) / beforeHeight : 0;

    state.scale = scale;
    state.fitMode = fit;
    state.renderQueue = [];
    if (state.activeRender) {
      cancelPageRender(state.activeRender);
      state.activeRender = null;
    }
    el.pages.style.setProperty("--pdf-page-width", `${widthPx}px`);
    el.zoomLabel.textContent = `${Math.round(scale * 100)}%`;
    el.fit.setAttribute("aria-pressed", String(state.fitMode));
    state.pageStates.forEach(resetPage);
    invalidateLayout();

    if (anchor && settings.keepPosition !== false) {
      const restoredTop = anchor.shell.offsetTop + relative * anchor.shell.offsetHeight;
      el.viewport.scrollTop = Math.max(0, restoredTop);
    }

    window.requestAnimationFrame(() => {
      if (!state.doc) return;
      renderNearPages();
      setCurrentPage(computeCurrentPage());
    });
  }

  function applyFitWidth(keepPosition) {
    if (!state.doc) return;
    const fit = fitWidth();
    applyScale(fit.scale, { fit: true, available: fit.available, keepPosition: keepPosition !== false });
  }

  function zoomBy(factor) {
    if (!state.doc) return;
    applyScale(state.scale * factor, { fit: false, keepPosition: true });
  }

  /* ---------- Page navigation ---------- */

  function computeCurrentPage() {
    if (!state.pageStates.length) return 1;
    const viewport = el.viewport;
    if (viewport.scrollTop + viewport.clientHeight >= viewport.scrollHeight - 4) {
      return state.totalPages;
    }
    const layout = ensureLayout();
    const marker = viewport.scrollTop + Math.min(viewport.clientHeight * 0.3, 220);
    let current = 1;
    for (let index = 0; index < layout.tops.length; index += 1) {
      if (layout.tops[index] <= marker + 2) current = index + 1;
      else break;
    }
    return current;
  }

  function updatePageNav() {
    const total = state.totalPages || 0;
    const page = state.currentPage || 1;
    el.prev.disabled = !state.doc || page <= 1;
    el.next.disabled = !state.doc || page >= total;
    el.pageInput.disabled = !state.doc;
    el.pageInput.max = String(total || 1);
  }

  function setCurrentPage(number, forceInput) {
    const total = state.totalPages || 1;
    const page = clamp(Math.round(Number(number)) || 1, 1, total);
    state.currentPage = page;
    if (forceInput || document.activeElement !== el.pageInput) el.pageInput.value = String(page);
    updatePageNav();
  }

  function goToPage(number) {
    if (!state.doc) return;
    const total = state.totalPages;
    const target = clamp(Math.round(Number(number)) || 1, 1, total);
    const page = state.pageStates[target - 1];
    if (!page) return;
    const layout = ensureLayout();
    setCurrentPage(target, true);
    const top = Math.max(0, layout.tops[target - 1] - 14);
    // Jump straight to the requested page so intermediate pages are not
    // queued for rendering (vertical scrolling itself stays continuous).
    if (typeof el.viewport.scrollTo === "function") {
      el.viewport.scrollTo({ top, behavior: "auto" });
    } else {
      el.viewport.scrollTop = top;
    }
    renderNearPages();
    window.requestAnimationFrame(() => {
      if (!state.doc) return;
      renderNearPages();
      setCurrentPage(computeCurrentPage());
    });
  }

  /* ---------- Full screen ---------- */

  function fullscreenElement() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }

  function isPseudoFullscreen() {
    return shell.classList.contains("is-pseudo-fullscreen");
  }

  function isFullscreen() {
    return Boolean(fullscreenElement()) || isPseudoFullscreen();
  }

  function updateFullscreenUI() {
    const active = isFullscreen();
    el.fullscreen.setAttribute("aria-pressed", String(active));
    el.fullscreen.setAttribute("aria-label", active ? "Exit full screen" : "Enter full screen");
    el.fullscreen.title = active ? "Exit full screen" : "Full screen";
    el.fullscreen.innerHTML = VC.icon(active ? "minimize" : "maximize");
  }

  function handleFullscreenChange() {
    updateFullscreenUI();
    window.setTimeout(syncHeaderHeight, 60);
    window.setTimeout(() => {
      if (state.doc && state.fitMode) applyFitWidth(true);
    }, 120);
  }

  function toggleFullscreen() {
    if (isPseudoFullscreen()) {
      shell.classList.remove("is-pseudo-fullscreen");
      updateFullscreenUI();
      handleFullscreenChange();
      return;
    }
    if (fullscreenElement()) {
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (exit) {
        const result = exit.call(document);
        if (result && typeof result.catch === "function") result.catch(() => {});
      }
      return;
    }
    const request = shell.requestFullscreen || shell.webkitRequestFullscreen;
    if (request) {
      const result = request.call(shell);
      if (result && typeof result.then === "function") {
        result.catch(() => {
          shell.classList.add("is-pseudo-fullscreen");
          handleFullscreenChange();
        });
      }
    } else {
      shell.classList.add("is-pseudo-fullscreen");
      handleFullscreenChange();
    }
  }

  /* ---------- Document setup ---------- */

  async function setupDocument(doc) {
    state.totalPages = doc.numPages;
    el.pageTotal.textContent = `/ ${doc.numPages}`;
    el.pageInput.max = String(doc.numPages);

    const firstPage = await doc.getPage(1);
    const baseViewport = firstPage.getViewport({ scale: 1 });
    state.baseWidth = baseViewport.width || 595;
    state.baseHeight = baseViewport.height || 842;

    el.pages.innerHTML = "";
    state.pageStates = [];
    const fragment = document.createDocumentFragment();
    for (let number = 1; number <= doc.numPages; number += 1) {
      const pageShell = document.createElement("div");
      pageShell.className = "pdf-page";
      pageShell.dataset.page = String(number);
      pageShell.style.aspectRatio = `${state.baseWidth} / ${state.baseHeight}`;

      const canvas = document.createElement("canvas");
      canvas.setAttribute("role", "img");
      canvas.setAttribute("aria-label", `Page ${number} of ${doc.numPages}`);

      const placeholder = document.createElement("div");
      placeholder.className = "pdf-page__placeholder";
      placeholder.innerHTML = `${VC.icon("file-text")}<span>Page ${number}</span>`;

      pageShell.appendChild(canvas);
      pageShell.appendChild(placeholder);
      fragment.appendChild(pageShell);

      state.pageStates.push({
        number,
        shell: pageShell,
        canvas,
        placeholder,
        page: null,
        rendered: false,
        rendering: false,
        failed: false,
        failedScale: 0,
        task: null,
        token: 0,
        settled: null
      });
    }
    el.pages.appendChild(fragment);
    invalidateLayout();

    el.loading.hidden = true;
    el.pageInput.value = "1";
    state.currentPage = 1;
    el.viewport.scrollTop = 0;
    setControlsEnabled(true);
    applyFitWidth(false);
    updatePageNav();
    setStatus(null);

    window.requestAnimationFrame(() => {
      if (!state.doc) return;
      renderNearPages();
      setCurrentPage(computeCurrentPage());
    });
  }

  function cleanupDocument() {
    state.renderQueue = [];
    state.activeRender = null;
    state.pageStates.forEach(cancelPageRender);
    if (state.doc) {
      try {
        state.doc.destroy();
      } catch (error) {
        /* Ignore destroy errors while retrying. */
      }
    }
    state.doc = null;
    state.pageStates = [];
    state.totalPages = 0;
    state.currentPage = 1;
    invalidateLayout();
    el.pages.innerHTML = "";
    el.pageTotal.textContent = "/ –";
    el.pageInput.value = "1";
    el.zoomLabel.textContent = "–";
    el.fit.setAttribute("aria-pressed", "true");
  }

  async function start() {
    if (!resolved || state.starting) return;
    state.starting = true;
    cleanupDocument();
    el.message.hidden = true;
    el.loading.hidden = false;
    setControlsEnabled(false);
    setStatus("Loading PDF engine…", true);

    try {
      const pdfjs = await loadPdfJs();
      const doc = await openPdfDocument(pdfjs);
      state.doc = doc;
      await setupDocument(doc);
    } catch (error) {
      console.warn("NCERT reader:", error);
      setStatus(null);
      showMessage({
        title: "This PDF could not be opened",
        text: "Both the primary and backup sources failed. Check your internet connection and try again, or open the original PDF directly.",
        canRetry: true,
        showDownload: true
      });
    } finally {
      state.starting = false;
    }
  }

  /* ---------- Download ---------- */

  function bindDownload() {
    if (!resolved) {
      el.download.hidden = true;
      return;
    }
    el.download.href = resolved.primary;
    el.download.setAttribute("download", resolved.downloadName);
    el.download.title = `Download ${resolved.downloadName}`;
    el.download.setAttribute("aria-label", `Download ${resolved.chapter.label} PDF`);
    if (!Download) return;

    el.download.addEventListener("click", async (event) => {
      event.preventDefault();
      if (state.downloadBusy) return;
      state.downloadBusy = true;
      const label = el.download.querySelector(".reader-tool__label");
      const initialLabel = label ? label.textContent : "";
      el.download.classList.add("is-busy");
      el.download.setAttribute("aria-busy", "true");
      if (label) label.textContent = "Downloading…";

      try {
        await Download.download(resolved, {
          filename: resolved.downloadName,
          onProgress(loaded, total) {
            if (!label) return;
            label.textContent = total
              ? `Downloading ${Math.min(100, Math.round((loaded / total) * 100))}%`
              : `Downloading ${(loaded / (1024 * 1024)).toFixed(1)} MB`;
          }
        });
        if (typeof VC.toast === "function") {
          VC.toast(`${resolved.chapter.label} PDF download started.`);
        }
      } catch (error) {
        Download.fallbackOpen(resolved);
        if (typeof VC.toast === "function") {
          VC.toast("Direct download was blocked, so the PDF was opened in a new tab. Save it from there.", "error");
        }
      } finally {
        state.downloadBusy = false;
        el.download.classList.remove("is-busy");
        el.download.removeAttribute("aria-busy");
        if (label) label.textContent = initialLabel;
      }
    });
  }

  /* ---------- Events ---------- */

  function bindEvents() {
    el.prev.addEventListener("click", () => goToPage(state.currentPage - 1));
    el.next.addEventListener("click", () => goToPage(state.currentPage + 1));
    el.zoomOut.addEventListener("click", () => zoomBy(1 / 1.2));
    el.zoomIn.addEventListener("click", () => zoomBy(1.2));
    el.fit.addEventListener("click", () => applyFitWidth(true));
    el.fullscreen.addEventListener("click", toggleFullscreen);

    let swallowNextChange = false;

    function commitPageInput() {
      const value = parseInt(el.pageInput.value, 10);
      if (!Number.isFinite(value) || !state.doc) {
        el.pageInput.value = String(state.currentPage || 1);
        return;
      }
      goToPage(value);
    }

    el.pageInput.addEventListener("change", () => {
      if (swallowNextChange) {
        swallowNextChange = false;
        return;
      }
      commitPageInput();
    });
    el.pageInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        swallowNextChange = true;
        commitPageInput();
        el.pageInput.blur();
        window.setTimeout(() => {
          swallowNextChange = false;
        }, 0);
      } else if (event.key === "Escape") {
        swallowNextChange = true;
        el.pageInput.value = String(state.currentPage || 1);
        el.pageInput.blur();
        window.setTimeout(() => {
          swallowNextChange = false;
        }, 0);
      }
    });
    el.pageInput.addEventListener("focus", () => el.pageInput.select());

    let scrollTicking = false;
    el.viewport.addEventListener(
      "scroll",
      () => {
        if (scrollTicking) return;
        scrollTicking = true;
        window.requestAnimationFrame(() => {
          scrollTicking = false;
          if (!state.doc) return;
          renderNearPages();
          setCurrentPage(computeCurrentPage());
        });
      },
      { passive: true }
    );

    let resizeTimer = 0;
    window.addEventListener("resize", () => {
      syncHeaderHeight();
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (state.doc && state.fitMode) applyFitWidth(true);
      }, 140);
    });

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("webkitfullscreenchange", handleFullscreenChange);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && isPseudoFullscreen()) {
        shell.classList.remove("is-pseudo-fullscreen");
        updateFullscreenUI();
        handleFullscreenChange();
      }
    });
  }

  /* ---------- Boot ---------- */

  syncHeaderHeight();
  if (window.ResizeObserver) {
    const header = document.querySelector(".site-header");
    if (header) new ResizeObserver(syncHeaderHeight).observe(header);
  }
  bindEvents();

  if (!resolved) {
    document.title = "Chapter not found — Vidhyajan Classes";
    el.title.textContent = "Chapter not found";
    el.subtitle.textContent = "NCERT digital library";
    el.back.href = backHref();
    el.download.hidden = true;
    setStatus(null);
    showMessage({
      title: "Chapter not found",
      text: "The class, subject or file in this link is not part of the digital library. Go back to the chapter list to choose a file.",
      canRetry: false,
      showDownload: false
    });
    return;
  }

  document.title = `${resolved.chapter.label} · Class ${resolved.classId} ${resolved.subject.name} — Vidhyajan Classes`;
  el.title.textContent = `${resolved.chapter.label} · Class ${resolved.classId} ${resolved.subject.name}`;
  el.subtitle.textContent = `${resolved.chapter.file} · ${URLs.plural(resolved.chapter.pages || 0, "page")} · ${URLs.formatBytes(resolved.chapter.size)}`;
  el.back.href = resolved.chaptersHref;
  el.back.setAttribute("aria-label", `Back to Class ${resolved.classId} ${resolved.subject.name} chapters`);
  bindDownload();
  start();
})();
