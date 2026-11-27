/* LayerLab User CMS — tab navigation and demo interactions */
(() => {
  const root = document.getElementById("llCms");
  if (!root) return;

  const navLinks = [...root.querySelectorAll(".ll-nav__link[data-page]")];
  const dashboard = root.querySelector("#dashboard");
  const pages = [...root.querySelectorAll(".ll-page[data-view]")];
  const toastRegion = document.getElementById("toastRegion");
  const infoDialog = document.getElementById("infoDialog");
  const infoTitle = document.getElementById("infoTitle");
  const infoText = document.getElementById("infoText");
  const readJson = (key, fallback = []) => { try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); } catch { return fallback; } };
  const currentUser = readJson("layerlab-demo-current-user", null);
  if (!currentUser?.email) {
    location.replace("login.html?next=account.html");
    return;
  }
  if (currentUser?.name) { const welcome = document.getElementById("welcomeName"); if (welcome) welcome.textContent = `${currentUser.name}!`; }
  const orders = readJson("layerlab-demo-orders", []);
  if (orders.length) {
    const list = document.getElementById("orderList");
    if (list) orders.forEach(order => {
      const row = document.createElement("article"); row.className = "ll-order-row";
      const itemNames = (order.items || []).map(item => `${item.quantity} قلم`).join("، ");
      row.innerHTML = `<div class="ll-order-main"><strong></strong><small></small></div><span class="ll-order-status"></span>`;
      row.querySelector("strong").textContent = `سفارش ${order.id}`;
      row.querySelector("small").textContent = `${itemNames} · ${new Intl.NumberFormat("fa-IR").format(order.total)} تومان`;
      row.querySelector(".ll-order-status").textContent = order.paymentStatus || "در انتظار پرداخت";
      list.prepend(row);
    });
  }

  const allCustomOrders = readJson("layerlab-demo-custom-orders", []);
  const customOrders = allCustomOrders.filter(order => !order.userEmail || order.userEmail === currentUser.email || order.user === currentUser.name);
  const customList = document.querySelector("#page-orders .ll-data-list");

  // سفارش‌های سفارشی واقعی کاربر در بخش «سفارش‌های اخیر» داشبورد نمایش داده می‌شوند.
  const dashboardOrderList = document.getElementById("orderList");
  if (dashboardOrderList && customOrders.length) {
    dashboardOrderList.innerHTML = "";
    const serviceLabels = {
      "3d-print": "چاپ سه‌بعدی", "cnc": "ماشین‌کاری CNC",
      "industrial-design": "طراحی قطعات صنعتی", "industrial-assembly": "تولید مجموعه صنعتی",
      "industrial-mold": "طراحی قالب صنعتی", "reverse-engineering": "مهندسی معکوس"
    };
    customOrders.slice(0, 4).forEach(order => {
      const row = document.createElement("article");
      row.className = "ll-order-row";
      const thumb = document.createElement("div");
      thumb.className = "ll-order-thumb ll-image-placeholder";
      thumb.innerHTML = '<i class="bi bi-tools"></i>';
      const info = document.createElement("div");
      info.className = "ll-order-info";
      const title = document.createElement("strong");
      title.textContent = serviceLabels[order.service] || order.service || "درخواست سفارشی";
      const detail = document.createElement("small");
      const date = new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium" }).format(new Date(order.createdAt || Date.now()));
      detail.textContent = `کد سفارش: ${order.id} · ${date} · تعداد: ${order.quantity || 1}`;
      info.append(title, detail);
      const status = document.createElement("span");
      status.className = "ll-status " + ((order.status || "جدید").includes("تکمیل") ? "ll-status--success" : (order.status || "").includes("پرداخت") ? "ll-status--pending" : "ll-status--progress");
      status.textContent = order.status || "جدید";
      row.append(thumb, info, status);
      dashboardOrderList.append(row);
    });
  }

  // فهرست محبوب‌ها از همان داده و قالب کارت فروشگاه ساخته می‌شود.
  const favoritesGrid = document.getElementById("userFavoritesGrid");
  const favoriteIds = readJson(`layerlab-favorites:${String(currentUser.email || "").toLowerCase()}`, []);
  const catalog = window.LayerLabProducts || [];
  const imageFor = file => /^data:|^https?:/.test(String(file || "")) ? file : `public/images/products/${file || ""}`;
  const money = value => `${new Intl.NumberFormat("fa-IR").format(Number(value || 0))} تومان`;
  const escapeHtml = window.LayerLabEscapeHTML || (value => String(value ?? ""));
  if (favoritesGrid) {
    const favoriteProducts = catalog.filter(product => favoriteIds.includes(product.id));
    favoritesGrid.innerHTML = favoriteProducts.map(product => `
      <article class="product-item">
        <div class="product-img">
          <a href="product.html?id=${encodeURIComponent(product.id)}"><img src="${escapeHtml(imageFor(product.image))}" alt="${escapeHtml(product.title)}" loading="lazy"></a>
          <button class="card-favorite is-favorite" type="button" data-user-favorite="${product.id}" aria-label="حذف از محبوب‌ها"><i class="bi bi-heart-fill"></i></button>
        </div>
        <div class="product-desc">
          <div><a href="product.html?id=${encodeURIComponent(product.id)}" class="product-title"></a></div>
          <div class="product-caption"></div>
          <div class="product-price"><button class="add-basket-btn" type="button" data-favorite-cart="${product.id}"><i class="bi bi-basket"></i></button><span class="price"></span></div>
        </div>
      </article>`).join("");
    [...favoritesGrid.querySelectorAll(".product-item")].forEach((card, index) => {
      const product = favoriteProducts[index];
      card.querySelector(".product-title").textContent = product.title;
      card.querySelector(".product-caption").textContent = product.category;
      card.querySelector(".price").textContent = money(product.price);
    });
    if (!favoriteProducts.length) favoritesGrid.innerHTML = '<div class="ll-panel" style="grid-column:1/-1;padding:28px;text-align:center;color:#8fa4c8">هنوز محصولی به فهرست محبوب‌ها اضافه نکرده‌اید.</div>';
  }

  customOrders.forEach(order => {
    const date = new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium" }).format(new Date(order.createdAt || Date.now()));
    const status = order.status || "جدید";
    const row = document.createElement("article");
    row.className = "ll-data-row";
    row.dataset.state = status.includes("پرداخت") ? "pending" : status.includes("تکمیل") ? "success" : "progress";
    row.innerHTML = `<div class="ll-product-thumb"><i class="bi bi-tools"></i></div><div class="ll-data-main"><strong></strong><small></small></div><span class="ll-status ll-status--pending"></span><strong class="ll-row-price"></strong><div class="ll-row-actions"></div>`;
    row.querySelector(".ll-data-main strong").textContent = order.service || "درخواست سفارشی";
    row.querySelector(".ll-data-main small").textContent = `${order.id} · ${date}`;
    row.querySelector(".ll-status").textContent = status;
    row.querySelector(".ll-row-price").textContent = order.quote ? `${new Intl.NumberFormat("fa-IR").format(order.quote)} تومان` : "در انتظار اعلام قیمت";
    const actions = row.querySelector(".ll-row-actions");
    if (order.quote && order.approval === "در انتظار") {
      const approve = document.createElement("button"); approve.type = "button"; approve.className = "ll-outline-btn"; approve.textContent = "تأیید قیمت و امضا"; approve.dataset.customApprove = order.id; actions.append(approve);
      const reject = document.createElement("button"); reject.type = "button"; reject.className = "ll-outline-btn"; reject.textContent = "رد قیمت"; reject.dataset.customReject = order.id; actions.append(reject);
    }
    customList?.prepend(row);
  });
  const ticketList = document.querySelector("#page-support .ll-data-list");
  readJson("layerlab-demo-tickets", []).forEach(ticket => {
    const row = document.createElement("article"); row.className = "ll-data-row";
    const main = document.createElement("div"); main.className = "ll-data-main";
    const title = document.createElement("strong"); title.textContent = ticket.subject || "تیکت پشتیبانی";
    const detail = document.createElement("small"); detail.textContent = `${ticket.id} · ${ticket.status || "باز"}`;
    main.append(title, detail); row.append(main);
    if (ticket.reply) { const reply = document.createElement("small"); reply.textContent = `پاسخ مدیر: ${ticket.reply}`; row.append(reply); }
    ticketList?.prepend(row);
  });

  function showToast(message) {
    if (!toastRegion) return;
    const toast = document.createElement("div");
    toast.className = "ll-toast";
    toast.innerHTML = '<i class="bi bi-check-circle"></i><span></span>';
    toast.querySelector("span").textContent = message;
    toastRegion.appendChild(toast);
    window.setTimeout(() => toast.remove(), 3200);
  }

  function showPage(name, updateHash = true) {
    const valid = name === "dashboard" || pages.some(page => page.dataset.view === name);
    if (!valid) name = "dashboard";
    dashboard.classList.toggle("is-hidden", name !== "dashboard");
    pages.forEach(page => page.classList.toggle("is-hidden", page.dataset.view !== name));
    navLinks.forEach(link => link.classList.toggle("is-active", link.dataset.page === name));
    if (updateHash) history.replaceState(null, "", `#${name}`);
    root.querySelector("#llSidebar")?.classList.remove("is-open");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navLinks.forEach(link => link.addEventListener("click", event => {
    event.preventDefault();
    showPage(link.dataset.page);
  }));
  root.querySelectorAll("[data-page-link]").forEach(link => link.addEventListener("click", event => {
    event.preventDefault();
    showPage(link.dataset.pageLink);
  }));
  root.querySelectorAll("[data-open]").forEach(button => button.addEventListener("click", () => {
    const target = button.dataset.open;
    if (target === "consult") {
      document.getElementById("requestDialog")?.showModal();
      return;
    }
    showPage(target);
  }));

  root.querySelectorAll("[data-filter]").forEach(button => button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    root.querySelectorAll("[data-filter]").forEach(item => item.classList.toggle("is-selected", item === button));
    root.querySelectorAll("#page-orders [data-state]").forEach(row => {
      row.classList.toggle("is-hidden", filter !== "all" && row.dataset.state !== filter);
    });
  }));

  root.addEventListener("click", event => {
    const approve = event.target.closest("[data-custom-approve]");
    const reject = event.target.closest("[data-custom-reject]");
    if (approve || reject) {
      const id = (approve || reject).dataset.customApprove || (approve || reject).dataset.customReject;
      const rows = readJson("layerlab-demo-custom-orders", []);
      const item = rows.find(x => x.id === id);
      if (!item) return;
      if (approve) {
        const signature = window.prompt("برای ثبت تأیید آزمایشی، نام و نام خانوادگی خود را وارد کنید:");
        if (!signature?.trim()) return;
        item.approval = "تأیید شده"; item.signedBy = signature.trim(); item.signedAt = new Date().toISOString(); item.status = "در انتظار پرداخت";
        showToast("تأیید و امضای متنی آزمایشی ثبت شد؛ پرداخت هنوز انجام نشده است.");
      } else {
        item.approval = "رد شده"; item.status = "رد قیمت توسط مشتری";
        showToast("رد قیمت آزمایشی ثبت شد.");
      }
      localStorage.setItem("layerlab-demo-custom-orders", JSON.stringify(rows));
      location.reload();
      return;
    }
    const detail = event.target.closest("[data-detail]");
    if (detail) {
      infoTitle.textContent = "جزئیات";
      infoText.textContent = detail.dataset.detail;
      infoDialog?.showModal();
    }
    const heart = event.target.closest("[data-user-favorite]");
    if (heart) {
      const id = Number(heart.dataset.userFavorite);
      const favoriteKey = `layerlab-favorites:${String(currentUser.email || "").toLowerCase()}`;
      const ids = readJson(favoriteKey, []).filter(value => Number(value) !== id);
      localStorage.setItem(favoriteKey, JSON.stringify(ids));
      heart.closest(".product-item")?.remove();
      if (!document.querySelector("#userFavoritesGrid .product-item")) {
        document.getElementById("userFavoritesGrid").innerHTML = '<div class="ll-panel" style="grid-column:1/-1;padding:28px;text-align:center;color:#8fa4c8">هنوز محصولی به فهرست محبوب‌ها اضافه نکرده‌اید.</div>';
      }
      showToast("محصول از فهرست محبوب‌ها حذف شد.");
    }
    const favoriteCart = event.target.closest("[data-favorite-cart]");
    if (favoriteCart) {
      const id = Number(favoriteCart.dataset.favoriteCart);
      const cart = readJson("layerlab-cart", []);
      const found = cart.find(item => Number(item.productId) === id && !item.color && !item.engraving);
      if (found) found.quantity += 1; else cart.push({ productId: id, quantity: 1, color: null, engraving: "" });
      localStorage.setItem("layerlab-cart", JSON.stringify(cart));
      showToast("محصول به سبد خرید اضافه شد.");
    }
  });

  document.getElementById("newTicketButton")?.addEventListener("click", () => {
    document.getElementById("ticketDialog")?.showModal();
  });
  document.getElementById("ticketForm")?.addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = form.querySelectorAll("input, select, textarea");
    const tickets = readJson("layerlab-demo-tickets", []);
    const ticket = { id: `TK-${Date.now().toString().slice(-6)}`, subject: fields[0]?.value || "تیکت جدید", category: fields[1]?.value || "سایر موارد", message: fields[2]?.value || "", status: "باز", createdAt: new Date().toISOString(), user: currentUser?.name || "کاربر نمایشی", demo: true };
    tickets.unshift(ticket); localStorage.setItem("layerlab-demo-tickets", JSON.stringify(tickets));
    document.getElementById("ticketDialog")?.close(); form.reset();
    showToast(`تیکت آزمایشی ${ticket.id} در همین مرورگر ذخیره شد.`);
  });
  document.querySelectorAll("[data-demo-form]").forEach(form => form.addEventListener("submit", event => {
    event.preventDefault();
    const values = [...form.querySelectorAll("input, textarea")].map(input => input.value.trim());
    const user = readJson("layerlab-demo-current-user", null) || {};
    if (values[0]) user.name = values[0];
    if (values[2]) user.email = values[2];
    localStorage.setItem("layerlab-demo-current-user", JSON.stringify(user));
    const welcome = document.getElementById("welcomeName");
    if (welcome && user.name) welcome.textContent = `${user.name}!`;
    showToast("اطلاعات پروفایل به‌صورت آزمایشی در همین مرورگر ذخیره شد.");
  }));
  document.getElementById("requestForm")?.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const requests = readJson("layerlab-demo-custom-orders", []);
    requests.unshift({ id: `CUS-${Date.now().toString().slice(-7)}`, service: data.get("service"), description: `${data.get("title")}: ${data.get("description") || ""}`, quantity: 1, createdAt: new Date().toISOString(), status: "جدید", approval: "در انتظار", user: currentUser?.name || "کاربر", userEmail: currentUser?.email || "", demo: true });
    localStorage.setItem("layerlab-demo-custom-orders", JSON.stringify(requests));
    document.getElementById("requestDialog")?.close(); event.currentTarget.reset();
    showToast("درخواست آزمایشی در همین مرورگر ذخیره شد.");
  });
  document.getElementById("menuToggle")?.addEventListener("click", () => {
    document.getElementById("llSidebar")?.classList.toggle("is-open");
  });
  document.getElementById("avatarButton")?.addEventListener("click", () => showPage("profile"));
  document.getElementById("notificationButton")?.addEventListener("click", () => {
    infoTitle.textContent = "اعلان‌ها";
    infoText.textContent = "در حال حاضر اعلان جدیدی برای نمایش وجود ندارد.";
    infoDialog?.showModal();
  });
  document.getElementById("fullscreenButton")?.addEventListener("click", () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  });
  document.getElementById("logoutBtn")?.addEventListener("click", () => {
    localStorage.removeItem("layerlab-demo-current-user");
    location.href = "index.html";
  });
  document.getElementById("globalSearch")?.addEventListener("input", event => {
    const query = event.target.value.trim().toLocaleLowerCase("fa");
    if (!query) return;
    showPage("orders", false);
    root.querySelectorAll("#page-orders .ll-data-row").forEach(row => {
      row.classList.toggle("is-hidden", !row.textContent.toLocaleLowerCase("fa").includes(query));
    });
  });

  const today = document.getElementById("todayLabel");
  if (today) today.textContent = new Intl.DateTimeFormat("fa-IR", { dateStyle: "full" }).format(new Date());
  const initial = location.hash.replace("#", "");
  showPage(initial || "dashboard", false);
})();