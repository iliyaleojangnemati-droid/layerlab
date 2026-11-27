(() => {
  "use strict";
  const authTabs = document.querySelectorAll(".auth-tab");
  const authForms = document.querySelectorAll(".auth-form");
  const authTitle = document.querySelector("#auth-title");
  const authDescription = document.querySelector("#auth-description");
  const feedback = document.querySelector("#auth-feedback");
  const USERS_KEY = "layerlab-demo-users";
  const CURRENT_KEY = "layerlab-demo-current-user";
  const showMessage = (message, error = false) => { feedback.textContent = message; feedback.style.color = error ? "#ff8585" : "rgb(var(--color-primary))"; };
  const getNextPage = () => {
    const next = new URLSearchParams(location.search).get("next") || "account.html";
    return /^(account|order|shop|product|cart)\.html(?:\?.*)?$/.test(next) ? next : "account.html";
  };
  const readUsers = () => { try { return JSON.parse(localStorage.getItem(USERS_KEY) || "[]"); } catch { return []; } };
  async function digest(value) {
    if (!window.crypto?.subtle) throw new Error("برای اجرای نسخه آزمایشی، صفحه باید روی HTTPS یا localhost باز شود.");
    const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
    return [...new Uint8Array(bytes)].map(x => x.toString(16).padStart(2, "0")).join("");
  }
  authTabs.forEach(tab => tab.addEventListener("click", () => {
    authTabs.forEach(item => item.classList.remove("active"));
    authForms.forEach(form => form.classList.remove("active"));
    tab.classList.add("active");
    const selectedForm = tab.dataset.form;
    document.querySelector(`#${selectedForm}-form`).classList.add("active");
    if (selectedForm === "login") {
      authTitle.textContent = "خوش برگشتی!";
      authDescription.textContent = "برای ورود به حساب کاربری خود اطلاعاتت را وارد کن.";
    } else {
      authTitle.textContent = "به LayerLab بپیوند!";
      authDescription.textContent = "برای ساخت حساب کاربری اطلاعات زیر را تکمیل کن.";
    }
    showMessage("");
  }));
  document.querySelectorAll(".password-toggle").forEach(button => button.addEventListener("click", () => {
    const input = document.querySelector(`#${button.dataset.target}`);
    const icon = button.querySelector("i");
    input.type = input.type === "password" ? "text" : "password";
    icon.classList.toggle("bi-eye", input.type === "password");
    icon.classList.toggle("bi-eye-slash", input.type === "text");
  }));
  document.querySelector("#register-form").addEventListener("submit", async event => {
    event.preventDefault();
    const name = document.querySelector("#register-name").value.trim();
    const email = document.querySelector("#register-email").value.trim().toLowerCase();
    const password = document.querySelector("#register-password").value;
    const confirm = document.querySelector("#register-confirm").value;
    if (password.length < 8) return showMessage("رمز عبور باید حداقل ۸ کاراکتر باشد.", true);
    if (password !== confirm) return showMessage("رمز عبور و تکرار آن یکسان نیستند.", true);
    const users = readUsers();
    if (users.some(user => user.email === email)) return showMessage("این ایمیل قبلاً در نسخه آزمایشی ثبت شده است.", true);
    try {
      users.push({ id: `U-${Date.now()}`, name, email, passwordHash: await digest(password), createdAt: new Date().toISOString() });
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
      localStorage.setItem(CURRENT_KEY, JSON.stringify({ name, email }));
      showMessage("حساب آزمایشی ایجاد شد. برای ادامه وارد پنل کاربری می‌شوید.");
      setTimeout(() => location.href = getNextPage(), 650);
    } catch (error) { showMessage(error.message || "ثبت‌نام انجام نشد.", true); }
  });
  document.querySelector("#login-form").addEventListener("submit", async event => {
    event.preventDefault();
    const email = document.querySelector("#login-email").value.trim().toLowerCase();
    const password = document.querySelector("#login-password").value;
    try {
      const hash = await digest(password);
      const user = readUsers().find(item => item.email === email && item.passwordHash === hash);
      if (!user) return showMessage("اطلاعات ورود پیدا نشد. ابتدا در همین مرورگر یک حساب آزمایشی بسازید.", true);
      localStorage.setItem(CURRENT_KEY, JSON.stringify({ name: user.name, email: user.email }));
      showMessage("ورود آزمایشی موفق بود. در حال انتقال به پنل کاربری...");
      setTimeout(() => location.href = getNextPage(), 650);
    } catch (error) { showMessage(error.message || "ورود انجام نشد.", true); }
  });
  const forgot = document.querySelector(".forgot-password");
  forgot?.addEventListener("click", event => { event.preventDefault(); showMessage("بازیابی رمز عبور در نسخه نمایشی فعال نیست.", true); });
})();
