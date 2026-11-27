(() => {
    "use strict";
    const form = document.getElementById("customOrderForm");
    if (!form) return;
    const serviceButtons = [...document.querySelectorAll(".order-service")];
    const serviceInput = document.getElementById("selectedService");
    const description = document.getElementById("orderDescription");
    const count = document.getElementById("descriptionCount");
    const quantity = document.getElementById("orderQuantity");
    const fileInput = document.getElementById("orderFile");
    const fileName = document.getElementById("selectedFileName");
    const dropzone = document.getElementById("uploadDropzone");
    const feedback = document.getElementById("orderFeedback");

    const orderRepository = {
        create(order) {
            const key = "layerlab-demo-custom-orders";
            let orders = [];
            try { orders = JSON.parse(localStorage.getItem(key) || "[]"); } catch {}
            const record = { ...order, id: `CUS-${Date.now().toString().slice(-7)}`, createdAt: new Date().toISOString(), status: "جدید", quote: null, approval: "در انتظار", demo: true };
            orders.unshift(record);
            localStorage.setItem(key, JSON.stringify(orders));
            return Promise.resolve({ success: true, reference: record.id, order: record });
        }
    };

    const requestedService = new URLSearchParams(location.search).get("service");
    const serviceAliases = { design: "industrial-design", mold: "industrial-mold", assembly: "industrial-assembly", reverse: "reverse-engineering" };
    const normalizedService = serviceAliases[requestedService] || requestedService;
    if (normalizedService) {
        const matched = serviceButtons.find(button => button.dataset.service === normalizedService);
        if (matched) { serviceInput.value = matched.dataset.service; serviceButtons.forEach(button => { const active = button === matched; button.classList.toggle("is-selected", active); button.setAttribute("aria-pressed", String(active)); }); }
    }
    serviceButtons.forEach(button => button.addEventListener("click", () => {
        serviceInput.value = button.dataset.service;
        serviceButtons.forEach(item => {
            const selected = item === button;
            item.classList.toggle("is-selected", selected);
            item.setAttribute("aria-pressed", String(selected));
        });
    }));
    description.addEventListener("input", () => count.textContent = new Intl.NumberFormat("fa-IR").format(description.value.length));
    document.querySelectorAll("[data-quantity]").forEach(button => button.addEventListener("click", () => {
        const delta = button.dataset.quantity === "plus" ? 1 : -1;
        quantity.value = Math.min(999, Math.max(1, (Number(quantity.value) || 1) + delta));
    }));
    quantity.addEventListener("change", () => quantity.value = Math.min(999, Math.max(1, Number(quantity.value) || 1)));

    function notify(message, type) { feedback.textContent = message; feedback.className = `order-feedback is-visible is-${type}`; }
    function clearNotify() { feedback.textContent = ""; feedback.className = "order-feedback"; }
    function showFile(file) {
        if (!file) { fileName.textContent = ""; return; }
        if (file.size > 25 * 1024 * 1024) { fileInput.value = ""; fileName.textContent = ""; notify("حجم فایل نباید بیشتر از ۲۵ مگابایت باشد.", "error"); return; }
        fileName.textContent = `فایل انتخاب‌شده: ${file.name}`; clearNotify();
    }
    fileInput.addEventListener("change", () => showFile(fileInput.files[0]));
    ["dragenter", "dragover"].forEach(name => dropzone.addEventListener(name, event => { event.preventDefault(); dropzone.classList.add("is-dragover"); }));
    ["dragleave", "drop"].forEach(name => dropzone.addEventListener(name, event => { event.preventDefault(); dropzone.classList.remove("is-dragover"); }));
    dropzone.addEventListener("drop", event => {
        const file = event.dataTransfer.files[0]; if (!file) return;
        const transfer = new DataTransfer(); transfer.items.add(file); fileInput.files = transfer.files; showFile(file);
    });
    function errorFor(id, message) { const el = document.querySelector(`[data-error-for="${id}"]`); if (el) el.textContent = message; }
    function clearErrors() { document.querySelectorAll(".field-error").forEach(el => el.textContent = ""); }

    form.addEventListener("submit", async event => {
        event.preventDefault(); clearNotify(); clearErrors();
        let signedIn = null;
        try { signedIn = JSON.parse(localStorage.getItem("layerlab-demo-current-user") || "null"); } catch {}
        if (!signedIn?.email) {
            window.LayerLabToast?.show("برای ثبت سفارش سفارشی ابتدا وارد حساب کاربری خود شوید.", "warning");
            const returnTo = `order.html${location.search}`;
            location.href = `login.html?next=${encodeURIComponent(returnTo)}`;
            return;
        }
        const data = new FormData(form);
        const order = {
            service: data.get("service"),
            description: String(data.get("description") || "").trim(),
            quantity: Number(data.get("quantity")),
            color: data.get("color") || null,
            dimensionsMm: { length: Number(data.get("length")) || null, width: Number(data.get("width")) || null, height: Number(data.get("height")) || null },
            file: fileInput.files[0] ? { name: fileInput.files[0].name, size: fileInput.files[0].size, type: fileInput.files[0].type } : null,
            user: signedIn.name || "کاربر",
            userEmail: signedIn.email
        };
        let valid = true;
        if (!order.description) { errorFor("orderDescription", "لطفاً توضیحات سفارش را وارد کنید."); valid = false; }
        if (!Number.isInteger(order.quantity) || order.quantity < 1 || order.quantity > 999) { errorFor("orderQuantity", "تعداد باید بین ۱ تا ۹۹۹ باشد."); valid = false; }
        if (!valid) { notify("لطفاً موارد مشخص‌شده را بررسی و تکمیل کنید.", "error"); return; }

        const submit = form.querySelector(".order-submit");
        const original = submit.innerHTML; submit.disabled = true; submit.innerHTML = '<span>در حال ثبت درخواست...</span><i class="bi bi-arrow-repeat"></i>';
        try {
            const result = await orderRepository.create(order);
            notify(`درخواست شما با موفقیت ثبت شد. کد پیگیری: ${result.reference} — اطلاعات در پنل کاربری شما قابل مشاهده است. فایل انتخابی در این نسخه فقط به‌صورت نام فایل ثبت شده است.`, "success");
            window.LayerLabToast?.show("درخواست سفارشی با موفقیت ثبت شد.", "success");
            console.info("Mock custom order:", result);
        } catch (error) { notify("ثبت درخواست انجام نشد. لطفاً دوباره تلاش کنید.", "error"); console.error(error); }
        finally { submit.disabled = false; submit.innerHTML = original; }
    });
})();
