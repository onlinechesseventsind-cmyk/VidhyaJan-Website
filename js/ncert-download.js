/* =========================================================
   Vidhyajan Classes — NCERT PDF download helper
   Cross-origin links ignore the HTML "download" attribute, so
   the PDF is fetched as a Blob first and then saved through a
   temporary object URL. Every download tries the primary host
   and falls back to the mirror URL if the first request fails.
   ========================================================= */

(function () {
  "use strict";

  function uniqueUrls(resolved) {
    return [resolved.primary, resolved.mirror].filter(
      (url, index, list) => Boolean(url) && list.indexOf(url) === index
    );
  }

  async function readBody(response, onProgress) {
    const total = Number(response.headers.get("content-length")) || 0;
    if (response.body && typeof response.body.getReader === "function") {
      const reader = response.body.getReader();
      const chunks = [];
      let loaded = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        loaded += value.byteLength;
        if (typeof onProgress === "function") onProgress(loaded, total);
      }
      return new Blob(chunks, {
        type: response.headers.get("content-type") || "application/pdf"
      });
    }
    const blob = await response.blob();
    if (typeof onProgress === "function") onProgress(blob.size, blob.size);
    return blob;
  }

  async function fetchFirst(resolved, onProgress) {
    const urls = uniqueUrls(resolved);
    let lastError = null;
    for (let index = 0; index < urls.length; index += 1) {
      const url = urls[index];
      try {
        const response = await fetch(url, { mode: "cors", credentials: "omit" });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const blob = await readBody(response, (loaded, total) => {
          if (typeof onProgress === "function") onProgress(loaded, total, index);
        });
        if (!blob.size) throw new Error("Empty response");
        return { blob, source: url };
      } catch (error) {
        lastError = error;
      }
    }
    throw lastError || new Error("Download failed");
  }

  function saveBlob(blob, filename) {
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = filename || "document.pdf";
    link.rel = "noopener";
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 60000);
  }

  async function download(resolved, options) {
    const settings = options || {};
    const result = await fetchFirst(resolved, settings.onProgress);
    saveBlob(result.blob, settings.filename || resolved.downloadName);
    return { size: result.blob.size, source: result.source };
  }

  function fallbackOpen(resolved) {
    const urls = uniqueUrls(resolved);
    if (!urls.length) return false;
    const link = document.createElement("a");
    link.href = urls[0];
    link.target = "_blank";
    link.rel = "noopener";
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    link.remove();
    return true;
  }

  window.VC_NCERT_DOWNLOAD = {
    download,
    fallbackOpen,
    fetchFirst
  };
})();
