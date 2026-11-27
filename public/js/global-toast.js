(() => {
  const region = document.createElement("div");
  region.id = "llGlobalToastRegion";
  region.setAttribute("aria-live", "polite");
  region.setAttribute("aria-atomic", "false");
  document.body.appendChild(region);
  const icons = { success: "bi-check-circle-fill", error: "bi-exclamation-circle-fill", warning: "bi-exclamation-triangle-fill", info: "bi-info-circle-fill" };
  window.LayerLabToast = {
    show(message, type = "success", duration = 3200) {
      const item = document.createElement("div");
      item.className = `ll-global-toast ${type === "error" ? "is-error" : type === "warning" ? "is-warning" : ""}`;
      const icon = document.createElement("i");
      icon.className = `bi ${icons[type] || icons.info}`;
      const text = document.createElement("span");
      text.textContent = String(message ?? "");
      item.append(icon, text);
      region.appendChild(item);
      window.setTimeout(() => {
        item.classList.add("is-leaving");
        window.setTimeout(() => item.remove(), 300);
      }, duration);
    }
  };
})();
