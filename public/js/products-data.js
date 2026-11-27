/*
  داده نمونه محصولات — برای اتصال بک‌اند، آرایه products را با پاسخ API جایگزین کنید.
  ساختار پیشنهادی هر محصول:
  { id, slug, title, category, shortDescription, description, price, oldPrice,
    createdAt, image, gallery[], colors[{name,hex}], engraving, specs[] }
*/
window.LayerLabEscapeHTML = value => String(value ?? '').replace(/[&<>\"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', "'": '&#39;' }[char]));

window.LayerLabProducts = [
    {
        id: 1, slug: "minimal-phone-stand", title: "استند موبایل مینیمال", category: "استندها",
        shortDescription: "یک استند موبایل مدرن و کاربردی با طراحی مینیمال، مناسب برای میز کار، مطالعه و گیمینگ.",
        description: "این استند با طراحی ساده و مهندسی‌شده، گوشی شما را در زاویه‌ای مناسب نگه می‌دارد. ساختار مستحکم و ابعاد جمع‌وجور آن باعث می‌شود برای میز کار و استفاده روزمره انتخابی کاربردی باشد.",
        price: 490000, oldPrice: 540000, createdAt: "2026-11-10", image: "desk-organizer.png",
        gallery: ["desk-organizer.png", "desk-organizer.png", "desk-organizer.png", "desk-organizer.png"],
        colors: [{ name: "آبی", hex: "#168cff" }, { name: "سفید", hex: "#d9dcff" }, { name: "مشکی", hex: "#25234d" }, { name: "بنفش", hex: "#8b18ed" }, { name: "صورتی", hex: "#d00083" }],
        engraving: true, specs: ["ساخته‌شده با فناوری چاپ سه‌بعدی", "طراحی ارگونومیک و پایدار", "قابل سفارش در رنگ‌های متنوع"]
    },
    {
        id: 2, slug: "modern-desk-organizer", title: "نظم‌دهنده رومیزی مدرن", category: "نظم‌دهنده‌ها",
        shortDescription: "نظم‌دهنده‌ای کاربردی برای مرتب‌سازی خودکار، مداد و لوازم کوچک روی میز.",
        description: "با بخش‌بندی کاربردی و طراحی مدرن، لوازم روزمره را در دسترس و مرتب نگه دارید. امکان انتخاب رنگ و ثبت سفارش اختصاصی فراهم است.",
        price: 590000, oldPrice: null, createdAt: "2026-11-08", image: "desk-organizer.png",
        gallery: ["desk-organizer.png", "desk-organizer.png"], colors: [{ name: "آبی", hex: "#168cff" }, { name: "سفید", hex: "#e6e8ff" }, { name: "مشکی", hex: "#25234d" }],
        engraving: true, specs: ["چاپ سه‌بعدی", "مناسب میز کار و مطالعه", "امکان شخصی‌سازی رنگ"]
    },
    {
        id: 3, slug: "layerlab-cube-keychain", title: "جاکلیدی مکعبی LayerLab", category: "جاکلیدی",
        shortDescription: "جاکلیدی خاص با فرم هندسی و ظاهر مدرن؛ مناسب استفاده روزمره و هدیه.",
        description: "فرم هندسی الهام‌گرفته از هویت بصری LayerLab، در ابعادی سبک و مناسب برای همراه داشتن کلیدها.",
        price: 290000, oldPrice: null, createdAt: "2026-11-07", image: "Neon L-Shaped Crystal Keychain.png",
        gallery: ["Neon L-Shaped Crystal Keychain.png", "Neon L-Shaped Crystal Keychain.png"], colors: [{ name: "آبی", hex: "#168cff" }, { name: "بنفش", hex: "#8b18ed" }, { name: "مشکی", hex: "#25234d" }],
        engraving: true, specs: ["چاپ سه‌بعدی", "وزن سبک", "رنگ‌بندی قابل انتخاب"]
    },
    {
        id: 4, slug: "gaming-headset-stand", title: "استند هدست گیمینگ", category: "گیمینگ",
        shortDescription: "پایه‌ای مستحکم و جذاب برای نگهداری هدست و مرتب‌کردن میز گیمینگ.",
        description: "طراحی مدرن این پایه، هدست را در جای مناسب نگه می‌دارد و به میز گیمینگ ظاهری منظم می‌دهد.",
        price: 690000, oldPrice: null, createdAt: "2026-11-06", image: "headphone-stand.png",
        gallery: ["headphone-stand.png"], colors: [{ name: "آبی", hex: "#168cff" }, { name: "مشکی", hex: "#25234d" }, { name: "بنفش", hex: "#8b18ed" }],
        engraving: false, specs: ["ساختار مستحکم", "مناسب انواع هدست", "تولید با چاپ سه‌بعدی"]
    },
    {
        id: 5, slug: "industrial-gear", title: "چرخ‌دنده صنعتی", category: "قطعات صنعتی",
        shortDescription: "قطعه صنعتی قابل سفارش بر اساس ابعاد و مشخصات فنی موردنیاز.",
        description: "این نمونه برای معرفی دسته قطعات صنعتی است. پیش از تولید، مشخصات فنی و کاربرد قطعه توسط کارشناسان بررسی و قیمت نهایی اعلام می‌شود.",
        price: 840000, oldPrice: null, createdAt: "2026-11-05", image: "desk-organizer.png",
        gallery: ["desk-organizer.png"], colors: [{ name: "مشکی", hex: "#25234d" }, { name: "آبی", hex: "#168cff" }],
        engraving: false, specs: ["تولید بر اساس سفارش", "امکان بررسی فایل فنی", "قیمت‌گذاری پس از بررسی مشخصات"]
    },
    {
        id: 6, slug: "tablet-holder", title: "پایه نگهدارنده تبلت", category: "استندها",
        shortDescription: "پایه‌ای کاربردی برای قرارگیری تبلت در زاویه مناسب.",
        description: "مناسب استفاده در محیط کار، مطالعه و تماشای محتوای تصویری.",
        price: 1290000, oldPrice: null, createdAt: "2026-11-04", image: "controller-stand.png",
        gallery: ["controller-stand.png"], colors: [{ name: "آبی", hex: "#168cff" }, { name: "مشکی", hex: "#25234d" }],
        engraving: true, specs: ["طراحی پایدار", "قابل سفارش در رنگ‌های مختلف"]
    },
    {
        id: 7, slug: "hex-pencil-holder", title: "ظرف خودکار شش‌ضلعی", category: "نظم‌دهنده‌ها",
        shortDescription: "جامدادی رومیزی با ساختار هندسی و طراحی متفاوت.",
        description: "برای مرتب‌سازی خودکارها و ابزارهای کوچک روی میز کار یا تحریر.",
        price: 390000, oldPrice: null, createdAt: "2026-11-03", image: "desk-organizer.png",
        gallery: ["desk-organizer.png"], colors: [{ name: "آبی", hex: "#168cff" }, { name: "سفید", hex: "#e6e8ff" }],
        engraving: true, specs: ["چاپ سه‌بعدی", "طراحی هندسی"]
    },
    {
        id: 8, slug: "gaming-controller-stand", title: "استند دسته بازی پلی‌استیشن", category: "گیمینگ",
        shortDescription: "پایه نگهدارنده دسته بازی برای میز گیمینگ.",
        description: "دسته بازی را به شکل مرتب روی میز قرار دهید و فضای اطراف کنسول را منظم کنید.",
        price: 490000, oldPrice: null, createdAt: "2026-11-02", image: "controller-stand.png",
        gallery: ["controller-stand.png"], colors: [{ name: "آبی", hex: "#168cff" }, { name: "بنفش", hex: "#8b18ed" }],
        engraving: true, specs: ["مناسب میز گیمینگ", "تولید با چاپ سه‌بعدی"]
    },
    {
        id: 9, slug: "custom-cnc-bracket", title: "براکت سفارشی CNC", category: "قطعات صنعتی",
        shortDescription: "قطعه قابل ماشین‌کاری CNC بر اساس نقشه یا نمونه ارسالی.",
        description: "برای ثبت سفارش، نقشه، ابعاد و جنس قطعه را ارسال کنید تا امکان‌سنجی و برآورد قیمت انجام شود.",
        price: 990000, oldPrice: null, createdAt: "2026-10-30", image: "desk-organizer.png",
        gallery: ["desk-organizer.png"], colors: [{ name: "مشکی", hex: "#25234d" }],
        engraving: false, specs: ["ماشین‌کاری بر اساس نقشه", "بررسی فنی پیش از تولید"]
    },
    {
        id: 10, slug: "cable-organizer", title: "نگهدارنده کابل رومیزی", category: "نظم‌دهنده‌ها",
        shortDescription: "راهکاری ساده برای مرتب نگه‌داشتن کابل‌های روی میز.",
        description: "ابعاد کوچک و طراحی کاربردی برای مدیریت کابل‌های پرکاربرد روی میز.",
        price: 220000, oldPrice: null, createdAt: "2026-10-28", image: "cable-organizer.png",
        gallery: ["cable-organizer.png"], colors: [{ name: "آبی", hex: "#168cff" }, { name: "مشکی", hex: "#25234d" }],
        engraving: true, specs: ["سبک و کم‌جا", "چاپ سه‌بعدی"]
    }
];

// محصولات تازه‌ای که مدیر از پنل مدیریت منتشر کرده است، به کاتالوگ عمومی افزوده می‌شوند.
(() => {
    try {
        const state = JSON.parse(localStorage.getItem("layerlab-demo-admin-state") || "null");
        const adminProducts = Array.isArray(state?.products) ? state.products : [];
        const colorPalette = { "آبی": "#2196ff", "بنفش": "#a855f7", "سفید": "#e6e8ff", "مشکی": "#25234d", "قرمز": "#ef4444", "طوسی": "#94a3b8" };
        adminProducts.filter(item => item.publicVisible && item.status === "فعال").slice().reverse().forEach(item => {
            const id = Number(item.publicProductId || (100000 + Number(item.id)));
            if (window.LayerLabProducts.some(product => Number(product.id) === id)) return;
            const image = item.imageData || "Neon L-Shaped Crystal Keychain.png";
            const colors = String(item.colors || "").split(/[،,]/).map(name => name.trim()).filter(Boolean).map(name => ({ name, hex: colorPalette[name] || "#64748b" }));
            window.LayerLabProducts.unshift({
                id, slug: `admin-product-${id}`, title: item.name, category: item.category,
                shortDescription: item.short || "محصول تازه منتشرشده توسط LayerLab",
                description: item.technical || item.short || "این محصول توسط مدیر فروشگاه اضافه شده است.",
                price: Number(item.price || 0), oldPrice: null,
                createdAt: item.createdAt || new Date().toISOString(),
                image, gallery: [image], colors: colors.length ? colors : [{ name: "مشکی", hex: "#25234d" }],
                engraving: false, specs: String(item.technical || "").split(/\n+/).filter(Boolean)
            });
        });
    } catch (error) { console.warn("LayerLab admin products could not be loaded.", error); }
})();
