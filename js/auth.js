/* =========================================================
   Vidhyajan Classes — local demo authentication
   No server, no password storage, no security claims.
   ========================================================= */

(function () {
  "use strict";

  const VC = window.VC;
  const html = VC.escapeHtml;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  document.querySelectorAll("[data-toggle-password]").forEach((button) => {
    button.addEventListener("click", () => {
      const input = document.getElementById(button.dataset.togglePassword);
      if (!input) return;
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      button.innerHTML = `<span>${VC.icon(show ? "eye-off" : "eye")}</span>`;
      button.setAttribute("aria-pressed", String(show));
      button.setAttribute("aria-label", show ? "Hide password" : "Show password");
    });
  });

  function setFieldError(form, fieldName, hasError, message) {
    const field = form.querySelector(`[data-field="${fieldName}"]`);
    if (!field) return;
    field.classList.toggle("has-error", hasError);
    const error = field.querySelector(".field-error");
    if (error) {
      error.hidden = !hasError;
      if (hasError && message) error.textContent = message;
    }
  }

  function showAlert(message, isError) {
    const alert = document.getElementById("authAlert");
    if (!alert) return;
    alert.hidden = false;
    alert.textContent = message;
    alert.classList.toggle("form-alert--error", Boolean(isError));
    alert.classList.toggle("form-alert", !isError);
  }

  function hideAlert() {
    const alert = document.getElementById("authAlert");
    if (alert) alert.hidden = true;
  }

  const accountsKey = "vcDemoAccounts";
  function accounts() {
    const value = VC.getStorage(accountsKey, []);
    return Array.isArray(value) ? value : [];
  }

  function saveAccount(user) {
    const list = accounts().filter((item) => item.email !== user.email);
    list.unshift(user);
    VC.setStorage(accountsKey, list.slice(0, 8));
  }

  function finishAuth(user, message) {
    VC.setStorage("vcUser", user);
    VC.updateAuthUI();
    showAlert(message, false);
    window.setTimeout(() => {
      window.location.href = VC.url("dashboard/index.html");
    }, 750);
  }

  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    const existing = VC.getUser();
    const existingEl = document.getElementById("existingSession");
    if (existing && existingEl) {
      existingEl.hidden = false;
      existingEl.innerHTML = `
        <div class="form-alert" style="margin-bottom:0.9rem;">
          <strong>Already signed in as ${html(existing.name || existing.email)}.</strong>
          <div style="margin-top:0.5rem;display:flex;gap:0.5rem;flex-wrap:wrap;">
            <a class="btn btn--blue btn--sm" href="${VC.url("dashboard/index.html")}">Open dashboard</a>
            <button class="btn btn--outline btn--sm" type="button" id="switchAccount">Use another account</button>
          </div>
        </div>`;
      const switchButton = document.getElementById("switchAccount");
      if (switchButton) {
        switchButton.addEventListener("click", () => {
          VC.removeStorage("vcUser");
          existingEl.hidden = true;
          VC.updateAuthUI();
          VC.toast("Demo session cleared. You can sign in again.");
        });
      }
    }

    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      hideAlert();
      const emailInput = document.getElementById("loginEmail");
      const passwordInput = document.getElementById("loginPassword");
      const email = emailInput.value.trim().toLowerCase();
      const password = passwordInput.value;

      let valid = true;
      const emailValid = emailPattern.test(email);
      setFieldError(loginForm, "email", !emailValid);
      if (!emailValid) valid = false;

      const passwordValid = password.length >= 6;
      setFieldError(loginForm, "password", !passwordValid);
      if (!passwordValid) valid = false;

      if (!valid) {
        showAlert("Please correct the highlighted fields before continuing.", true);
        const firstInvalid = loginForm.querySelector(".field.has-error input");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const account = accounts().find((item) => item.email === email);
      const user = {
        name: account && account.name ? account.name : email.split("@")[0],
        email,
        createdAt: account && account.createdAt ? account.createdAt : new Date().toISOString(),
        demo: true
      };
      finishAuth(user, "Demo login successful. Redirecting to your dashboard…");
    });
  }

  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", (event) => {
      event.preventDefault();
      hideAlert();

      const nameInput = document.getElementById("registerName");
      const emailInput = document.getElementById("registerEmail");
      const passwordInput = document.getElementById("registerPassword");
      const confirmInput = document.getElementById("registerConfirm");
      const termsInput = document.getElementById("registerTerms");

      const name = nameInput.value.trim();
      const email = emailInput.value.trim().toLowerCase();
      const password = passwordInput.value;
      const confirm = confirmInput.value;

      let valid = true;

      const nameValid = name.length >= 2;
      setFieldError(registerForm, "name", !nameValid);
      if (!nameValid) valid = false;

      const emailValid = emailPattern.test(email);
      setFieldError(registerForm, "email", !emailValid);
      if (!emailValid) valid = false;

      const passwordValid = password.length >= 6;
      setFieldError(registerForm, "password", !passwordValid);
      if (!passwordValid) valid = false;

      const confirmValid = confirm.length >= 6 && confirm === password;
      setFieldError(registerForm, "confirm", !confirmValid);
      if (!confirmValid) valid = false;

      const termsError = registerForm.querySelector('[data-error="terms"]');
      if (termsError) termsError.hidden = Boolean(termsInput.checked);
      if (!termsInput.checked) valid = false;

      if (!valid) {
        showAlert("Please complete each field and accept the demo limitation.", true);
        const firstInvalid = registerForm.querySelector(".field.has-error input, input#registerTerms:not(:checked)");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const user = {
        name,
        email,
        createdAt: new Date().toISOString(),
        demo: true
      };
      saveAccount(user);
      finishAuth(user, "Demo account created in this browser. Redirecting…");
      registerForm.reset();
    });
  }
})();
