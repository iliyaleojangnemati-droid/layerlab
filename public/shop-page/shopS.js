(() => {
    const products = window.LayerLabProducts || [];
    const categories = [
        { name: "همه محصولات", image: "1_cube.png", icon: "bi-grid-fill" },
        { name: "استندها", image: "1_phone_stand.png", icon: "bi-phone" },
        { name: "نظم‌دهنده‌ها", image: "2_pen_holder.png", icon: "bi-kanban" },
        { name: "جاکلیدی", image: "keychain_square.png", icon: "bi-key" },
        { name: "گیمینگ", image: "5_game_controller.png", icon: "bi-controller" },
        { name: "قطعات صنعتی", image: "5_gear.png", icon: "bi-gear" }
    ];
    const params = new URLSearchParams(location.search);
    const requestedCategory = params.get("category");
    const state = { category: categories.some(c => c.name === requestedCategory) ? requestedCategory : "همه محصولات", search: "", sort: "newest", page: 1, perPage: 8 };
    const $ = (selector) => document.querySelector(selector);
    const categoryStrip = $("#categoryStrip");
    const grid = $("#productsGrid");
    const pagination = $("#pagination");
    const empty = $("#emptyState");
    const formatPrice = (price) => new Intl.NumberFormat("fa-IR").format(price) + " تومان";
    const escapeHtml = window.LayerLabEscapeHTML || (value => String(value ?? ""));
    const imagePath = (file) => `public/images/shop-img/icon 3d/${file}`;

    function renderCategories() {
        categoryStrip.innerHTML = categories.map((cat) => `
      <button class="category-item ${state.category === cat.name ? "is-active" : ""}" type="button" data-category="${cat.name}">
        <span class="category-art">
          <img src="${imagePath(cat.image)}" alt="" data-category-icon="${cat.icon}">
        </span>
        <span>${cat.name}</span>
      </button>`).join("");
        categoryStrip.querySelectorAll("[data-category-icon]").forEach(img => {
            img.addEventListener("error", () => {
                const icon = img.dataset.categoryIcon;
                img.outerHTML = `<span class="art-empty"><i class="bi ${icon}"></i></span>`;
            }, { once: true });
        });
    }
    function filteredProducts() {
        let result = products.filter(p => state.category === "همه محصولات" || p.category === state.category);
        if (state.search.trim()) {
            const q = state.search.trim().toLocaleLowerCase("fa");
            result = result.filter(p => `${p.title} ${p.category} ${p.shortDescription}`.toLocaleLowerCase("fa").includes(q));
        }
        if (state.sort === "price-asc") result.sort((a, b) => a.price - b.price);
        else if (state.sort === "price-desc") result.sort((a, b) => b.price - a.price);
        else result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        return result;
    }
    function favoriteStorageKey() {
        try {
            const user = JSON.parse(localStorage.getItem("layerlab-demo-current-user") || "null");
            return `layerlab-favorites:${String(user?.email || "").toLowerCase()}`;
        } catch { return "layerlab-favorites:guest"; }
    }
    function isFavorite(id) {
        try { return JSON.parse(localStorage.getItem(favoriteStorageKey()) || "[]").includes(id); } catch { return false; }
    }
    function toggleFavorite(id) {
        let signedIn = null;
        try { signedIn = JSON.parse(localStorage.getItem("layerlab-demo-current-user") || "null"); } catch {}
        if (!signedIn?.email) {
            window.LayerLabToast?.show("برای افزودن محصول به محبوب‌ها ابتدا وارد حساب کاربری شوید.", "warning");
            location.href = `login.html?next=${encodeURIComponent(location.pathname.split("/").pop() + location.search)}`;
            return;
        }
        let ids = [];
        const key = favoriteStorageKey();
        try { ids = JSON.parse(localStorage.getItem(key) || "[]"); } catch { }
        ids = ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id];
        localStorage.setItem(key, JSON.stringify(ids));
        window.LayerLabToast?.show(ids.includes(id) ? "محصول به فهرست محبوب‌ها اضافه شد." : "محصول از فهرست محبوب‌ها حذف شد.", "success");
        render();
    }
    function addCart(id) {
        let cart = [];
        try { cart = JSON.parse(localStorage.getItem("layerlab-cart") || "[]"); } catch { }
        const found = cart.find(item => item.productId === id);
        if (found) found.quantity += 1; else cart.push({ productId: id, quantity: 1, color: null, engraving: "" });
        localStorage.setItem("layerlab-cart", JSON.stringify(cart));
        window.LayerLabToast?.show("محصول به سبد خرید اضافه شد.", "success");
        const button = document.querySelector(`[data-add-cart="${id}"]`);
        if (button) { const old = button.innerHTML; button.innerHTML = '<i class="bi bi-check2"></i>'; setTimeout(() => { if (button.isConnected) button.innerHTML = '<i class="bi bi-basket"></i>'; }, 1100); }
    }
    const imagePathProduct = (file) => /^(data:|https?:)/.test(String(file || "")) ? file : `public/images/products/${file}`;
    function renderProducts() {
        const all = filteredProducts();
        const totalPages = Math.max(1, Math.ceil(all.length / state.perPage));
        state.page = Math.min(state.page, totalPages);
        const visible = all.slice((state.page - 1) * state.perPage, state.page * state.perPage);
        $("#resultsCount").textContent = `${new Intl.NumberFormat("fa-IR").format(all.length)} محصول`;
        grid.innerHTML = visible.map(p => 
            `
            <article class="product-item">
                <div class="product-img">
                    <a href="product.html?id=${encodeURIComponent(p.id)}">
                        <img src="${escapeHtml(imagePathProduct(p.image))}" alt="${escapeHtml(p.title)}" loading="lazy">
                    </a>
                    <button class="card-favorite ${isFavorite(p.id) ? "is-favorite" : ""}" type="button" data-favorite="${p.id}" aria-label="علاقه‌مندی">
                        <i class="bi ${isFavorite(p.id) ? "bi-heart-fill" : "bi-heart"}"></i>
                    </button>
                </div>
                <div class="product-desc">
                    <div>
                        <a href="product.html?id=${encodeURIComponent(p.id)}" class="product-title">${escapeHtml(p.title)}</a>
                    </div>
                    <div class="product-caption">${escapeHtml(p.category)}</div>
                    <div class="product-price">
                        <button class="add-basket-btn" data-add-cart="${p.id}"><i class="bi bi-basket"></i></button>
                        <span class="price">${formatPrice(p.price)}</span>
                    </div>
                </div>
            </article>
            `).join("");
        grid.querySelectorAll(".product-img img").forEach(img => { img.addEventListener("error", () => { img.src = "public/images/products/Neon L-Shaped Crystal Keychain.png"; }, { once: true }); });
        empty.hidden = all.length !== 0;
        grid.hidden = all.length === 0;
        renderPagination(totalPages);
    }
    function renderPagination(totalPages) {
        if (totalPages <= 1) { pagination.innerHTML = ""; return; }
        let html = `<button class="page-button" data-page="${state.page - 1}" ${state.page === 1 ? "disabled" : ""} aria-label="صفحه قبل"><i class="bi bi-chevron-right"></i></button>`;
        for (let i = 1; i <= totalPages; i++) html += `<button class="page-button ${i === state.page ? "is-active" : ""}" data-page="${i}" ${i === state.page ? 'aria-current="page"' : ""}>${i.toLocaleString("fa-IR")}</button>`;
        html += `<button class="page-button" data-page="${state.page + 1}" ${state.page === totalPages ? "disabled" : ""} aria-label="صفحه بعد"><i class="bi bi-chevron-left"></i></button>`;
        pagination.innerHTML = html;
    }
    function render() { renderCategories(); renderProducts(); }
    categoryStrip.addEventListener("click", e => {
        const btn = e.target.closest("[data-category]"); if (!btn) return;
        state.category = btn.dataset.category; state.page = 1; render();
    });
    $("#searchInput").addEventListener("input", e => {
        state.search = e.target.value; state.page = 1; renderProducts();
    });
    document.querySelector(".sort-box").addEventListener("click", e => {
        const btn = e.target.closest("[data-sort]"); if (!btn) return;
        state.sort = btn.dataset.sort; state.page = 1;
        document.querySelectorAll(".sort-chip").forEach(x => x.classList.toggle("is-active", x === btn));
        renderProducts();
    });
    pagination.addEventListener("click", e => {
        const btn = e.target.closest("[data-page]"); if (!btn || btn.disabled) return;
        state.page = Number(btn.dataset.page); renderProducts(); document.querySelector(".shop-toolbar").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    grid.addEventListener("click", e => {
        const fav = e.target.closest("[data-favorite]");
        if (fav) { e.preventDefault(); e.stopPropagation(); toggleFavorite(Number(fav.dataset.favorite)); return; }
        const cart = e.target.closest("[data-add-cart]");
        if (cart) { addCart(Number(cart.dataset.addCart)); }
    });
    function reset() { state.category = "همه محصولات"; state.search = ""; state.sort = "newest"; state.page = 1; $("#searchInput").value = ""; document.querySelectorAll(".sort-chip").forEach(x => x.classList.toggle("is-active", x.dataset.sort === "newest")); render(); }
    $("#resetFilters").addEventListener("click", reset);
    $("#emptyReset").addEventListener("click", reset);
    render();
})();