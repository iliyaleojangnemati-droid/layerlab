const headerSiteContainer = document.querySelector('#headerSite');
const footerSiteContainer = document.querySelector('#footerSite');

const headerHandler = () => {
    if (!headerSiteContainer) return;
    headerSiteContainer.insertAdjacentHTML(
        "beforeend",
        `
            <div class="container">
                <div class="header-site">
                    <a href="index.html" class="header-logo">
                    <div class="logo-image"></div>
                    <div href="index.html" class="titles-logo">
                        <span>LayerLab</span>
                        <p>طراحی صنعتی و چاپ سه بعدی</p>
                    </div>
                    </a>
                    <div class="header-menu">
                    <ul>
                        <li><a href="index.html" class="header-active">خانه</a></li>
                        <li>
                        <a href="index.html#services-section">خدمات</a>
                        <ul>
                            <li><a href="order.html?service=3d-print">
                                <div class="dote-li"></div>طراحی و چاپ سه بعدی
                            </a></li>
                            <li><a href="order.html?service=industrial-design">
                                <div class="dote-li"></div>طراحی قطعات صنعتی
                            </a></li>
                            <li><a href="order.html?service=cnc">
                                <div class="dote-li"></div>ماشین کاری CNC
                            </a></li>
                            <li><a href="order.html?service=mold">
                                <div class="dote-li"></div>طراحی و تولید قالب صنعتی
                            </a></li>
                            <li><a href="order.html?service=reverse">
                                <div class="dote-li"></div>مهندسی معکوس
                            </a></li>
                            <li><a href="order.html?service=assembly">
                                <div class="dote-li"></div>تولید مجموعه صنعتی (صفر تا صد)
                            </a></li>
                        </ul>
                        </li>
                        <li>
                        <a href="shop.html">فروشگاه</a>
                        <ul>
                            <li><a href="shop.html?category=استندها">
                                <div class="dote-li"></div>استندها
                            </a></li>
                            <li><a href="shop.html?category=نظم‌دهنده‌ها">
                                <div class="dote-li"></div>نظم دهنده ها
                            </a></li>
                            <li><a href="shop.html?category=جاکلیدی">
                                <div class="dote-li"></div>جاکلیدی
                            </a></li>
                            <li><a href="shop.html?category=گیمینگ">
                                <div class="dote-li"></div>گیمینگ
                            </a></li>
                            <li><a href="shop.html?category=قطعات صنعتی">
                                <div class="dote-li"></div>قطعات صنعتی
                            </a></li>
                        </ul>
                        </li>
                        <li><a href="shop.html">محصولات</a></li>
                        <li><a href="index.html#why-layerlab">درباره ما</a></li>
                        <li><a href="index.html#footerSite">تماس با ما</a></li>
                    </ul>
                    </div>
                    <div class="header-tools">
                    <a href="cart.html" class="basket-btn btn-ghost" aria-label="سبد خرید"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18"
                        viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                        stroke-linejoin="round" class="lucide lucide-shopping-bag">
                        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
                        <path d="M3 6h18"></path>
                        <path d="M16 10a4 4 0 0 1-8 0"></path>
                        </svg></a>
                    <a href="login.html" class="register-btn" id="headerAccountLink"><i class="bi bi-person"></i> ورود / ثبت‌نام</a>
                    </div>
                </div>
            </div>
        `
    );
}

const footerHandler = () => {
    if (!footerSiteContainer) return;
    footerSiteContainer.insertAdjacentHTML(
        "beforeend",
        `
            <div class="container">
                <!-- باکس سوالی دارید؟ -->
                <div class="footer-question">
                    <a href="#" class="btn btn-primary">
                    <span>عضویت در تلگرام</span>
                    <i class="bi bi-telegram"></i>
                    </a>
                    <div class="footer-question-content">
                    <h2>سوالی دارید؟</h2>
                    <p>
                        ما اینجا هستیم تا به شما کمک کنیم. برای دریافت راهنمایی،
                        پاسخ به سؤالات و کسب اطلاعات بیشتر با ما در ارتباط باشید.
                    </p>
                    </div>
                </div>
                <!-- محتوای اصلی فوتر -->
                <div class="footer-content">
                    <div class="footer-main">
                    <!-- برند -->
                    <div class="footer-brand">
                        <a href="#" class="footer-logo">
                        <!-- جایگزین با لوگوی تصویری LayerLab -->
                        <span class="footer-logo-icon">
                            <i class="bi bi-layers-half"></i>
                        </span>
                        <span class="footer-logo-name">
                            Layer<span>Lab</span>
                        </span>
                        </a>
                        <p class="footer-brand-description">
                        از ایده تا قطعه نهایی؛ همراه شما در مسیر طراحی و تولید. عضو خبرنگار ما شوید.
                        </p>
                        <form class="footer-email-form">
                        <input type="email" placeholder="آدرس ایمیل خود را وارد کنید" aria-label="آدرس ایمیل" required>
                        <button type="button" class="btn btn-primary">
                            <i class="bi bi-arrow-left"></i>
                            عضویت
                        </button>
                        </form>
                    </div>
                    <!-- خدمات ما -->
                    <div class="footer-column footer-services">
                        <h3 class="footer-heading">خدمات ما</h3>
                        <ul>
                        <li><a href="order.html?service=3d-print">طراحی و چاپ سه‌بعدی</a></li>
                        <li><a href="order.html?service=cnc">ماشین‌کاری CNC قطعات مشتری</a></li>
                        <li><a href="order.html?service=mold">طراحی و تولید قالب صنعتی</a></li>
                        <li><a href="order.html?service=assembly">تولید مجموعه‌های صنعتی</a></li>
                        <li><a href="order.html?service=industrial-design">طراحی قطعات صنعتی</a></li>
                        <li><a href="order.html?service=reverse">مهندسی معکوس</a></li>
                        </ul>
                    </div>
                    <!-- اطلاعات سریع -->
                    <div class="footer-column footer-quick-links">
                        <h3 class="footer-heading">اطلاعات سریع</h3>
                        <ul>
                        <li><a href="index.html">صفحه اصلی</a></li>
                        <li><a href="shop.html">فروشگاه</a></li>
                        <li><a href="index.html#order-process">فرایند سفارش</a></li>
                        <li><a href="index.html#why-layerlab">چرا LayerLab؟</a></li>
                        <li><a href="#">تماس با ما</a></li>
                        <li><a href="#">راه های ارتباطی</a></li>
                        </ul>
                    </div>
                    </div>
                    <!-- نوار پایینی -->
                    <div class="footer-bottom">
                    <p class="footer-copyright">
                        © 2026 LayerLab. تمامی حقوق برای LayerLab محفوظ است.
                    </p>
                    <div class="footer-socials">
                        <a href="#" aria-label="تلگرام">
                        <i class="bi bi-telegram"></i>
                        </a>
                        <a href="#" aria-label="ایکس">
                        <i class="bi bi-twitter"></i>
                        </a>
                        <a href="#" aria-label="اینستاگرام">
                        <i class="bi bi-instagram"></i>
                        </a>
                        <a href="#" aria-label="لینکدین">
                        <i class="bi bi-linkedin"></i>
                        </a>
                        <a href="#" aria-label="یوتیوب">
                        <i class="bi bi-youtube"></i>
                        </a>
                    </div>
                    </div>
                    <!-- عنوان سایت -->
                    <div class="layerlab-grad">
                    <h1>layerlab</h1>
                    </div>
                </div>
            </div>
        `
    );
}


const renderHomeProducts = () => {
    const grid = document.querySelector("#popular-products #productsGrid");
    const products = window.LayerLabProducts || [];
    if (!grid || !products.length) return;
    const imageFor = file => /^(data:|https?:)/.test(String(file || "")) ? file : `public/images/products/${file || ""}`;
    const money = price => `${new Intl.NumberFormat("fa-IR").format(Number(price || 0))} تومان`;
    const escapeHtml = window.LayerLabEscapeHTML || (value => String(value ?? ""));
    grid.innerHTML = products.slice(0, 5).map(product => `
      <article class="product-item">
        <div class="product-img">
          <a href="product.html?id=${encodeURIComponent(product.id)}"><img src="${escapeHtml(imageFor(product.image))}" alt="${escapeHtml(product.title)}" loading="lazy"></a>
        </div>
        <div class="product-desc">
          <div><a href="product.html?id=${encodeURIComponent(product.id)}" class="product-title">${escapeHtml(product.title)}</a></div>
          <div class="product-caption">${escapeHtml(product.category)}</div>
          <div class="product-price">
            <button class="add-basket-btn" type="button" data-home-add-cart="${product.id}" aria-label="افزودن به سبد خرید"><i class="bi bi-basket"></i></button>
            <span class="price">${money(product.price)}</span>
          </div>
        </div>
      </article>`).join("");
    grid.addEventListener("click", event => {
      const button = event.target.closest("[data-home-add-cart]");
      if (!button) return;
      const id = Number(button.dataset.homeAddCart);
      let cart = [];
      try { cart = JSON.parse(localStorage.getItem("layerlab-cart") || "[]"); } catch {}
      const found = cart.find(item => Number(item.productId) === id && !item.color && !item.engraving);
      if (found) found.quantity += 1;
      else cart.push({ productId: id, quantity: 1, color: null, engraving: "" });
      localStorage.setItem("layerlab-cart", JSON.stringify(cart));
      window.LayerLabToast?.show("محصول به سبد خرید اضافه شد.", "success");
    });
};

const loadHomePage = () => {
    headerHandler();
    footerHandler();
    renderHomeProducts();
    const accountLink = document.querySelector("#headerAccountLink");
    try {
        const user = JSON.parse(localStorage.getItem("layerlab-demo-current-user") || "null");
        if (user && accountLink) { accountLink.href = "account.html"; accountLink.innerHTML = '<i class="bi bi-person-check"></i> پنل کاربری'; }
    } catch {}
}

window.addEventListener('load', loadHomePage);
document.addEventListener("scroll", () => {
    if (!headerSiteContainer) return;
    const scrollTop = document.documentElement.scrollTop;
    headerSiteContainer.classList.toggle("scrolled", scrollTop > 32);
});