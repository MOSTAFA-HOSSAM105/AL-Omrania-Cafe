"use strict";

const translations = {
  en: {
    skip: "Skip to content", mainNav: "Main navigation", navHome: "Home", navStory: "Our story", navMenu: "The menu", navContact: "Contact",
    authJoin: "Sign in <span>/</span> Join", openBag: "Open shopping bag", switchArabic: "Switch to Arabic",
    heroEyebrow: "A quieter kind of extraordinary", heroTitle: "Where Coffee<br>Meets <em>Elegance.</em>",
    heroCopy: "An invitation to slow down. Discover exceptional coffee, thoughtfully sourced and made for the moments that matter.",
    heroButton: "Explore our menu <span aria-hidden=\"true\">↗</span>", est: "EST. 2020", location: "CAIRO, EGYPT",
    scroll: "SCROLL TO DISCOVER", scrollStory: "Scroll to our story", photoNote: "Made with intention,<br>served with warmth.",
    introEyebrow: "More than a morning ritual", introTitle: "A little more<br><em>meaning</em> in every cup.",
    introCopy1: "At AL Omrania cafe, coffee is never just coffee. It is the care behind the harvest, the craft behind the pour, and the pause you give yourself to enjoy it.",
    introCopy2: "We work with remarkable growers and roast in small batches, bringing every origin to life with patience, precision, and a touch of Cairo soul.",
    introLink: "The AL Omrania cafe philosophy <span aria-hidden=\"true\">→</span>",
    menuEyebrow: "The art of a good cup", menuTitle: "Our <em>signature</em> menu",
    menuCopy: "Thoughtful ingredients. Beautifully balanced.<br>Made fresh, just for you.",
    filterAll: "All drinks", filterEspresso: "Espresso", filterMilk: "Milk coffee", filterIced: "Iced", filterSpecialty: "Specialty",
    manifestoEyebrow: "The AL Omrania cafe difference", manifestoTitle: "Good things take<br><em>their time.</em>",
    manifestoCopy: "From the first careful pick to the final, perfect pour — every detail has a purpose. Nothing rushed. Nothing ordinary.",
    manifestoButton: "Find your favourite <span aria-hidden=\"true\">↗</span>",
    contactEyebrow: "Come find your moment", contactTitle: "Your table<br>is <em>waiting.</em>",
    contactIntro: "Drop by for your daily ritual, or get in touch. We would love to hear from you.",
    visitUs: "VISIT US", sayHello: "SAY HELLO", hours: "HOURS", address: "12 Road 9, Maadi<br>Cairo, Egypt",
    hoursValue: "Daily, 8:00 am — 11:00 pm", contactFormEyebrow: "A note to AL Omrania cafe", contactFormTitle: "We’re listening.",
    nameLabel: "Your name", namePlaceholder: "How should we address you?", emailLabel: "Email address",
    messageLabel: "Your message", messagePlaceholder: "Tell us what’s on your mind...", sendNote: "Send your note <span aria-hidden=\"true\">↗</span>",
    footerCopy: "For the love of the<br>slow, beautiful things.", footerVisit: "Visit us", footerNav: "Footer navigation",
    backTop: "BACK TO TOP <span aria-hidden=\"true\">↑</span>",
    yourOrder: "YOUR ORDER", cartTitle: "The coffee <em>you love.</em>", closeBag: "Close shopping bag",
    cartEmpty: "Your bag is taking a little breather.", cartExplore: "Explore the menu <span aria-hidden=\"true\">→</span>",
    subtotal: "Subtotal", delivery: "Delivery", deliveryDemo: "Not included in demo", total: "Total",
    demoNote: "Demo checkout — delivery is not included and no payment will be collected.",
    checkout: "Continue to checkout <span aria-hidden=\"true\">↗</span>", continueExploring: "Continue exploring",
    authEyebrow: "A moment for yourself", authTitle: "Welcome to <em>AL Omrania cafe.</em>",
    authDisclaimer: "A front-end demo only. No account is created and no personal data is stored.",
    accountOptions: "Account options", signIn: "Sign in", createAccount: "Create account", passwordLabel: "Password",
    passwordPlaceholder: "At least 8 characters", confirmLabel: "Confirm password", confirmPlaceholder: "Enter your password again",
    show: "Show", signInSubmit: "Sign in <span aria-hidden=\"true\">↗</span>", authPrivacy: "Your details stay in this demo and are never sent to a server.",
    closeAccount: "Close account dialog", selections: "selections", addToBag: "Add to bag", remove: "Remove",
    menuFilter: "Filter coffee by category", freshlyPrepared: "freshly prepared coffee", itemsInBag: "items in bag",
    quantityFor: "Quantity for", decrease: "Decrease", increase: "Increase", removeItem: "Remove",
    switchEnglish: "Switch to English"
  },
  ar: {
    skip: "انتقل إلى المحتوى", mainNav: "التنقل الرئيسي", navHome: "الرئيسية", navStory: "قصتنا", navMenu: "القائمة", navContact: "تواصل معنا",
    authJoin: "تسجيل الدخول <span>/</span> انضم", openBag: "فتح سلة التسوق", switchArabic: "التبديل إلى العربية",
    heroEyebrow: "استثنائية بهدوء", heroTitle: "حيث يلتقي القهوة<br>برقي <em>الأناقة.</em>",
    heroCopy: "دعوة للاسترخاء. اكتشف قهوة مميزة ومختارة بعناية، صُنعت للحظات التي تهمك.",
    heroButton: "استكشف قائمتنا <span aria-hidden=\"true\">↗</span>", est: "تأسست 2020", location: "القاهرة، مصر",
    scroll: "مرر للاكتشاف", scrollStory: "انتقل إلى قصتنا", photoNote: "بإتقان،<br>ونقدمها بحفاوة.",
    introEyebrow: "أكثر من طقس صباحي", introTitle: "معنى أكثر<br><em>قليلًا</em> في كل فنجان.",
    introCopy1: "في AL Omrania cafe، القهوة ليست مجرد قهوة. إنها العناية بالمحصول، وإتقان التحضير، واللحظة الهادئة التي تمنحها لنفسك.",
    introCopy2: "نتعامل مع مزارعين متميزين ونحمص بكميات صغيرة، ونبرز نكهة كل أصل بصبر ودقة ولمسة من روح القاهرة.",
    introLink: "فلسفة AL Omrania cafe <span aria-hidden=\"true\">→</span>",
    menuEyebrow: "فن كأس القهوة الجيدة", menuTitle: "قائمتنا <em>المميزة</em>",
    menuCopy: "مكونات مختارة بعناية وتوازن رائع.<br>طازجة وصُنعت خصيصًا لك.",
    filterAll: "كل المشروبات", filterEspresso: "إسبريسو", filterMilk: "قهوة بالحليب", filterIced: "مشروبات باردة", filterSpecialty: "قهوة مختصة",
    manifestoEyebrow: "ما يميز AL Omrania cafe", manifestoTitle: "الأشياء الجيدة تحتاج<br><em>وقتها.</em>",
    manifestoCopy: "من الانتقاء الدقيق الأول إلى التحضير المثالي — لكل تفصيل غرض. بلا عجلة، وبلا عادي.",
    manifestoButton: "اعثر على مشروبك المفضل <span aria-hidden=\"true\">↗</span>",
    contactEyebrow: "تفضل بزيارتنا للعيش لحظتك", contactTitle: "طاولتك<br><em>تنتظرك.</em>",
    contactIntro: "توقف من أجل طقسك اليومي، أو تواصل معنا. يسعدنا سماع رأيك.",
    visitUs: "زرنا", sayHello: "تواصل معنا", hours: "المواعيد", address: "١٢ طريق ٩، المعادي<br>القاهرة، مصر",
    hoursValue: "يوميًا، ٨:٠٠ صباحًا — ١١:٠٠ مساءً", contactFormEyebrow: "رسالة إلى AL Omrania cafe", contactFormTitle: "نحن نسمعك.",
    nameLabel: "اسمك", namePlaceholder: "كيف نُخاطبك؟", emailLabel: "البريد الإلكتروني",
    messageLabel: "رسالتك", messagePlaceholder: "اخبرنا بما يدور في ذهنك...", sendNote: "أرسل رسالتك <span aria-hidden=\"true\">↗</span>",
    footerCopy: "من أجل حب الأشياء<br>البطيئة والجميلة.", footerVisit: "زرنا", footerNav: "تنقل التذييل",
    backTop: "العودة للأعلى <span aria-hidden=\"true\">↑</span>",
    yourOrder: "طلبك", cartTitle: "القهوة التي <em>تحبها.</em>", closeBag: "إغلاق سلة التسوق",
    cartEmpty: "سلتك تستريح قليلًا.", cartExplore: "استكشف القائمة <span aria-hidden=\"true\">→</span>",
    subtotal: "المجموع الفرعي", delivery: "التوصيل", deliveryDemo: "غير مشمول في العرض التجريبي", total: "الإجمالي",
    demoNote: "عرض تجريبي للدفع — التوصيل غير مشمول ولن يتم تحصيل أي مبلغ.",
    checkout: "المتابعة للدفع <span aria-hidden=\"true\">↗</span>", continueExploring: "متابعة الاستكشاف",
    authEyebrow: "لحظة لنفسك", authTitle: "مرحبًا بك في <em>AL Omrania cafe.</em>",
    authDisclaimer: "عرض تجريبي للواجهة فقط. لن يتم إنشاء حساب أو تخزين أي بيانات شخصية.",
    accountOptions: "خيارات الحساب", signIn: "تسجيل الدخول", createAccount: "إنشاء حساب", passwordLabel: "كلمة المرور",
    passwordPlaceholder: "ثمانية أحرف على الأقل", confirmLabel: "تأكيد كلمة المرور", confirmPlaceholder: "أعد إدخال كلمة المرور",
    show: "إظهار", signInSubmit: "تسجيل الدخول <span aria-hidden=\"true\">↗</span>", authPrivacy: "تبقى بياناتك في هذا العرض ولا يتم إرسالها إلى أي خادم.",
    closeAccount: "إغلاق نافذة الحساب", selections: "اختيارات", addToBag: "أضف للسلة", remove: "إزالة",
    menuFilter: "تصفية القهوة حسب التصنيف", freshlyPrepared: "قهوة محضرة حديثًا", itemsInBag: "عناصر في السلة",
    quantityFor: "الكمية لـ", decrease: "تقليل", increase: "زيادة", removeItem: "إزالة",
    switchEnglish: "Switch to English"
  }
};

let currentLanguage = "en";
function translate(key) { return translations[currentLanguage][key] || translations.en[key] || key; }
function applyTranslations() {
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((element) => { element.textContent = translate(element.dataset.i18n); });
  document.querySelectorAll("[data-i18n-html]").forEach((element) => { element.innerHTML = translate(element.dataset.i18nHtml); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => { element.placeholder = translate(element.dataset.i18nPlaceholder); });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => { element.setAttribute("aria-label", translate(element.dataset.i18nAria)); });
  document.title = "AL Omrania cafe — Where Coffee Meets Elegance";
  renderProducts();
  renderCart();
}

const products = [
  { id: "alomrania-espresso", name: "AL Omrania cafe Espresso", nameAr: "إسبريسو AL Omrania cafe", category: "Espresso", group: "Espresso", groupAr: "إسبريسو", price: 295, description: "Dark chocolate, toasted almond, velvet finish.", descriptionAr: "شوكولاتة داكنة، لوز محمص، قوام مخملي.", image: "photo-1510707577719-ae7c14805e3a" },
  { id: "double-shot", name: "Double Shot", nameAr: "جرعة مزدوجة", category: "Espresso", group: "Espresso", groupAr: "إسبريسو", price: 320, description: "A beautifully bold, full-bodied double.", descriptionAr: "جرعة مزدوجة قوية وغنية القوام.", image: "photo-1514432324607-a09d9b4aefdd" },
  { id: "cortado", name: "Cortado", nameAr: "كورتادو", category: "Espresso", group: "Espresso", groupAr: "إسبريسو", price: 330, description: "Equal parts espresso and silky warm milk.", descriptionAr: "إسبريسو وحليب دافئ ناعم بنسب متساوية.", image: "photo-1509042239860-f550ce710b93" },
  { id: "classic-cappuccino", name: "Classic Cappuccino", nameAr: "كابتشينو كلاسيك", category: "Milk coffee", group: "Cappuccino", groupAr: "كابتشينو", price: 345, description: "Rich espresso beneath a soft cloud of foam.", descriptionAr: "إسبريسو غني تحت سحابة من رغوة الحليب.", image: "photo-1572442388796-11668a67e53d" },
  { id: "flat-white", name: "Velvet Flat White", nameAr: "فلات وايت مخملي", category: "Milk coffee", group: "Latte", groupAr: "لاتيه", price: 355, description: "A smooth, balanced pour with fine microfoam.", descriptionAr: "تحضير ناعم ومتوازن مع رغوة دقيقة.", image: "photo-1461023058943-07fcbe16d735" },
  { id: "vanilla-latte", name: "Vanilla Bean Latte", nameAr: "لاتيه الفانيليا", category: "Milk coffee", group: "Latte", groupAr: "لاتيه", price: 370, description: "House espresso, steamed milk, real vanilla.", descriptionAr: "إسبريسو مميز وحليب مبخر وفانيليا طبيعية.", image: "photo-1570968915860-54d5c301fa9f" },
  { id: "dark-mocha", name: "Dark Mocha", nameAr: "موكا داكنة", category: "Milk coffee", group: "Mocha", groupAr: "موكا", price: 380, description: "Deep cocoa folded into our signature espresso.", descriptionAr: "كاكاو غني ممزوج بإسبريسو المقهى المميز.", image: "photo-1578314675249-a6910f80cc4e" },
  { id: "iced-spanish", name: "Iced Spanish Latte", category: "Iced", nameAr: "لاتيه إسباني بارد", group: "Iced Coffee", groupAr: "قهوة باردة", price: 385, description: "Chilled espresso, creamy milk, a hint of sweetness.", descriptionAr: "إسبريسو بارد وحليب كريمي ولمسة حلاوة.", image: "photo-1517701604599-bb29b565090c" },
  { id: "saffron-coldbrew", name: "Saffron Cold Brew", nameAr: "كولد برو بالزعفران", category: "Specialty", group: "Specialty Coffee", groupAr: "قهوة مختصة", price: 410, description: "Slow-steeped coffee with a delicate saffron note.", descriptionAr: "قهوة منقوعة ببطء بنكهة زعفران رقيقة.", image: "photo-1461023058943-07fcbe16d735" }
];

const storageKey = "al-omrania-cafe-cart-v1";
const productGrid = document.querySelector("#product-grid");
const cartDrawer = document.querySelector("#cart-drawer");
const cartItems = document.querySelector("#cart-items");
const cartEmpty = document.querySelector("#cart-empty");
const cartSummary = document.querySelector("#cart-summary");
const overlay = document.querySelector("#ui-overlay");
const toast = document.querySelector("#toast");
const money = new Intl.NumberFormat("en-EG", { maximumFractionDigits: 0 });
let cart = loadCart();
let activeFilter = "All";
let toastTimer;
let lastFocusedElement;
let authCloseTimer;

function formatPrice(value) {
  return currentLanguage === "ar"
    ? `ج.م ${value.toLocaleString("ar-EG")}`
    : `EGP ${money.format(value)}`;
}

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter((item) => {
      return products.some((product) => product.id === item.id) &&
        Number.isInteger(item.quantity) && item.quantity > 0;
    }).map((item) => ({ id: item.id, quantity: Math.min(item.quantity, 99) }));
  } catch (error) {
    console.warn("The saved AL Omrania cafe cart could not be read.", error);
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(cart));
  } catch (error) {
    console.warn("The AL Omrania cafe cart could not be saved in this browser.", error);
    showToast(currentLanguage === "ar"
      ? "تعذر على المتصفح حفظ السلة. ستبقى حتى إغلاق الصفحة."
      : "Your browser could not save this cart. It will remain until you close the page.");
  }
}

function renderProducts() {
  const visible = products.filter((product) => activeFilter === "All" || product.category === activeFilter);
  document.querySelector("#menu-count").textContent = `${String(visible.length).padStart(2, "0")} ${translate("selections")}`;
  productGrid.innerHTML = visible.map((product, index) => `
    <article class="product-card" style="animation-delay:${index * 45}ms">
      <div class="product-image-wrap">
        <img src="https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=800&q=80" alt="${currentLanguage === "ar" ? product.nameAr : product.name}, ${translate("freshlyPrepared")}" loading="lazy">
        <span class="product-category">${currentLanguage === "ar" ? product.groupAr : product.group}</span>
      </div>
      <div class="product-info">
        <div class="product-topline"><h3>${currentLanguage === "ar" ? product.nameAr : product.name}</h3><span class="product-price">${formatPrice(product.price)}</span></div>
        <p class="product-description">${currentLanguage === "ar" ? product.descriptionAr : product.description}</p>
        <button class="add-button" type="button" data-add="${product.id}" aria-label="${translate("addToBag")} ${currentLanguage === "ar" ? product.nameAr : product.name}">${translate("addToBag")} <span aria-hidden="true">+</span></button>
      </div>
    </article>
  `).join("");
}

function renderCart() {
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  document.querySelector(".cart-count").textContent = itemCount;
  document.querySelector(".cart-count").setAttribute("aria-label", `${itemCount} ${translate("itemsInBag")}`);
  const hasItems = cart.length > 0;
  cartEmpty.classList.toggle("visible", !hasItems);
  cartSummary.classList.toggle("empty", !hasItems);
  cartItems.innerHTML = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    if (!product) return "";
    return `
      <div class="cart-row">
        <img src="https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=180&q=70" alt="" loading="lazy">
        <div>
          <span class="cart-product-name">${currentLanguage === "ar" ? product.nameAr : product.name}</span>
          <span class="cart-product-price">${formatPrice(product.price * item.quantity)}</span>
          <div class="quantity-control" aria-label="${translate("quantityFor")} ${currentLanguage === "ar" ? product.nameAr : product.name}">
            <button type="button" data-quantity="${product.id}" data-change="-1" aria-label="${translate("decrease")} ${currentLanguage === "ar" ? product.nameAr : product.name}">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-quantity="${product.id}" data-change="1" aria-label="${translate("increase")} ${currentLanguage === "ar" ? product.nameAr : product.name}"${item.quantity >= 99 ? " disabled" : ""}>+</button>
          </div>
        </div>
        <button class="remove-item" type="button" data-remove="${product.id}" aria-label="${translate("removeItem")} ${currentLanguage === "ar" ? product.nameAr : product.name}">${translate("remove")}</button>
      </div>
    `;
  }).join("");
  const total = cart.reduce((sum, item) => {
    const product = products.find((entry) => entry.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
  document.querySelector("#cart-subtotal").textContent = formatPrice(total);
  document.querySelector("#cart-total").textContent = formatPrice(total);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2800);
}

function addToCart(id) {
  const item = cart.find((entry) => entry.id === id);
  if (item && item.quantity >= 99) {
    showToast(currentLanguage === "ar" ? "يمكنك إضافة 99 فقط من كل مشروب." : "You can add up to 99 of each drink.");
    return;
  }
  if (item) item.quantity += 1;
  else cart.push({ id, quantity: 1 });
  saveCart();
  renderCart();
  const product = products.find((entry) => entry.id === id);
  showToast(currentLanguage === "ar"
    ? `تمت إضافة ${product.nameAr} إلى سلتك.`
    : `${product.name} added to your bag.`);
}

function setCartQuantity(id, amount) {
  const item = cart.find((entry) => entry.id === id);
  if (!item) return;
  if (amount < 0 && item.quantity <= 1) cart = cart.filter((entry) => entry.id !== id);
  else item.quantity = Math.min(99, item.quantity + amount);
  saveCart();
  renderCart();
}

function setOverlay(open) {
  overlay.hidden = !open;
  document.body.classList.toggle("locked", open);
  if (open) requestAnimationFrame(() => overlay.classList.add("visible"));
  else overlay.classList.remove("visible");
}

function openCart() {
  lastFocusedElement = document.activeElement;
  renderCart();
  setOverlay(true);
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartDrawer.querySelector(".close-button").focus();
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  setOverlay(false);
  if (lastFocusedElement) lastFocusedElement.focus();
}

function openAuth() {
  window.clearTimeout(authCloseTimer);
  lastFocusedElement = document.activeElement;
  const modal = document.querySelector("#auth-modal");
  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("locked");
  requestAnimationFrame(() => modal.classList.add("visible"));
  document.querySelector("#auth-email").focus();
}

function closeAuth() {
  const modal = document.querySelector("#auth-modal");
  if (modal.hidden) return;
  window.clearTimeout(authCloseTimer);
  modal.classList.remove("visible");
  authCloseTimer = window.setTimeout(() => {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("locked");
    if (lastFocusedElement) lastFocusedElement.focus();
  }, 250);
}

document.querySelector(".filter-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeFilter = button.dataset.category;
  document.querySelectorAll(".filter-button").forEach((filter) => {
    const selected = filter === button;
    filter.classList.toggle("active", selected);
    filter.setAttribute("aria-pressed", String(selected));
  });
  renderProducts();
});

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(button.dataset.add);
});

cartItems.addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");
  if (quantityButton) setCartQuantity(quantityButton.dataset.quantity, Number(quantityButton.dataset.change));
  if (removeButton) {
    cart = cart.filter((item) => item.id !== removeButton.dataset.remove);
    saveCart();
    renderCart();
  }
});

document.querySelector(".cart-trigger").addEventListener("click", openCart);
cartDrawer.querySelector(".close-button").addEventListener("click", closeCart);
cartDrawer.querySelector(".continue-shopping").addEventListener("click", closeCart);
document.querySelector(".cart-continue").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
cartDrawer.querySelector(".checkout-button").addEventListener("click", () => {
  showToast(currentLanguage === "ar"
    ? "الدفع تجريبي فقط — لم يتم تحصيل أي مبلغ."
    : "Demo checkout only — no payment has been taken.");
});

document.querySelectorAll(".auth-open").forEach((button) => button.addEventListener("click", openAuth));
document.querySelector(".auth-close").addEventListener("click", closeAuth);
document.querySelectorAll(".auth-tab").forEach((tab) => tab.addEventListener("click", () => {
  const signup = tab.dataset.mode === "signup";
  document.querySelectorAll(".auth-tab").forEach((entry) => {
    const selected = entry === tab;
    entry.classList.toggle("active", selected);
    entry.setAttribute("aria-selected", String(selected));
  });
  document.querySelector(".confirm-field").hidden = !signup;
  document.querySelector("#auth-confirm").required = signup;
  document.querySelector("#auth-password").autocomplete = signup ? "new-password" : "current-password";
  document.querySelector(".auth-submit").innerHTML = signup
    ? (currentLanguage === "ar" ? "إنشاء حساب <span aria-hidden=\"true\">↗</span>" : "Create account <span aria-hidden=\"true\">↗</span>")
    : (currentLanguage === "ar" ? "تسجيل الدخول <span aria-hidden=\"true\">↗</span>" : "Sign in <span aria-hidden=\"true\">↗</span>");
  document.querySelector("#auth-title").innerHTML = signup
    ? (currentLanguage === "ar" ? "اجعل نفسك <em>في بيتك.</em>" : "Make yourself <em>at home.</em>")
    : (currentLanguage === "ar" ? "مرحبًا بك في <em>AL Omrania cafe.</em>" : "Welcome to <em>AL Omrania cafe.</em>");
  document.querySelector("#auth-feedback").textContent = "";
  document.querySelector("#auth-feedback").classList.remove("error");
}));

document.querySelector(".auth-tabs").addEventListener("keydown", (event) => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  const tabs = Array.from(document.querySelectorAll(".auth-tab"));
  const currentIndex = tabs.indexOf(event.target);
  if (currentIndex === -1) return;
  const direction = event.key === "ArrowRight" ? 1 : -1;
  const nextIndex = (currentIndex + direction + tabs.length) % tabs.length;
  event.preventDefault();
  tabs[nextIndex].focus();
  tabs[nextIndex].click();
});

document.querySelectorAll(".password-toggle").forEach((button) => button.addEventListener("click", () => {
  const input = button.parentElement.querySelector("input");
  const visible = input.type === "password";
  input.type = visible ? "text" : "password";
  button.textContent = visible
    ? (currentLanguage === "ar" ? "إخفاء" : "Hide")
    : (currentLanguage === "ar" ? "إظهار" : "Show");
  button.setAttribute("aria-pressed", String(visible));
  button.setAttribute("aria-label", `${visible ? "Hide" : "Show"} ${input.id === "auth-confirm" ? "confirmation password" : "password"}`);
}));

document.querySelector("#auth-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const feedback = document.querySelector("#auth-feedback");
  feedback.classList.remove("error");
  if (!form.reportValidity()) return;
  const email = document.querySelector("#auth-email").value.trim();
  const password = document.querySelector("#auth-password").value;
  const signup = document.querySelector(".auth-tab.active").dataset.mode === "signup";
  if (password.length < 8) {
    feedback.textContent = currentLanguage === "ar"
      ? "يرجى استخدام كلمة مرور من ٨ أحرف على الأقل."
      : "Please use a password with at least 8 characters.";
    feedback.classList.add("error");
    return;
  }
  if (signup && password !== document.querySelector("#auth-confirm").value) {
    feedback.textContent = currentLanguage === "ar"
      ? "كلمتا المرور غير متطابقتين. يرجى المحاولة مرة أخرى."
      : "Those passwords do not match. Please try again.";
    feedback.classList.add("error");
    return;
  }
  feedback.textContent = signup
    ? (currentLanguage === "ar"
      ? `شكرًا، ${email}. إنشاء الحساب تجريبي ولم يتم حفظ أي حساب.`
      : `Thanks, ${email}. Account creation is a demo and no account was saved.`)
    : (currentLanguage === "ar"
      ? `مرحبًا بعودتك، ${email}. تسجيل الدخول تجريبي ولم يتم التحقق من حساب.`
      : `Welcome back, ${email}. Sign-in is a demo and no account was checked.`);
  form.reset();
  document.querySelectorAll(".password-toggle").forEach((button) => {
    button.textContent = currentLanguage === "ar" ? "إظهار" : "Show";
    button.setAttribute("aria-pressed", "false");
    button.parentElement.querySelector("input").type = "password";
  });
});

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const feedback = document.querySelector("#contact-feedback");
  feedback.classList.remove("error");
  if (!form.reportValidity()) return;
  const name = form.elements.name.value.trim();
  const message = form.elements.message.value.trim();
  if (!name || !message) {
    feedback.textContent = currentLanguage === "ar"
      ? "يرجى إدخال اسمك ورسالتيك قبل الإرسال."
      : "Please enter your name and a message before sending.";
    feedback.classList.add("error");
    (name ? form.elements.message : form.elements.name).focus();
    return;
  }
  if (!form.elements.email.validity.valid) {
    feedback.textContent = currentLanguage === "ar"
      ? "يرجى إدخال بريد إلكتروني صحيح."
      : "Please enter a valid email address.";
    feedback.classList.add("error");
    return;
  }
  feedback.textContent = currentLanguage === "ar"
    ? "شكرًا على رسالتك. هذا النموذج تجريبي ولا يرسل الرسائل."
    : "Thank you for your note. This demo form does not send messages.";
  form.reset();
});

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");
const mobileNavQuery = window.matchMedia("(max-width: 680px)");

function setMobileNavigation(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open
    ? (currentLanguage === "ar" ? "إغلاق قائمة التنقل" : "Close navigation menu")
    : (currentLanguage === "ar" ? "فتح قائمة التنقل" : "Open navigation menu"));
  primaryNav.classList.toggle("open", open);
  const shouldHideNav = mobileNavQuery.matches && !open;
  primaryNav.toggleAttribute("inert", shouldHideNav);
  primaryNav.setAttribute("aria-hidden", String(shouldHideNav));
}

menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  setMobileNavigation(open);
});
primaryNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMobileNavigation(false)));

function syncNavigationForViewport() {
  if (!mobileNavQuery.matches) {
    setMobileNavigation(false);
    return;
  }
  setMobileNavigation(menuToggle.getAttribute("aria-expanded") === "true");
}

if (typeof mobileNavQuery.addEventListener === "function") mobileNavQuery.addEventListener("change", syncNavigationForViewport);
else mobileNavQuery.addListener(syncNavigationForViewport);
syncNavigationForViewport();

function trapFocus(event, container) {
  const focusable = Array.from(container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
    .filter((element) => !element.hidden && element.getAttribute("aria-hidden") !== "true" && element.getClientRects().length > 0);
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && (document.activeElement === first || !container.contains(document.activeElement))) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && (document.activeElement === last || !container.contains(document.activeElement))) {
    event.preventDefault();
    first.focus();
  }
}

document.querySelector("#auth-modal").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) closeAuth();
});
document.addEventListener("keydown", (event) => {
  const modal = document.querySelector("#auth-modal");
  if (event.key === "Escape") {
    if (!modal.hidden) closeAuth();
    else if (cartDrawer.classList.contains("open")) closeCart();
    else if (menuToggle.getAttribute("aria-expanded") === "true") {
      setMobileNavigation(false);
      menuToggle.focus();
    }
    return;
  }
  if (event.key !== "Tab") return;
  if (!modal.hidden) trapFocus(event, modal);
  else if (cartDrawer.classList.contains("open")) trapFocus(event, cartDrawer);
});

const siteHeader = document.querySelector(".site-header");
let headerFrame = 0;
window.addEventListener("scroll", () => {
  if (headerFrame) return;
  headerFrame = window.requestAnimationFrame(() => {
    siteHeader.classList.toggle("scrolled", window.scrollY > 24);
    headerFrame = 0;
  });
}, { passive: true });
siteHeader.classList.toggle("scrolled", window.scrollY > 24);

document.addEventListener("error", (event) => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement)) return;
  image.classList.add("image-unavailable");
  const container = image.parentElement;
  if (container && (container.classList.contains("product-image-wrap") || container.classList.contains("intro-photo"))) {
    container.classList.add("image-fallback");
    container.dataset.fallback = image.alt || "Coffee image unavailable";
  }
}, true);

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
}

applyTranslations();
