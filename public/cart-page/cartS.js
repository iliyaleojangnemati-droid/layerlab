(() => {
  "use strict";
  const products = window.LayerLabProducts || [];
  const cartKey = "layerlab-cart";
  const $ = (s) => document.querySelector(s);
  const money = (n) => new Intl.NumberFormat("fa-IR").format(n) + " تومان";
  const escapeHtml = window.LayerLabEscapeHTML || (value => String(value ?? ""));
  const imageFor = file => /^(data:|https?:)/.test(String(file || "")) ? file : `public/images/products/${file}`;
  const readCart = () => { try { const v = JSON.parse(localStorage.getItem(cartKey) || "[]"); return Array.isArray(v) ? v : []; } catch { return []; } };
  const saveCart = (items) => localStorage.setItem(cartKey, JSON.stringify(items));
  const itemsRoot = $("#cartItems");
  const emptyMarkup = `<div class="cart-empty" style="padding:40px;text-align:center;border:1px solid rgb(var(--border));border-radius:20px;background:rgb(var(--bg-surface)/.7)"><i class="bi bi-basket3" style="font-size:2.5rem;color:rgb(var(--color-primary))"></i><h2 style="margin:12px 0">سبد خرید شما خالی است</h2><p style="color:rgb(var(--color-muted));margin-bottom:18px">برای شروع، محصولات فروشگاه را بررسی کنید.</p><a class="btn btn-primary" href="shop.html">مشاهده فروشگاه</a></div>`;
  function render() {
    const cart = readCart().filter(x => products.some(p => p.id === Number(x.productId)));
    const total = cart.reduce((sum, item) => sum + products.find(p => p.id === Number(item.productId)).price * Math.max(1, Number(item.quantity) || 1), 0);
    if (!cart.length) itemsRoot.innerHTML = emptyMarkup;
    else itemsRoot.innerHTML = cart.map((item, index) => {
      const p = products.find(x => x.id === Number(item.productId));
      return `<article class="cart-item" data-index="${index}">
        <div class="cart-item-img"><a href="product.html?id=${p.id}"><img src="${escapeHtml(imageFor(p.image))}" alt="${escapeHtml(p.title)}" loading="lazy"></a></div>
        <div class="cart-item-info"><span class="ci-cat">${escapeHtml(p.category)}</span><a class="ci-name" href="product.html?id=${p.id}">${escapeHtml(p.title)}</a><span class="ci-meta">رنگ: ${item.color || "انتخاب نشده"}${item.engraving ? ` · نام حک‌شده: ${item.engraving}` : ""}</span><span class="ci-price">${money(p.price * item.quantity)}</span></div>
        <div class="cart-item-actions"><button class="remove-btn" type="button" data-remove="${index}"><i class="bi bi-trash3"></i> حذف محصول</button><div class="qty-selector"><button class="qty-btn" type="button" data-delta="-1" data-index="${index}" aria-label="کاهش تعداد">−</button><span class="qty-val">${Number(item.quantity).toLocaleString("fa-IR")}</span><button class="qty-btn" type="button" data-delta="1" data-index="${index}" aria-label="افزایش تعداد">+</button></div></div>
      </article>`;
    }).join("");
    $("#sumSubtotal").textContent = money(total);
    $("#sumShipping").textContent = cart.length ? "پس از ثبت سفارش" : money(0);
    $("#sumTotal").textContent = money(total);
    const badge = document.querySelector(".basket-btn");
    if (badge) badge.setAttribute("aria-label", `سبد خرید، ${cart.length} قلم`);
  }
  itemsRoot.addEventListener("click", e => {
    const remove = e.target.closest("[data-remove]");
    const change = e.target.closest("[data-delta]");
    const cart = readCart();
    if (remove) { cart.splice(Number(remove.dataset.remove), 1); saveCart(cart); render(); }
    if (change) { const i = Number(change.dataset.index); if (!cart[i]) return; cart[i].quantity = Math.max(1, Math.min(99, Number(cart[i].quantity) + Number(change.dataset.delta))); saveCart(cart); render(); }
  });
  $("#checkoutBtn").addEventListener("click", () => {
    const cart = readCart();
    if (!cart.length) { alert("سبد خرید شما خالی است."); return; }
    let orders = []; try { orders = JSON.parse(localStorage.getItem("layerlab-demo-orders") || "[]"); } catch {}
    const amount = cart.reduce((sum, item) => sum + (products.find(p => p.id === Number(item.productId))?.price || 0) * item.quantity, 0);
    const order = { id: `LL-${Date.now().toString().slice(-7)}`, createdAt: new Date().toISOString(), items: cart, total: amount, paymentStatus: "در انتظار پرداخت", status: "ثبت‌شده", demo: true };
    orders.unshift(order); localStorage.setItem("layerlab-demo-orders", JSON.stringify(orders));
    saveCart([]); render();
    alert(`سفارش آزمایشی ${order.id} ثبت شد. پرداخت واقعی انجام نشده و سفارش پرداخت‌شده نیست. برای اتصال درگاه باید بک‌اند و درگاه واقعی راه‌اندازی شوند.`);
    location.href = "account.html#orders";
  });
  render();
})();
