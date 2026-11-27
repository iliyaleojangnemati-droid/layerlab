(() => {
    const products = window.LayerLabProducts || [];
    const params = new URLSearchParams(location.search);
    const requestedId = Number(params.get("id"));
    const requestedSlug = params.get("slug");
    const product = products.find(p => (requestedId && p.id === requestedId) || (requestedSlug && p.slug === requestedSlug)) || products[0];
    const $ = (s) => document.querySelector(s);
    const imagePath = (file) => /^(data:|https?:)/.test(String(file || "")) ? file : `public/images/products/${file}`;
    const formatPrice = (price) => new Intl.NumberFormat("fa-IR").format(price) + " تومان";
    const escapeHtml = window.LayerLabEscapeHTML || (value => String(value ?? ""));
    let quantity = 1, selectedColor = product.colors?.[0] || null, activeImage = 0;
    const gallery = product.gallery?.length ? product.gallery : [product.image];
    const favoritesKey = () => {
        try { const user = JSON.parse(localStorage.getItem("layerlab-demo-current-user") || "null"); return `layerlab-favorites:${String(user?.email || "").toLowerCase()}`; }
        catch { return "layerlab-favorites:guest"; }
    };
    function favorites() { try { return JSON.parse(localStorage.getItem(favoritesKey()) || "[]"); } catch { return []; } }
    function setFavorite() {
        let signedIn = null;
        try { signedIn = JSON.parse(localStorage.getItem("layerlab-demo-current-user") || "null"); } catch {}
        if (!signedIn?.email) {
            window.LayerLabToast?.show("برای افزودن محصول به محبوب‌ها ابتدا وارد حساب کاربری شوید.", "warning");
            location.href = `login.html?next=${encodeURIComponent(location.pathname.split("/").pop() + location.search)}`;
            return;
        }
        const ids = favorites(); const next = ids.includes(product.id) ? ids.filter(x => x !== product.id) : [...ids, product.id];
        localStorage.setItem(favoritesKey(), JSON.stringify(next)); updateFavoriteButtons();
        window.LayerLabToast?.show(next.includes(product.id) ? "محصول به فهرست محبوب‌ها اضافه شد." : "محصول از فهرست محبوب‌ها حذف شد.", "success");
    }
    function updateFavoriteButtons() {
        const active = favorites().includes(product.id);
        ["#favoriteButtonBottom"].forEach(sel => {
            const b = $(sel); if (!b) return;
            b.classList.toggle("is-favorite", active);
            b.innerHTML = `<i class="bi ${active ? "bi-heart-fill" : "bi-heart"}"></i>`;
        });
    }
    function setImage(file, target) {
        const img = new Image(); img.src = imagePath(file); img.alt = product.title;
        img.onload = () => { target.classList.add("has-image"); target.querySelector("img")?.remove(); target.appendChild(img); };
    }
    function renderGallery() {
        $("#productThumbnails").innerHTML = gallery.map((file, i) => `<button class="thumbnail-button ${i === activeImage ? "is-active" : ""}" type="button" data-image-index="${i}" aria-label="تصویر ${i + 1}"><span class="image-placeholder"><span>تصویر</span></span></button>`).join("");
        $("#productThumbnails").querySelectorAll(".thumbnail-button").forEach((button, i) => {
            const placeholder = button.querySelector(".image-placeholder"); setImage(fileFor(i), placeholder);
        });
        setImage(gallery[activeImage], $("#mainProductImage"));
    }
    function fileFor(i) { return gallery[i]; }
    function renderColors() {
        $("#colorOptions").innerHTML = (product.colors || []).map((c, i) => `<button type="button" class="color-swatch ${i === 0 ? "is-active" : ""}" style="background:${c.hex}" data-color-index="${i}" aria-label="${escapeHtml(c.name)}" title="${escapeHtml(c.name)}"></button>`).join("");
        $("#selectedColorLabel").textContent = selectedColor ? `(${selectedColor.name})` : "";
    }
    function renderDetails(tab = "description") {
        const content = {
            description: `<p>${escapeHtml(product.description || product.shortDescription)}</p><ul>${(product.specs || []).map(x => `<li>${escapeHtml(x)}</li>`).join("")}</ul>`,
            technical: `<ul>${(product.specs || []).map(x => `<li>${escapeHtml(x)}</li>`).join("") || "<li>اطلاعات فنی این محصول به‌زودی تکمیل می‌شود.</li>"}</ul>`,
            reviews: `<p>هنوز نظری برای این محصول ثبت نشده است.</p>`
        };
        $("#detailsContent").innerHTML = content[tab];
        document.querySelectorAll(".details-tab").forEach(b => { const active = b.dataset.tab === tab; b.classList.toggle("is-active", active); b.setAttribute("aria-selected", String(active)); });
    }
    function renderRelated() {
        const related = products.filter(p => p.id !== product.id && p.category === product.category).concat(products.filter(p => p.id !== product.id && p.category !== product.category)).slice(0, 5);
        $("#productsGrid").innerHTML = related.map(p => 
            `
            <article class="product-item">
                <div class="product-img">
                    <a href="product.html?id=${encodeURIComponent(p.id)}">
                        <img src="${escapeHtml(imagePath(p.image))}" alt="${escapeHtml(p.title)}" loading="lazy">
                    </a>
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
        document.querySelectorAll("[data-related-image]").forEach(el => setImage(el.dataset.relatedImage, el));
    }
    function renderProduct() {
        document.title = `${product.title} | LayerLab`;
        $("#breadcrumbProduct").textContent = product.title;
        $("#productTitle").textContent = product.title;
        $("#productCategory").textContent = product.category;
        $("#productShortDescription").textContent = product.shortDescription;
        $("#productPrice").textContent = formatPrice(product.price);
        if (product.oldPrice) { $("#productOldPrice").textContent = formatPrice(product.oldPrice); $("#productOldPrice").hidden = false; }
        $("#engravingOption").hidden = !product.engraving;
        renderGallery(); renderColors(); renderDetails(); renderRelated(); updateFavoriteButtons();
    }
    $("#productThumbnails").addEventListener("click", e => {
        const b = e.target.closest("[data-image-index]"); if (!b) return;
        activeImage = Number(b.dataset.imageIndex);
        $("#productThumbnails").querySelectorAll(".thumbnail-button").forEach((x, i) => x.classList.toggle("is-active", i === activeImage));
        setImage(gallery[activeImage], $("#mainProductImage"));
    });
    $("#colorOptions").addEventListener("click", e => {
        const b = e.target.closest("[data-color-index]"); if (!b) return;
        selectedColor = product.colors[Number(b.dataset.colorIndex)];
        $("#colorOptions").querySelectorAll(".color-swatch").forEach((x, i) => x.classList.toggle("is-active", i === Number(b.dataset.colorIndex)));
        $("#selectedColorLabel").textContent = `(${selectedColor.name})`;
    });
    $("#quantityMinus").addEventListener("click", () => { quantity = Math.max(1, quantity - 1); $("#quantityValue").textContent = quantity.toLocaleString("fa-IR"); });
    $("#quantityPlus").addEventListener("click", () => { quantity = Math.min(99, quantity + 1); $("#quantityValue").textContent = quantity.toLocaleString("fa-IR"); });
    $("#engravingName").addEventListener("input", e => $("#engravingCounter").textContent = `${e.target.value.length.toLocaleString("fa-IR")}/۲۰`);
    $("#favoriteButtonBottom").addEventListener("click", setFavorite);
    $("#addToCart").addEventListener("click", () => {
        let cart = []; try { cart = JSON.parse(localStorage.getItem("layerlab-cart") || "[]"); } catch { }
        const item = { productId: product.id, quantity, color: selectedColor?.name || null, engraving: product.engraving ? $("#engravingName").value.trim() : "" };
        const found = cart.find(x => x.productId === item.productId && x.color === item.color && x.engraving === item.engraving);
        if (found) found.quantity += quantity; else cart.push(item);
        localStorage.setItem("layerlab-cart", JSON.stringify(cart));
        $("#productFeedback").textContent = "محصول با مشخصات انتخاب‌شده به سبد خرید اضافه شد.";
        window.LayerLabToast?.show("محصول با مشخصات انتخاب‌شده به سبد خرید اضافه شد.", "success");
    });
    $("#productsGrid").addEventListener("click", e => {
        const button = e.target.closest("[data-add-cart]");
        if (!button) return;
        const id = Number(button.dataset.addCart);
        let cart = []; try { cart = JSON.parse(localStorage.getItem("layerlab-cart") || "[]"); } catch {}
        const found = cart.find(item => Number(item.productId) === id && !item.color && !item.engraving);
        if (found) found.quantity += 1; else cart.push({ productId: id, quantity: 1, color: null, engraving: "" });
        localStorage.setItem("layerlab-cart", JSON.stringify(cart));
        window.LayerLabToast?.show("محصول به سبد خرید اضافه شد.", "success");
        button.innerHTML = '<i class="bi bi-check2"></i>';
        setTimeout(() => { if (button.isConnected) button.innerHTML = '<i class="bi bi-basket"></i>'; }, 1000);
    });
    document.querySelector(".details-tabs").addEventListener("click", e => { const b = e.target.closest("[data-tab]"); if (b) renderDetails(b.dataset.tab); });
    $("#mainProductImage").querySelector(".image-expand").addEventListener("click", () => {
        const src = imagePath(gallery[activeImage]); window.open(src, "_blank", "noopener");
    });
    renderProduct();
})();