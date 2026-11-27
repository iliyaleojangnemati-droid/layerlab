(() => {
  const loader = document.getElementById("llPageLoader");
  if (!loader) return;
  let hidden = false;
  const hide = () => {
    if (hidden) return;
    hidden = true;
    loader.classList.add("is-hidden");
    window.setTimeout(() => loader.remove(), 650);
  };
  if (document.readyState === "complete") window.setTimeout(hide, 180);
  else window.addEventListener("load", () => window.setTimeout(hide, 180), { once: true });
  window.setTimeout(hide, 6500);
})();
