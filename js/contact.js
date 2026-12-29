/* =========================================================
   Vidhyajan Classes — local contact message preparation
   No network request is made.
   ========================================================= */

(function () {
  "use strict";

  const form = document.getElementById("contactForm");
  if (!form) return;

  const VC = window.VC;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const alertBox = document.getElementById("contactAlert");
  const result = document.getElementById("contactResult");
  const resultText = document.getElementById("contactResultText");
  const preview = document.getElementById("contactPreview");

  function fieldOf(name) {
    return form.querySelector(`[name="${name}"]`);
  }

  function setError(name, hasError) {
    const input = fieldOf(name);
    if (!input) return;
    const field = input.closest(".field");
    if (!field) return;
    field.classList.toggle("has-error", hasError);
    const error = field.querySelector(".field-error");
    if (error) error.hidden = !hasError;
  }

  function showAlert(message) {
    if (!alertBox) return;
    alertBox.hidden = false;
    alertBox.textContent = message;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (alertBox) alertBox.hidden = true;

    const name = fieldOf("name").value.trim();
    const email = fieldOf("email").value.trim();
    const topic = fieldOf("topic").value;
    const message = fieldOf("message").value.trim();

    const nameValid = name.length >= 2;
    const emailValid = emailPattern.test(email);
    const topicValid = Boolean(topic);
    const messageValid = message.length >= 20;

    setError("name", !nameValid);
    setError("email", !emailValid);
    setError("topic", !topicValid);
    setError("message", !messageValid);

    if (!nameValid || !emailValid || !topicValid || !messageValid) {
      showAlert("Please correct the highlighted fields. The message needs at least 20 characters.");
      const firstInvalid = form.querySelector(".field.has-error input, .field.has-error select, .field.has-error textarea");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const tr = (value) => (VC && typeof VC.t === "function" ? VC.t(value) : value);
    const composed = [
      tr("Vidhyajan Classes — content correction / feedback"),
      "",
      `${tr("From:")} ${name} <${email}>`,
      `${tr("Topic:")} ${tr(topic)}`,
      "",
      message,
      "",
      tr("Prepared with the Vidhyajan Classes demo contact form."),
      tr("Note: this message was not transmitted by the website.")
    ].join("\n");

    if (preview) preview.value = composed;
    if (result) result.hidden = false;
    if (resultText) {
      resultText.textContent = "Your message has been prepared locally. Because this demo has no backend, it has not been sent. Copy it into your email client or another channel you trust.";
    }
    if (result) {
      result.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    VC.toast("Message prepared locally — nothing was sent.");
  });

  const copyButton = document.getElementById("copyContactMessage");
  if (copyButton) {
    copyButton.addEventListener("click", async () => {
      if (!preview || !preview.value) return;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(preview.value);
          VC.toast("Message copied to the clipboard.");
          return;
        }
        throw new Error("Clipboard API unavailable");
      } catch (error) {
        preview.focus();
        preview.select();
        let copied = false;
        try {
          copied = document.execCommand("copy");
        } catch (copyError) {
          copied = false;
        }
        VC.toast(copied ? "Message copied to the clipboard." : "Select the preview and copy it manually.");
      }
    });
  }

  const resetButton = document.getElementById("resetContactForm");
  if (resetButton) {
    resetButton.addEventListener("click", () => {
      form.reset();
      form.querySelectorAll(".field").forEach((field) => field.classList.remove("has-error"));
      form.querySelectorAll(".field-error").forEach((error) => { error.hidden = true; });
      if (preview) preview.value = "";
      if (result) result.hidden = true;
      if (alertBox) alertBox.hidden = true;
      const first = fieldOf("name");
      if (first) first.focus();
    });
  }
})();
