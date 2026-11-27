/* LayerLab Admin Panel demo controller. Replace DemoStore with API services when backend is connected. */
(() => {
  const root = document.getElementById('llAdmin');
  if (!root || root.dataset.initialized) return;
  root.dataset.initialized = 'true';
  const $ = (s, scope=root) => scope.querySelector(s);
  const $$ = (s, scope=root) => [...scope.querySelectorAll(s)];
  const demoStore = {
    categories: ['استندها','نظم‌دهنده‌ها','جاکلیدی','گیمینگ','قطعات صنعتی'],
    products: [
      {id:1,name:'استند رومیزی موبایل آلفا',category:'استندها',price:485000,stock:24,status:'فعال',colors:'مشکی، سفید، آبی',short:'استند کاربردی با زاویه قابل تنظیم',technical:'PLA؛ ابعاد ۱۲×۸×۶ سانتی‌متر'},
      {id:2,name:'نظم‌دهنده رومیزی ماژولار',category:'نظم‌دهنده‌ها',price:690000,stock:12,status:'فعال',colors:'مشکی، طوسی',short:'نظم‌دهنده چندبخشی میز کار',technical:'PETG؛ طراحی ماژولار'},
      {id:3,name:'جاکلیدی اسم سفارشی',category:'جاکلیدی',price:185000,stock:0,status:'ناموجود',colors:'قرمز، آبی، سفید',short:'قابل سفارش با نام دلخواه',technical:'PLA؛ ابعاد متغیر'},
      {id:4,name:'پایه هدست گیمینگ نئون',category:'گیمینگ',price:820000,stock:8,status:'فعال',colors:'مشکی، بنفش',short:'پایه هدست با طراحی مدرن',technical:'PLA+؛ ارتفاع ۲۵ سانتی‌متر'},
      {id:5,name:'براکت اتصال صنعتی',category:'قطعات صنعتی',price:1250000,stock:5,status:'پیش‌نویس',colors:'مشکی',short:'قطعه مهندسی قابل تولید سفارشی',technical:'ابعاد و متریال طبق نقشه'}
    ],
    orders: [
      {id:'LL-2048',user:'علی محمدی',date:'۱۴۰۵/۰۸/۲۹',items:'استند موبایل × ۲',total:970000,status:'تکمیل شده'},
      {id:'LL-2045',user:'سارا رضایی',date:'۱۴۰۵/۰۸/۲۸',items:'نظم‌دهنده رومیزی × ۱',total:690000,status:'در حال پردازش'},
      {id:'LL-2039',user:'امیر کریمی',date:'۱۴۰۵/۰۸/۲۷',items:'پایه هدست × ۱',total:820000,status:'در انتظار پرداخت'},
      {id:'LL-2036',user:'نگار احمدی',date:'۱۴۰۵/۰۸/۲۶',items:'جاکلیدی سفارشی × ۳',total:555000,status:'ارسال شده'},
      {id:'LL-2032',user:'رضا حیدری',date:'۱۴۰۵/۰۸/۲۵',items:'استند موبایل × ۱',total:485000,status:'لغو شده'}
    ],
    custom: [
      {id:'CUS-1082',user:'مریم نادری',description:'طراحی و چاپ قطعه جایگزین دستگاه',date:'۱۴۰۵/۰۸/۲۹',price:0,approved:'در انتظار',status:'جدید',details:'قطعه پلاستیکی طبق نمونه ارسالی؛ تعداد ۴ عدد'},
      {id:'CUS-1079',user:'علی محمدی',description:'ماشین‌کاری CNC قطعه پلاستیکی',date:'۱۴۰۵/۰۸/۲۸',price:2450000,approved:'در انتظار',status:'قیمت ارسال‌شده',details:'ماشین‌کاری قطعه ارائه‌شده توسط مشتری'},
      {id:'CUS-1074',user:'سارا رضایی',description:'طراحی قالب صنعتی',date:'۱۴۰۵/۰۸/۲۶',price:6800000,approved:'تأیید شده',status:'تأیید مشتری',details:'طراحی اولیه قالب تزریق؛ فایل نقشه دریافت شده'},
      {id:'CUS-1068',user:'امیر کریمی',description:'ساخت قطعه با چاپ سه‌بعدی',date:'۱۴۰۵/۰۸/۲۴',price:1250000,approved:'تأیید شده',status:'در حال تولید',details:'تولید نمونه اولیه با متریال PETG'}
    ],
    users: [
      {id:1,name:'علی محمدی',phone:'۰۹۱۲۱۲۳۴۵۶۷',email:'ali@example.com',joined:'۱۴۰۵/۰۵/۱۲',orders:8,status:'فعال'},
      {id:2,name:'سارا رضایی',phone:'۰۹۳۵۱۲۳۴۵۶۷',email:'sara@example.com',joined:'۱۴۰۵/۰۶/۰۳',orders:5,status:'فعال'},
      {id:3,name:'امیر کریمی',phone:'۰۹۱۹۱۲۳۴۵۶۷',email:'amir@example.com',joined:'۱۴۰۵/۰۷/۲۱',orders:2,status:'فعال'},
      {id:4,name:'نگار احمدی',phone:'۰۹۹۰۱۲۳۴۵۶۷',email:'negar@example.com',joined:'۱۴۰۵/۰۸/۰۱',orders:1,status:'مسدود'}
    ],
    tickets: [
      {id:'TK-302',user:'سارا رضایی',subject:'پیگیری زمان ارسال سفارش',status:'باز',messages:[['user','سلام، سفارش من چه زمانی ارسال می‌شود؟','امروز، ۰۹:۱۵']]},
      {id:'TK-298',user:'علی محمدی',subject:'سؤال درباره سفارش سفارشی',status:'باز',messages:[['user','برای ساخت قطعه با ابعاد دلخواه چه اطلاعاتی لازم است؟','دیروز، ۱۶:۴۰'],['admin','لطفاً ابعاد، جنس قطعه و تعداد موردنیاز را ارسال کنید.','دیروز، ۱۷:۱۰'],['user','ممنون، اطلاعات را آماده می‌کنم.','امروز، ۰۸:۲۰']]},
      {id:'TK-291',user:'امیر کریمی',subject:'مشکل در پرداخت',status:'بسته',messages:[['user','پرداخت من ناموفق شده است.','۲ روز پیش']]}
    ],
    services: ['طراحی قطعات صنعتی','طراحی و چاپ سه‌بعدی قطعات','ماشین‌کاری CNC قطعات مشتری','طراحی و تولید قالب صنعتی','تولید مجموعه‌های صنعتی','مهندسی معکوس'],
    transactions: [
      {id:'TR-8801',user:'علی محمدی',desc:'پرداخت سفارش LL-2048',date:'۱۴۰۵/۰۸/۲۹',amount:970000,status:'موفق'},
      {id:'TR-8798',user:'سارا رضایی',desc:'پرداخت سفارش LL-2045',date:'۱۴۰۵/۰۸/۲۸',amount:690000,status:'در انتظار'},
      {id:'TR-8792',user:'امیر کریمی',desc:'پرداخت سفارش LL-2039',date:'۱۴۰۵/۰۸/۲۷',amount:820000,status:'ناموفق'}
    ]
  };
  try {
    const saved = JSON.parse(localStorage.getItem("layerlab-demo-admin-state") || "null");
    if (saved && typeof saved === "object") Object.assign(demoStore, saved);
  } catch {}
  try {
    const registeredUsers = JSON.parse(localStorage.getItem("layerlab-demo-users") || "[]");
    registeredUsers.forEach(item => {
      if (!demoStore.users.some(x => x.email === item.email)) demoStore.users.unshift({ id: item.id, name: item.name, phone: "—", email: item.email, joined: new Intl.DateTimeFormat("fa-IR").format(new Date(item.createdAt || Date.now())), orders: 0, status: "فعال" });
    });
    const customRequests = JSON.parse(localStorage.getItem("layerlab-demo-custom-orders") || "[]");
    customRequests.forEach(item => {
      if (!demoStore.custom.some(x => x.id === item.id)) demoStore.custom.unshift({ id: item.id, user: item.user || "کاربر نمایشی", description: item.service || "درخواست سفارشی", date: new Intl.DateTimeFormat("fa-IR").format(new Date(item.createdAt || Date.now())), price: item.quote || 0, approved: item.approval || "در انتظار", status: item.status || "جدید", details: item.description || "" });
    });
    const shopOrders = JSON.parse(localStorage.getItem("layerlab-demo-orders") || "[]");
    shopOrders.forEach(item => {
      if (!demoStore.orders.some(x => x.id === item.id)) demoStore.orders.unshift({ id: item.id, user: "کاربر نمایشی", date: new Intl.DateTimeFormat("fa-IR").format(new Date(item.createdAt || Date.now())), items: `${(item.items || []).length} قلم کالا`, total: item.total || 0, status: item.status || "در انتظار پرداخت" });
    });
    const userTickets = JSON.parse(localStorage.getItem("layerlab-demo-tickets") || "[]");
    userTickets.forEach(item => {
      if (!demoStore.tickets.some(x => x.id === item.id)) demoStore.tickets.unshift({ id: item.id, user: item.user || "کاربر نمایشی", subject: item.subject || "تیکت جدید", status: item.status || "باز", messages: [["user", item.message || "", "همین حالا"]] });
    });
  } catch {}
  const persistAdminState = () => {
    try { localStorage.setItem("layerlab-demo-admin-state", JSON.stringify(demoStore)); return true; }
    catch (error) { toast("فضای ذخیره‌سازی مرورگر کافی نیست؛ تصویر کوچک‌تری انتخاب کنید."); return false; }
  };
  window.addEventListener("beforeunload", persistAdminState);
  const readImageData = file => new Promise((resolve, reject) => {
    if (!file || !file.size) return resolve(null);
    if (!file.type.startsWith("image/")) return reject(new Error("فایل انتخاب‌شده باید تصویر باشد."));
    if (file.size > 1500 * 1024) return reject(new Error("حجم تصویر باید کمتر از ۱٫۵ مگابایت باشد."));
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("خواندن تصویر با خطا روبه‌رو شد."));
    reader.readAsDataURL(file);
  });
  let activeTicket = null, dialogMode = '';
  const money = n => Number(n||0).toLocaleString('fa-IR')+' تومان';
  const escapeHtml = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const statusClass = s => ({'فعال':'green','موفق':'green','تکمیل شده':'green','تأیید شده':'green','ارسال شده':'blue','در حال پردازش':'blue','در حال تولید':'purple','قیمت ارسال‌شده':'purple','جدید':'yellow','در انتظار پرداخت':'yellow','در انتظار':'yellow','در انتظار تأیید':'yellow','مسدود':'red','ناموفق':'red','لغو شده':'red','بسته':'green','باز':'yellow','پیش‌نویس':'purple','ناموجود':'red'}[s]||'blue');
  const badge = s => `<span class="ll-admin-status ll-admin-status--${statusClass(s)}">${escapeHtml(s)}</span>`;
  const toast = msg => {const el=document.createElement('div');el.className='ll-admin-toast';el.innerHTML=`<i class="bi bi-check-circle"></i>${escapeHtml(msg)}`;$('#adminToastRegion').append(el);setTimeout(()=>el.remove(),2800)};
  const openPage = name => {$$('.ll-admin-page').forEach(p=>p.classList.toggle('is-active',p.dataset.view===name));$$('.ll-admin-nav__link').forEach(b=>b.classList.toggle('is-active',b.dataset.page===name));$('#llAdmin').scrollIntoView({behavior:'smooth',block:'start'});$('#llAdminSidebar').classList.remove('is-open');$('#adminOverlay').classList.remove('is-visible');};
  const showDialog = (title, body, mode) => {dialogMode=mode;$('#adminDialogContent').innerHTML=`<h2>${title}</h2>${body}`;$('#adminDialog').showModal();};
  const closeDialog = () => $('#adminDialog').close();
  const categoryOptions = selected => demoStore.categories.map(c=>`<option ${c===selected?'selected':''}>${escapeHtml(c)}</option>`).join('');
  const renderProducts = () => {
    const q=($('#productSearch')?.value||'').trim().toLowerCase(), cat=$('#productCategoryFilter')?.value||'', st=$('#productStatusFilter')?.value||'';
    $('#productsTable').innerHTML=demoStore.products.filter(p=>(!q||`${p.name} ${p.id}`.toLowerCase().includes(q))&&(!cat||p.category===cat)&&(!st||p.status===st)).map(p=>`<tr><td><strong>${escapeHtml(p.name)}</strong><span class="muted">کد محصول: PR-${p.id}</span></td><td>${escapeHtml(p.category)}</td><td>${money(p.price)}</td><td>${p.stock.toLocaleString('fa-IR')}</td><td>${badge(p.status)}</td><td><div class="ll-admin-table-actions"><button class="ll-admin-mini-btn" data-edit-product="${p.id}" title="ویرایش"><i class="bi bi-pencil"></i></button><button class="ll-admin-mini-btn" data-delete-product="${p.id}" title="حذف"><i class="bi bi-trash"></i></button></div></td></tr>`).join('')||emptyRow(6,'محصولی پیدا نشد');
    $('#navProductsCount').textContent=demoStore.products.length.toLocaleString('fa-IR');$('#reportProducts').textContent=demoStore.products.filter(p=>p.status==='فعال').length.toLocaleString('fa-IR');
    $('#productCategoryFilter').innerHTML='<option value="">همه دسته‌بندی‌ها</option>'+categoryOptions(cat);
  };
  const emptyRow=(n,msg)=>`<tr><td colspan="${n}" style="text-align:center;padding:28px;color:#8998bb">${msg}</td></tr>`;
  const renderCategories=()=>{$('#categoriesGrid').innerHTML=demoStore.categories.map((c,i)=>`<article class="ll-admin-category-card"><span class="ll-admin-category-card__icon"><i class="bi bi-${['phone','grid','key','controller','gear'][i%5]}"></i></span><div><strong>${escapeHtml(c)}</strong><small>${demoStore.products.filter(p=>p.category===c).length.toLocaleString('fa-IR')} محصول در این دسته</small></div><div class="ll-admin-category-card__actions"><button class="ll-admin-mini-btn" data-edit-category="${i}"><i class="bi bi-pencil"></i></button><button class="ll-admin-mini-btn" data-delete-category="${i}"><i class="bi bi-trash"></i></button></div></article>`).join('')};
  const renderOrders=()=>{const q=($('#ordersSearch')?.value||'').toLowerCase(),st=$('#ordersFilter')?.value||'';$('#ordersTable').innerHTML=demoStore.orders.filter(o=>(!q||`${o.id} ${o.user}`.toLowerCase().includes(q))&&(!st||o.status===st)).map(o=>`<tr><td><strong>${o.id}</strong></td><td>${escapeHtml(o.user)}</td><td>${o.date}</td><td>${escapeHtml(o.items)}</td><td>${money(o.total)}</td><td>${badge(o.status)}</td><td><button class="ll-admin-mini-btn" data-order-detail="${o.id}" title="جزئیات و تغییر وضعیت"><i class="bi bi-eye"></i></button></td></tr>`).join('')||emptyRow(7,'سفارشی یافت نشد')};
  const renderCustom=()=>{const q=($('#customSearch')?.value||'').toLowerCase(),st=$('#customFilter')?.value||'';$('#customTable').innerHTML=demoStore.custom.filter(o=>(!q||`${o.id} ${o.user} ${o.description}`.toLowerCase().includes(q))&&(!st||o.status===st)).map(o=>`<tr><td><strong>${o.id}</strong></td><td>${escapeHtml(o.user)}</td><td>${escapeHtml(o.description)}<span class="muted">${escapeHtml(o.details)}</span></td><td>${o.date}</td><td>${o.price?money(o.price):'ثبت نشده'}</td><td>${badge(o.approved)}</td><td>${badge(o.status)}</td><td><button class="ll-admin-mini-btn" data-custom-detail="${o.id}" title="بررسی درخواست"><i class="bi bi-pencil-square"></i></button></td></tr>`).join('')||emptyRow(8,'درخواستی یافت نشد')};
  const renderUsers=()=>{const q=($('#usersSearch')?.value||'').toLowerCase(),st=$('#usersFilter')?.value||'';$('#usersTable').innerHTML=demoStore.users.filter(u=>(!q||`${u.name} ${u.email} ${u.phone}`.toLowerCase().includes(q))&&(!st||u.status===st)).map(u=>`<tr><td><strong>${escapeHtml(u.name)}</strong><span class="muted">شناسه کاربر: US-${u.id}</span></td><td>${u.phone}</td><td>${escapeHtml(u.email)}</td><td>${u.joined}</td><td>${u.orders.toLocaleString('fa-IR')}</td><td>${badge(u.status)}</td><td><button class="ll-admin-mini-btn" data-user-toggle="${u.id}" title="تغییر وضعیت"><i class="bi bi-person-lock"></i></button></td></tr>`).join('')||emptyRow(7,'کاربری یافت نشد')};
  const renderTickets=()=>{$('#ticketList').innerHTML=demoStore.tickets.map(t=>`<button class="ll-admin-ticket-item ${activeTicket===t.id?'is-active':''}" data-ticket="${t.id}"><span class="ll-admin-ticket-item__avatar">${escapeHtml(t.user.slice(0,1))}</span><span class="ll-admin-ticket-item__copy"><strong>${escapeHtml(t.subject)}</strong><small>${escapeHtml(t.user)} · ${t.id}</small></span>${badge(t.status)}</button>`).join('');const t=demoStore.tickets.find(x=>x.id===activeTicket);if(!t){$('#ticketDetail').innerHTML='<div class="ll-admin-empty"><i class="bi bi-chat-square-text"></i><strong>یک تیکت را انتخاب کنید</strong><span>برای مشاهده پیام‌ها و پاسخ‌گویی، یکی از تیکت‌ها را انتخاب کنید.</span></div>';return;}$('#ticketDetail').innerHTML=`<div class="ll-admin-ticket-head"><strong>${escapeHtml(t.subject)}</strong><small>${escapeHtml(t.user)} · ${t.id} · ${badge(t.status)}</small></div><div class="ll-admin-messages">${t.messages.map(m=>`<div class="ll-admin-message ${m[0]==='admin'?'is-admin':''}">${escapeHtml(m[1])}<small>${m[0]==='admin'?'پاسخ پشتیبانی':'پیام کاربر'} · ${m[2]}</small></div>`).join('')}</div><form class="ll-admin-reply" id="ticketReplyForm"><textarea id="ticketReplyText" placeholder="پاسخ خود را بنویسید..." required></textarea><button class="btn btn-primary btn-sm" type="submit">ارسال پاسخ <i class="bi bi-send"></i></button></form>`};
  const renderServices=()=>{$('#servicesGrid').innerHTML=demoStore.services.map((s,i)=>`<article class="ll-admin-category-card"><span class="ll-admin-category-card__icon"><i class="bi bi-${['rulers','printer','gear','boxes','fan','search'][i%6]}"></i></span><div><strong>${escapeHtml(s)}</strong><small>خدمت شماره ${ (i+1).toLocaleString('fa-IR')}</small></div><div class="ll-admin-category-card__actions"><button class="ll-admin-mini-btn" data-edit-service="${i}"><i class="bi bi-pencil"></i></button><button class="ll-admin-mini-btn" data-delete-service="${i}"><i class="bi bi-trash"></i></button></div></article>`).join('')};
  const renderTransactions=()=>{const q=($('#transactionsSearch')?.value||'').toLowerCase(),st=$('#transactionsFilter')?.value||'';$('#transactionsTable').innerHTML=demoStore.transactions.filter(t=>(!q||`${t.id} ${t.user}`.toLowerCase().includes(q))&&(!st||t.status===st)).map(t=>`<tr><td><strong>${t.id}</strong></td><td>${escapeHtml(t.user)}</td><td>${escapeHtml(t.desc)}</td><td>${t.date}</td><td>${money(t.amount)}</td><td>${badge(t.status)}</td></tr>`).join('')||emptyRow(6,'تراکنشی یافت نشد')};
  const renderDashboard=()=>{$('#dashboardOrders').innerHTML=demoStore.orders.slice(0,4).map(o=>`<tr><td><strong>${o.id}</strong></td><td>${escapeHtml(o.user)}</td><td>${money(o.total)}</td><td>${badge(o.status)}</td></tr>`).join('');$('#statOrders').textContent=(128+demoStore.orders.length-5).toLocaleString('fa-IR');$('#statUsers').textContent=(1248+demoStore.users.length-4).toLocaleString('fa-IR');$('#statCustom').textContent=demoStore.custom.filter(x=>!['تکمیل شده'].includes(x.status)).length.toLocaleString('fa-IR')};
  const renderAll=()=>{renderProducts();renderCategories();renderOrders();renderCustom();renderUsers();renderTickets();renderServices();renderTransactions();renderDashboard()};
  const productForm=(p={})=>`<p>اطلاعات محصول را وارد کنید. پس از ذخیره، محصول فعال در فروشگاه نمایش داده می‌شود.</p><div class="ll-admin-dialog__grid"><label class="full">عنوان محصول<input name="name" required value="${escapeHtml(p.name||'')}" placeholder="مثلاً استند رومیزی موبایل"></label><label>دسته‌بندی<select name="category" required>${categoryOptions(p.category)}</select></label><label>قیمت (تومان)<input name="price" type="number" min="0" required value="${p.price||''}"></label><label>موجودی<input name="stock" type="number" min="0" value="${p.stock??0}"></label><label>وضعیت<select name="status">${['فعال','پیش‌نویس','ناموجود'].map(s=>`<option ${p.status===s?'selected':''}>${s}</option>`)}</select></label><label class="full">رنگ‌های موجود<input name="colors" value="${escapeHtml(p.colors||'')}" placeholder="مشکی، سفید، آبی"></label><label class="full">تصاویر محصول<input name="images" type="file" accept="image/*" multiple><small>تصویر اول برای نمایش کارت محصول در فروشگاه استفاده می‌شود (حداکثر ۱٫۵ مگابایت).</small></label><label class="full">توضیحات کوتاه<textarea name="short" rows="2">${escapeHtml(p.short||'')}</textarea></label><label class="full">توضیحات فنی<textarea name="technical" rows="3">${escapeHtml(p.technical||'')}</textarea></label></div>`;
  const categoryForm=(value='')=>`<p>نام دسته‌بندی را وارد کنید.</p><label>عنوان دسته‌بندی<input name="categoryName" required value="${escapeHtml(value)}" placeholder="نام دسته‌بندی جدید"></label>`;
  const serviceForm=(value='')=>`<p>عنوان خدمت قابل ارائه توسط LayerLab را وارد کنید.</p><label>عنوان خدمت<input name="serviceName" required value="${escapeHtml(value)}"></label>`;
  const customForm=o=>`<p><b>${escapeHtml(o.id)} · ${escapeHtml(o.user)}</b><br>${escapeHtml(o.description)}<br>${escapeHtml(o.details)}</p><div class="ll-admin-dialog__grid"><label>قیمت پیشنهادی (تومان)<input name="price" type="number" min="0" required value="${o.price||''}"></label><label>وضعیت درخواست<select name="status">${['جدید','در حال بررسی','قیمت ارسال‌شده','تأیید مشتری','در حال تولید','تکمیل شده'].map(s=>`<option ${o.status===s?'selected':''}>${s}</option>`)}</select></label><label>وضعیت تأیید مشتری<select name="approved">${['در انتظار','تأیید شده','رد شده'].map(s=>`<option ${o.approved===s?'selected':''}>${s}</option>`).join('')}</select></label><label class="full">یادداشت مدیر<textarea name="note" rows="3" placeholder="یادداشت داخلی یا توضیح قیمت..."></textarea></label></div>`;
  root.addEventListener('click',e=>{
    const nav=e.target.closest('[data-page]');if(nav){openPage(nav.dataset.page);return;}
    const go=e.target.closest('[data-go]');if(go){openPage(go.dataset.go);return;}
    if(e.target.closest('#adminMenuToggle')){$('#llAdminSidebar').classList.toggle('is-open');$('#adminOverlay').classList.toggle('is-visible');}
    if(e.target.closest('#adminOverlay')){$('#llAdminSidebar').classList.remove('is-open');$('#adminOverlay').classList.remove('is-visible');}
    if(e.target.closest('[data-close-dialog]'))closeDialog();
    if(e.target.closest('[data-action="add-product"]'))showDialog('افزودن محصول جدید',productForm(),'add-product');
    if(e.target.closest('[data-action="add-category"]'))showDialog('افزودن دسته‌بندی',categoryForm(),'add-category');
    if(e.target.closest('[data-action="add-service"]'))showDialog('افزودن خدمت',serviceForm(),'add-service');
    const ep=e.target.closest('[data-edit-product]');if(ep){const p=demoStore.products.find(x=>x.id==ep.dataset.editProduct);showDialog('ویرایش محصول',productForm(p),'edit-product:'+p.id);}
    const dp=e.target.closest('[data-delete-product]');if(dp){const p=demoStore.products.find(x=>x.id==dp.dataset.deleteProduct);if(confirm(`محصول «${p.name}» حذف شود؟`)){demoStore.products=demoStore.products.filter(x=>x.id!==p.id);persistAdminState();renderAll();toast('محصول از فهرست نمایشی و فروشگاه حذف شد.');}}
    const ec=e.target.closest('[data-edit-category]');if(ec){const i=+ec.dataset.editCategory;showDialog('ویرایش دسته‌بندی',categoryForm(demoStore.categories[i]),'edit-category:'+i);}
    const dc=e.target.closest('[data-delete-category]');if(dc){const i=+dc.dataset.deleteCategory,c=demoStore.categories[i];if(demoStore.products.some(p=>p.category===c)){toast('ابتدا محصولات این دسته را به دسته دیگری منتقل کنید.');return;}if(confirm('این دسته‌بندی حذف شود؟')){demoStore.categories.splice(i,1);renderAll();toast('دسته‌بندی حذف شد.');}}
    const eo=e.target.closest('[data-order-detail]');if(eo){const o=demoStore.orders.find(x=>x.id===eo.dataset.orderDetail);showDialog('جزئیات سفارش',`<p>سفارش <b>${o.id}</b> متعلق به ${escapeHtml(o.user)}<br>${escapeHtml(o.items)}<br>مبلغ: ${money(o.total)}</p><label>وضعیت سفارش<select name="orderStatus">${['در انتظار پرداخت','در حال پردازش','ارسال شده','تکمیل شده','لغو شده'].map(s=>`<option ${o.status===s?'selected':''}>${s}</option>`)}</select></label>`,'order:'+o.id);}
    const ecus=e.target.closest('[data-custom-detail]');if(ecus){const o=demoStore.custom.find(x=>x.id===ecus.dataset.customDetail);showDialog('بررسی و قیمت‌گذاری درخواست',customForm(o),'custom:'+o.id);}
    const ut=e.target.closest('[data-user-toggle]');if(ut){const u=demoStore.users.find(x=>x.id==ut.dataset.userToggle);u.status=u.status==='فعال'?'مسدود':'فعال';persistAdminState();renderUsers();toast('وضعیت کاربر تغییر کرد.');}
    const ti=e.target.closest('[data-ticket]');if(ti){activeTicket=ti.dataset.ticket;renderTickets();}
    const es=e.target.closest('[data-edit-service]');if(es){const i=+es.dataset.editService;showDialog('ویرایش خدمت',serviceForm(demoStore.services[i]),'edit-service:'+i);}
    const ds=e.target.closest('[data-delete-service]');if(ds){const i=+ds.dataset.deleteService;if(confirm('این خدمت از فهرست نمایشی حذف شود؟')){demoStore.services.splice(i,1);renderServices();toast('خدمت حذف شد.');}}
    if(e.target.closest('#adminNotifications'))toast('اعلان جدیدی برای نمایش وجود ندارد.');
  });
  $('#adminDialogForm').addEventListener('submit', async e=>{
    e.preventDefault();const fd=new FormData(e.currentTarget),v=Object.fromEntries(fd.entries());
    if(dialogMode==='add-product'||dialogMode.startsWith('edit-product:')){
      const editing = dialogMode.startsWith('edit-product:') ? demoStore.products.find(x=>x.id===+dialogMode.split(':')[1]) : null;
      let imageData = editing?.imageData || "";
      try { imageData = await readImageData(fd.get('images')) || imageData; }
      catch(error) { toast(error.message); return; }
      const p={
        name:v.name,category:v.category,price:+v.price,stock:+v.stock,status:v.status,
        colors:v.colors,short:v.short,technical:v.technical,imageData,
        publicVisible:true,createdAt:editing?.createdAt || new Date().toISOString()
      };
      if(dialogMode==='add-product'){
        p.id=Math.max(0,...demoStore.products.map(x=>x.id))+1;
        p.publicProductId=100000+p.id;
        demoStore.products.unshift(p);
      } else {
        p.id=editing.id;
        p.publicProductId=editing.publicProductId || (100000+editing.id);
        Object.assign(editing,p);
      }
      persistAdminState();
      renderAll();
      toast('محصول ذخیره و در فروشگاه منتشر شد.');
    }
    else if(dialogMode==='add-category'){if(demoStore.categories.includes(v.categoryName.trim())){toast('این دسته‌بندی از قبل وجود دارد.');return;}demoStore.categories.push(v.categoryName.trim());persistAdminState();renderAll();toast('دسته‌بندی اضافه شد.');}
    else if(dialogMode.startsWith('edit-category:')){demoStore.categories[+dialogMode.split(':')[1]]=v.categoryName.trim();persistAdminState();renderAll();toast('دسته‌بندی ویرایش شد.');}
    else if(dialogMode==='add-service'){demoStore.services.push(v.serviceName.trim());persistAdminState();renderServices();toast('خدمت اضافه شد.');}
    else if(dialogMode.startsWith('edit-service:')){demoStore.services[+dialogMode.split(':')[1]]=v.serviceName.trim();persistAdminState();renderServices();toast('خدمت ویرایش شد.');}
    else if(dialogMode.startsWith('custom:')){const o=demoStore.custom.find(x=>x.id===dialogMode.split(':')[1]);o.price=+v.price;o.status=v.status;o.approved=v.approved;persistAdminState();try{const rows=JSON.parse(localStorage.getItem('layerlab-demo-custom-orders')||'[]');const item=rows.find(x=>x.id===o.id);if(item){item.quote=o.price;item.status=o.status;item.approval=o.approved;localStorage.setItem('layerlab-demo-custom-orders',JSON.stringify(rows));}}catch{}renderCustom();renderDashboard();toast('قیمت و وضعیت درخواست در نسخه آزمایشی ذخیره شد.');}
    else if(dialogMode.startsWith('order:')){const o=demoStore.orders.find(x=>x.id===dialogMode.split(':')[1]);o.status=v.orderStatus;persistAdminState();renderOrders();renderDashboard();toast('وضعیت سفارش تغییر کرد.');}
    closeDialog();
  });
  root.addEventListener('input',e=>{if(['productSearch','ordersSearch','customSearch','usersSearch','transactionsSearch'].includes(e.target.id)){({productSearch:renderProducts,ordersSearch:renderOrders,customSearch:renderCustom,usersSearch:renderUsers,transactionsSearch:renderTransactions})[e.target.id]();}});
  root.addEventListener('change',e=>{if(['productCategoryFilter','productStatusFilter'].includes(e.target.id))renderProducts();if(e.target.id==='ordersFilter')renderOrders();if(e.target.id==='customFilter')renderCustom();if(e.target.id==='usersFilter')renderUsers();if(e.target.id==='transactionsFilter')renderTransactions();});
  root.addEventListener('submit',e=>{
    if(e.target.id==='ticketReplyForm'){e.preventDefault();const val=$('#ticketReplyText').value.trim();if(!val)return;const t=demoStore.tickets.find(x=>x.id===activeTicket);t.messages.push(['admin',val,'همین حالا']);t.status='باز';persistAdminState();try{const rows=JSON.parse(localStorage.getItem('layerlab-demo-tickets')||'[]');const item=rows.find(x=>x.id===t.id);if(item){item.reply=val;item.status='پاسخ داده‌شده';localStorage.setItem('layerlab-demo-tickets',JSON.stringify(rows));}}catch{}renderTickets();toast('پاسخ آزمایشی در همین مرورگر ذخیره شد.');}
    if(e.target.id==='adminSettingsForm'){e.preventDefault();toast('تنظیمات نمایشی ذخیره شد.');}
  });
  $('#adminGlobalSearch').addEventListener('keydown',e=>{if(e.key==='Enter'){const q=e.target.value.trim();if(!q)return;const p=demoStore.products.find(x=>x.name.includes(q)||String(x.id)===q);const u=demoStore.users.find(x=>x.name.includes(q)||x.email.includes(q));const o=demoStore.orders.find(x=>x.id.includes(q)||x.user.includes(q));if(p){openPage('products');$('#productSearch').value=q;renderProducts();}else if(u){openPage('users');$('#usersSearch').value=q;renderUsers();}else if(o){openPage('orders');$('#ordersSearch').value=q;renderOrders();}else{toast('موردی با این عبارت در داده‌های نمونه پیدا نشد.');}}});
  $('#exportReport').addEventListener('click',()=>{const rows=[['کد سفارش','مشتری','تاریخ','مبلغ','وضعیت'],...demoStore.orders.map(o=>[o.id,o.user,o.date,o.total,o.status])];const csv='\uFEFF'+rows.map(r=>r.map(x=>`"${String(x).replace(/"/g,'""')}"`).join(',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download='layerlab-orders-demo.csv';a.click();URL.revokeObjectURL(a.href);toast('فایل گزارش نمونه آماده شد.');});
  const now=new Date();$('#adminToday').textContent=new Intl.DateTimeFormat('fa-IR',{weekday:'long',day:'numeric',month:'long'}).format(now);
  renderAll();
})();