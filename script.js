/**
 * Vaibhav Mangal Karyalaya — Interactive Experience
 * Handles Marathi / English i18n toggle, mobile navigation drawer,
 * active scroll spy, subtle cinematic reveals, gallery lightbox (with keyboard & swipe),
 * and booking enquiry modal interactions.
 */

const translations = {
  mr: {
    pageTitle: "वैभव मंगल कार्यालय — विवाह हॉल आणि केटरिंग | चाळीसगाव",
    metaDesc:
      "चाळीसगाव, भडगाव रोड येथील वैभव मंगल कार्यालय — २००० पाहुण्यांच्या क्षमतेचा भव्य विवाह हॉल आणि अस्सल महाराष्ट्रीयन केटरिंग सेवा.",
    brandName: "वैभव मंगल कार्यालय",
    brandSub: "चाळीसगाव, महाराष्ट्र",
    navHome: "मुख्यपृष्ठ",
    navAbout: "आमच्याबद्दल",
    navHall: "विवाह हॉल",
    navCatering: "केटरिंग",
    navGallery: "गॅलरी",
    navContact: "संपर्क",
    heroLocation: "चाळीसगाव, भडगाव रोड, महाराष्ट्र",
    heroTagline: "\"आपल्या शुभक्षणांचा सुंदर सोहळा...\"",
    heroSupport: "शाही विवाहसोहळा आणि दर्जेदार केटरिंग सेवेचे खास ठिकाण.",
    heroCta: "बुकिंगसाठी संपर्क करा",
    heroDiscountPill: "सवलतीचे दर व दर्जेदार सेवा",
    frontDiscountTitle: "सवलतीच्या दरात केटरिंग व हॉल सेवा",
    frontDiscountSub: "सर्व शुभकार्यांसाठी दर्जेदार जेवण व हॉल सुविधा सवलतीच्या पॅकेजमध्ये.",
    frontQualityTitle: "दरांप्रमाणेच सर्व सेवांचा दर्जाही उच्च",
    frontQualitySub: "दर जास्त वाटल्यास लक्षात घ्या — जेवण, स्वच्छता व सजावटीचा दर्जाही तितकाच श्रेष्ठ असतो.",
    aboutEyebrow: "आमच्याबद्दल",
    aboutHeading: "आनंदाच्या क्षणांसाठी खास ठिकाण",
    aboutLine1:
      "भडगाव रोड, चाळीसगाव येथील वैभव मंगल कार्यालय आपल्या प्रत्येक शुभकार्याला भव्य आणि सुसज्ज स्वरूप देते.",
    aboutLine2:
      "प्रशस्त बैठक व्यवस्था, उत्तम स्वच्छता आणि दर्जेदार केटरिंग सेवेतून आपला सोहळा निर्विघ्नपणे पार पडतो.",
    hallEyebrow: "विवाह हॉल",
    hallHeading: "तुमच्या स्वप्नातील विवाहसोहळा",
    hallCapacityValue: "२००० क्षमता",
    hallCapacityLabel: "प्रशस्त सभागृह",
    hallDesc: "भव्य व्यासपीठ, आकर्षक सजावट व २००० पाहुण्यांसाठी सुसज्ज बैठक व्यवस्था.",
    hallLocationBadge: "चाळीसगाव, भडगाव रोड",
    discountTagTitle: "सवलतीचे दर",
    discountTagCta: "संपर्क करा",
    cateringEyebrow: "केटरिंग",
    cateringHeading: "चवीतून जपलेली परंपरा",
    cateringIntro: "सवलतीच्या दरात उत्तम दर्जाचे, रुचकर व स्वच्छ केटरिंग पॅकेज उपलब्ध.",
    cat1: "पारंपरिक महाराष्ट्रीयन जेवण",
    cat2: "शाकाहारी मेजवानी",
    cat3: "लग्न आणि समारंभ केटरिंग",
    cateringCta: "मेन्यू आणि चौकशी",
    galleryEyebrow: "गॅलरी",
    galleryHeading: "आठवणींचे सुंदर क्षण",
    galTabAll: "सर्व",
    galTabDecorative: "सजावट",
    galTabSimple: "साधी मांडणी",
    galSwipeHint: "स्वाइप करा →",
    galDecorativeTitle: "आकर्षक सजावट व भव्य व्यासपीठ",
    galDecorativeSub: "शाही मंडप, फुलांची आरास व प्रकाशयोजना",
    galSimpleTitle: "प्रशस्त सभागृह व साधी मांडणी",
    galSimpleSub: "स्वच्छ, हवेशीर हॉल व कौटुंबिक कार्यक्रमांसाठी सुटसुटीत व्यवस्था",
    contactEyebrow: "संपर्क आणि बुकिंग",
    contactHeading: "आपला खास दिवस आजच ठरवा",
    contactSub: "थेट कॉल / व्हॉट्सअ‍ॅप करा किंवा बुकिंग फॉर्म भरा.",
    addressFull: "भडगाव रोड, चाळीसगाव, जि. जळगाव, महाराष्ट्र",
    proprietorName: "भास्कर (भाऊसाहेब) चौधरी — 9422781260 / 9096177737",
    visitCardLabel: "अधिकृत व्हिजिटिंग कार्ड",
    visitCardTapHint: "झूम करा",
    ratesHeading: "सवलतीच्या दरात केटरिंग व सर्व सुविधा",
    ratesContactTag: "संपर्क करा",
    ratesQualityDesc:
      "सवलतीच्या दरात केटरिंग (दर्जेदार जेवण) व सर्व हॉल सुविधा उपलब्ध — दर जास्त वाटल्यास लक्षात घ्या, जेवणाचा व सेवांचा दर्जाही तितकाच उच्च असतो.",
    whatsappBtn: "व्हॉट्सअ‍ॅप करा",
    callBtn: "कॉल करा",
    fabWhatsapp: "व्हॉट्सअ‍ॅप",
    fabCall: "कॉल करा",
    labelName: "नाव",
    labelPhone: "मोबाईल नंबर",
    labelDate: "कार्यक्रमाची तारीख",
    labelType: "कार्यक्रमाचा प्रकार",
    optWedding: "लग्न समारंभ",
    optEngagement: "साखरपुडा",
    optReception: "रिसेप्शन",
    optCatering: "केटरिंग चौकशी",
    submitBtn: "चौकशी पाठवा",
    modalTitle: "चौकशी नोंदवली गेली",
    modalDesc: "धन्यवाद! आपली माहिती आमच्यापर्यंत पोहोचली आहे. आम्ही लवकरच आपल्याशी संपर्क साधू.",
    modalWhatsappCta: "व्हॉट्सअ‍ॅपवरही पाठवा",
    modalClose: "ठीक आहे",
    footerContact: "संपर्क करा",
    footerWhatsapp: "व्हॉट्सअ‍ॅप",
    footerInstagram: "इन्स्टाग्राम",
    footerRights: "© २०२६ वैभव मंगल कार्यालय, चाळीसगाव. सर्व हक्क राखीव.",
    phName: "आपले पूर्ण नाव",
    phPhone: "+91 98XXX XXXXX",
    ariaMenuOpen: "नेव्हिगेशन मेनू उघडा",
    ariaMenuClose: "नेव्हिगेशन मेनू बंद करा",
    ariaLightboxClose: "फोटो बंद करा",
    ariaLightboxPrev: "मागील फोटो",
    ariaLightboxNext: "पुढील फोटो",
    errRequired: "कृपया आपले नाव, मोबाईल नंबर आणि कार्यक्रमाची तारीख भरा.",
    errPhone: "कृपया वैध १० अंकी मोबाईल नंबर प्रविष्ट करा.",
    errDate: "कृपया आजची किंवा पुढील वैध तारीख निवडा.",
    imgLogoAlt: "श्री गणेश शुभ चिन्ह — वैभव मंगल कार्यालय",
    imgHeroAlt: "वैभव मंगल कार्यालय मुख्य विवाह मंडप आणि भव्य सजावट",
    imgAboutAlt: "वैभव मंगल कार्यालय श्री गणेश मूर्ती व मयूर स्तंभ मंगल सजावट",
    imgHallAlt: "वैभव मंगल कार्यालय २००० पाहुण्यांच्या क्षमतेचा भव्य विवाह हॉल आणि आसनव्यवस्था",
    imgCat1Alt: "वैभव मंगल कार्यालय समारंभ व केटरिंग पॅकेज व्यवस्था",
    imgCat2Alt: "वैभव मंगल कार्यालय प्रशस्त सभागृह व सुसज्ज बैठक व्यवस्था",
    imgDeco1Alt: "सजवलेले विवाह सभागृह आणि भव्य आसनव्यवस्था",
    imgDeco2Alt: "सुसज्ज आसनव्यवस्था व रेड कार्पेट मांडणी",
    imgDeco3Alt: "आकर्षक मंडप पडदे आणि रंगीत विद्युत रोषणाई",
    imgSimp1Alt: "सुबक छत पडदे आणि नीटनेटकी खुर्ची मांडणी",
    imgSimp2Alt: "प्रशस्त व हवेशीर दुमजली गॅलरी असलेले मुख्य सभागृह",
    imgSimp3Alt: "कौटुंबिक समारंभांसाठी प्रशस्त आसनव्यवस्था व व्यासपीठ",
    imgSimp4Alt: "पारंपरिक फुलांची माळ आणि सुटसुटीत व्यासपीठ",
    imgVisitCardAlt: "वैभव मंगल कार्यालय अधिकृत व्हिजिटिंग कार्ड — भास्कर (भाऊसाहेब) चौधरी 9422781260 / 9096177737"
  },
  en: {
    pageTitle: "Vaibhav Mangal Karyalaya — Wedding Hall & Catering | Chalisgaon",
    metaDesc:
      "Vaibhav Mangal Karyalaya on Bhadgaon Road, Chalisgaon — Grand 2,000-guest wedding hall and authentic Maharashtrian catering.",
    brandName: "Vaibhav Mangal Karyalaya",
    brandSub: "Chalisgaon, Maharashtra",
    navHome: "Home",
    navAbout: "About",
    navHall: "Wedding Hall",
    navCatering: "Catering",
    navGallery: "Gallery",
    navContact: "Contact",
    heroLocation: "Chalisgaon, Bhadgaon Road, Maharashtra",
    heroTagline: "\"A Graceful Celebration of Your Auspicious Moments...\"",
    heroSupport: "A grand destination for weddings and quality catering services.",
    heroCta: "Contact for Booking",
    heroDiscountPill: "Discounted Rates & Quality Service",
    frontDiscountTitle: "Catering & Hall at Discounted Rates",
    frontDiscountSub: "Quality food catering and full hall facilities in discounted packages.",
    frontQualityTitle: "High Food & Service Quality Matching Rates",
    frontQualitySub: "If a rate feels higher, note that our food, cleanliness, and decor quality are equally superior.",
    aboutEyebrow: "About Us",
    aboutHeading: "A Special Place for Joyous Moments",
    aboutLine1:
      "Vaibhav Mangal Karyalaya on Bhadgaon Road, Chalisgaon brings grand space and neat management to every celebration.",
    aboutLine2:
      "With spacious seating, spotless upkeep, and quality catering packages, your event unfolds effortlessly.",
    hallEyebrow: "Wedding Hall",
    hallHeading: "The Wedding of Your Dreams",
    hallCapacityValue: "2,000 Guests",
    hallCapacityLabel: "Spacious Hall",
    hallDesc: "Grand stage, elegant decor, and comfortable seating for up to 2,000 guests.",
    hallLocationBadge: "Chalisgaon, Bhadgaon Road",
    discountTagTitle: "Discounted Rates",
    discountTagCta: "Contact Now",
    cateringEyebrow: "Catering",
    cateringHeading: "Tradition Preserved Through Taste",
    cateringIntro: "Delicious, hygienic catering packages available at discounted rates.",
    cat1: "Traditional Maharashtrian Cuisine",
    cat2: "Vegetarian Feast",
    cat3: "Wedding & Ceremony Catering",
    cateringCta: "Menu & Enquiry",
    galleryEyebrow: "Gallery",
    galleryHeading: "Beautiful Moments of Memories",
    galTabAll: "All",
    galTabDecorative: "Decorative",
    galTabSimple: "Simple Hall",
    galSwipeHint: "Swipe →",
    galDecorativeTitle: "Decorative Stage & Hall Setup",
    galDecorativeSub: "Royal floral mandap, drapes, and festive lighting",
    galSimpleTitle: "Simple & Spacious Hall Layout",
    galSimpleSub: "Clean, airy seating and neat stage for all functions",
    contactEyebrow: "Booking & Contact",
    contactHeading: "Reserve Your Special Day Today",
    contactSub: "Call / WhatsApp directly or fill the quick enquiry form.",
    addressFull: "Bhadgaon Road, Chalisgaon, Dist. Jalgaon, Maharashtra",
    proprietorName: "Bhaskar (Bhausaheb) Chaudhari — 9422781260 / 9096177737",
    visitCardLabel: "Official Visiting Card",
    visitCardTapHint: "Tap to zoom",
    ratesHeading: "Catering & Venue at Discounted Rates",
    ratesContactTag: "Contact Now",
    ratesQualityDesc:
      "Quality food catering and full hall services at discounted rates — if a rate ever feels higher, note that our food and service quality is equally high.",
    whatsappBtn: "WhatsApp Us",
    callBtn: "Call Now",
    fabWhatsapp: "WhatsApp",
    fabCall: "Call Now",
    labelName: "Name",
    labelPhone: "Mobile Number",
    labelDate: "Event Date",
    labelType: "Event Type",
    optWedding: "Wedding Ceremony",
    optEngagement: "Engagement",
    optReception: "Reception",
    optCatering: "Catering Enquiry",
    submitBtn: "Send Enquiry",
    modalTitle: "Enquiry Received",
    modalDesc: "Thank you! We have received your details and will contact you shortly.",
    modalWhatsappCta: "Also Send via WhatsApp",
    modalClose: "Done",
    footerContact: "Call Us",
    footerWhatsapp: "WhatsApp",
    footerInstagram: "Instagram",
    footerRights: "© 2026 Vaibhav Mangal Karyalaya, Chalisgaon. All rights reserved.",
    phName: "Your full name",
    phPhone: "+91 98XXX XXXXX",
    ariaMenuOpen: "Open navigation menu",
    ariaMenuClose: "Close navigation menu",
    ariaLightboxClose: "Close image viewer",
    ariaLightboxPrev: "Previous photo",
    ariaLightboxNext: "Next photo",
    errRequired: "Please enter your name, mobile number, and event date.",
    errPhone: "Please enter a valid 10-digit mobile number.",
    errDate: "Please choose today or an upcoming event date.",
    imgLogoAlt: "Auspicious Shree Ganesh Emblem — Vaibhav Mangal Karyalaya",
    imgHeroAlt: "Vaibhav Mangal Karyalaya grand wedding stage and floral decor",
    imgAboutAlt: "Auspicious Lord Ganesha altar with decorative peacock pillars at Vaibhav Mangal Karyalaya",
    imgHallAlt: "Vaibhav Mangal Karyalaya decorated wedding hall with 2,000 guest seating",
    imgCat1Alt: "Vaibhav Mangal Karyalaya festive ceremony and package hall setup",
    imgCat2Alt: "Vaibhav Mangal Karyalaya neat guest seating and ceiling canopy",
    imgDeco1Alt: "Decorated wedding hall full seating view towards illuminated stage",
    imgDeco2Alt: "Covered guest seating rows along red carpet aisle",
    imgDeco3Alt: "Festive pink and gold mandap draping with stage lighting",
    imgSimp1Alt: "Clean hall setup with colourful ceiling canopy and gold-ribbon chairs",
    imgSimp2Alt: "Bright and airy main hall with upper-level balcony seating",
    imgSimp3Alt: "Spacious seating layout with traditional golden stage backdrop",
    imgSimp4Alt: "Simple traditional floral garland stage setup",
    imgVisitCardAlt: "Vaibhav Mangal Karyalaya official visiting card — Bhaskar (Bhausaheb) Chaudhari 9422781260 / 9096177737"
  }
};

const galleryItems = [
  // Decorative Section (0..4)
  { src: "images/real/banner.jpg", altKey: "imgHeroAlt", category: "decorative" },
  { src: "images/real/decorative.webp", altKey: "imgDeco1Alt", category: "decorative" },
  { src: "images/real/decorative1.webp", altKey: "imgDeco2Alt", category: "decorative" },
  { src: "images/real/decorative2.webp", altKey: "imgDeco3Alt", category: "decorative" },
  { src: "images/real/ganpati.jpg", altKey: "imgAboutAlt", category: "decorative" },
  // Simple Section (5..8)
  { src: "images/real/simple.webp", altKey: "imgSimp1Alt", category: "simple" },
  { src: "images/real/simple3.jpg", altKey: "imgSimp4Alt", category: "simple" },
  { src: "images/real/simple1.jpg", altKey: "imgSimp2Alt", category: "simple" },
  { src: "images/real/simple2.jpg", altKey: "imgSimp3Alt", category: "simple" },
  // Official Visiting Card (9)
  { src: "images/real/visitcard.jpg", altKey: "imgVisitCardAlt", category: "card" }
];

const PRIMARY_WHATSAPP_NUMBER = "919422781260";

let currentLang = "mr";
let currentGalleryIndex = 0;
let currentGalleryFilter = "all";
let lastEnquiryWhatsappUrl = `https://wa.me/${PRIMARY_WHATSAPP_NUMBER}`;
let lightboxSwitchTimer = null;
let lightboxCleanupTimer = null;
const preloadedUrls = new Set();

/* Safe Dialog Helpers & Background Scroll Lock */
function syncModalScrollLock() {
  const anyOpen = Boolean(document.querySelector("dialog[open]"));
  document.body.classList.toggle("is-modal-open", anyOpen);
}

function openDialog(dialog) {
  if (!dialog || dialog.open) return;
  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
  syncModalScrollLock();
}

function closeDialog(dialog) {
  if (!dialog || !dialog.open) return;
  if (typeof dialog.close === "function") {
    dialog.close();
  } else {
    dialog.removeAttribute("open");
  }
  syncModalScrollLock();
}

function getLocalTodayIso() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function sanitizeField(str, maxLen = 80) {
  return String(str || "")
    .replace(/[\u0000-\u001F\u007F<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}

function setFormError(errorKey) {
  const errEl = document.getElementById("form-error");
  if (!errEl) return;
  if (!errorKey) {
    errEl.hidden = true;
    errEl.textContent = "";
    errEl.removeAttribute("data-error-key");
    return;
  }
  const dict = translations[currentLang] || translations.mr;
  errEl.textContent = dict[errorKey] || "";
  errEl.setAttribute("data-error-key", errorKey);
  errEl.hidden = false;
}

function setLanguage(lang) {
  currentLang = translations[lang] ? lang : "mr";
  const dict = translations[currentLang];

  document.documentElement.lang = currentLang;
  document.title = dict.pageTitle;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", dict.metaDesc);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.getAttribute("data-i18n-alt");
    if (dict[key]) {
      el.setAttribute("alt", dict[key]);
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (dict[key]) {
      el.setAttribute("aria-label", dict[key]);
    }
  });

  const nameInput = document.getElementById("input-name");
  const phoneInput = document.getElementById("input-phone");
  if (nameInput) nameInput.placeholder = dict.phName;
  if (phoneInput) phoneInput.placeholder = dict.phPhone;

  updateLanguageButtons(currentLang);
  updateLightboxCaption();

  // Re-translate active form error if currently visible
  const errEl = document.getElementById("form-error");
  const activeErrKey = errEl?.getAttribute("data-error-key");
  if (activeErrKey && !errEl.hidden) {
    errEl.textContent = dict[activeErrKey] || "";
  }

  try {
    sessionStorage.setItem("vmk_lang", currentLang);
  } catch (_) {
    /* Ignore storage blocks in restricted modes */
  }
}

function updateLanguageButtons(lang) {
  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    const btnLang = btn.getAttribute("data-lang-btn");
    const isActive = btnLang === lang;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
}

/* Gallery Category Filtering (All / Decorative / Simple) */
function filterGallery(category) {
  currentGalleryFilter = category;
  document.querySelectorAll("[data-gallery-tab]").forEach((btn) => {
    const isActive = btn.getAttribute("data-gallery-tab") === category;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });

  document.querySelectorAll("[data-gallery-group]").forEach((group) => {
    const groupCat = group.getAttribute("data-gallery-group");
    const shouldShow = category === "all" || groupCat === category;
    group.hidden = !shouldShow;
  });

  window.dispatchEvent(new Event("resize"));
}

/* Gallery Lightbox */
function getActiveLightboxIndices() {
  if (galleryItems[currentGalleryIndex]?.category === "card") {
    return [9];
  }
  if (currentGalleryFilter === "decorative") {
    return [0, 1, 2, 3, 4];
  }
  if (currentGalleryFilter === "simple") {
    return [5, 6, 7, 8];
  }
  return [0, 1, 2, 3, 4, 5, 6, 7, 8];
}

function updateLightboxCaption() {
  const img = document.getElementById("lightbox-img");
  const counter = document.getElementById("lightbox-counter");
  const item = galleryItems[currentGalleryIndex];
  const dict = translations[currentLang];

  if (img && item) {
    img.alt = dict[item.altKey] || "";
  }
  if (counter) {
    const pool = getActiveLightboxIndices();
    const pos = Math.max(pool.indexOf(currentGalleryIndex), 0) + 1;
    counter.textContent = `${pos} / ${pool.length}`;
  }
}

function preloadImage(url) {
  if (!url || preloadedUrls.has(url)) return;
  preloadedUrls.add(url);
  const probe = new Image();
  probe.decoding = "async";
  probe.src = url;
}

function preloadAdjacentLightboxPhotos() {
  const pool = getActiveLightboxIndices();
  if (pool.length <= 1) return;
  const curPos = Math.max(pool.indexOf(currentGalleryIndex), 0);
  const nextItem = galleryItems[pool[(curPos + 1) % pool.length]];
  const prevItem = galleryItems[pool[(curPos - 1 + pool.length) % pool.length]];
  if (nextItem) preloadImage(nextItem.src);
  if (prevItem) preloadImage(prevItem.src);
}

function openLightbox(index) {
  currentGalleryIndex = (index + galleryItems.length) % galleryItems.length;
  const dialog = document.getElementById("gallery-lightbox");
  const img = document.getElementById("lightbox-img");
  if (!dialog || !img) return;

  if (lightboxSwitchTimer) clearTimeout(lightboxSwitchTimer);
  if (lightboxCleanupTimer) clearTimeout(lightboxCleanupTimer);
  img.classList.remove("is-switching");

  const isSingle = galleryItems[currentGalleryIndex]?.category === "card";
  document.querySelectorAll(".lightbox-nav-btn").forEach((btn) => {
    btn.hidden = isSingle;
  });

  img.src = galleryItems[currentGalleryIndex].src;
  updateLightboxCaption();
  openDialog(dialog);
  preloadAdjacentLightboxPhotos();
}

function stepLightbox(delta) {
  const img = document.getElementById("lightbox-img");
  if (!img) return;

  const pool = getActiveLightboxIndices();
  if (pool.length <= 1) return;

  if (lightboxSwitchTimer) clearTimeout(lightboxSwitchTimer);
  if (lightboxCleanupTimer) clearTimeout(lightboxCleanupTimer);

  const curPos = Math.max(pool.indexOf(currentGalleryIndex), 0);
  const nextPos = (curPos + delta + pool.length) % pool.length;
  currentGalleryIndex = pool[nextPos];
  img.classList.add("is-switching");

  lightboxSwitchTimer = setTimeout(() => {
    const targetSrc = galleryItems[currentGalleryIndex].src;
    const clearSwitch = () => {
      img.classList.remove("is-switching");
      if (lightboxCleanupTimer) clearTimeout(lightboxCleanupTimer);
    };
    img.onload = clearSwitch;
    img.onerror = clearSwitch;
    img.src = targetSrc;
    updateLightboxCaption();
    preloadAdjacentLightboxPhotos();
    lightboxCleanupTimer = setTimeout(clearSwitch, 180);
  }, 95);
}

/* Preselect event type from Catering CTA */
function preselectEvent(typeVal) {
  const select = document.getElementById("input-type");
  if (select) {
    select.value = typeVal;
  }
}

/* Enquiry Submission (Hardened Validation, Sanitization & Anti-Bot Honeypot) */
function handleEnquirySubmit(e) {
  e.preventDefault();

  // Silently drop automated bot submissions that fill the hidden honeypot
  const honeypot = document.getElementById("input-website");
  if (honeypot && honeypot.value.trim() !== "") {
    e.target.reset();
    return;
  }

  const nameInput = document.getElementById("input-name");
  const phoneInput = document.getElementById("input-phone");
  const dateInput = document.getElementById("input-date");
  const typeSelect = document.getElementById("input-type");

  const name = sanitizeField(nameInput?.value, 80);
  const phoneRaw = sanitizeField(phoneInput?.value, 16);
  const date = sanitizeField(dateInput?.value, 12);

  if (!name || !phoneRaw || !date) {
    setFormError("errRequired");
    if (!name) nameInput?.focus();
    else if (!phoneRaw) phoneInput?.focus();
    else dateInput?.focus();
    return;
  }

  // Validate phone digits (10-digit Indian mobile or +91 / 0 prefixed 11-13 digits)
  const digitsOnly = phoneRaw.replace(/\D/g, "");
  if (digitsOnly.length < 10 || digitsOnly.length > 13 || /^0+$/.test(digitsOnly)) {
    setFormError("errPhone");
    phoneInput?.focus();
    return;
  }

  // Validate date format & non-past local date
  const todayIso = getLocalTodayIso();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < todayIso) {
    setFormError("errDate");
    dateInput?.focus();
    return;
  }

  setFormError(null);

  const eventLabel = sanitizeField(
    typeSelect?.options[typeSelect.selectedIndex]?.textContent,
    40
  );

  const messageLines =
    currentLang === "mr"
      ? [
          "नमस्कार, वैभव मंगल कार्यालय बुकिंग चौकशी:",
          `नाव: ${name}`,
          `मोबाईल: ${phoneRaw}`,
          `तारीख: ${date}`,
          `कार्यक्रम: ${eventLabel}`
        ]
      : [
          "Hello, Booking Enquiry for Vaibhav Mangal Karyalaya:",
          `Name: ${name}`,
          `Mobile: ${phoneRaw}`,
          `Event Date: ${date}`,
          `Event Type: ${eventLabel}`
        ];

  lastEnquiryWhatsappUrl = `https://wa.me/${PRIMARY_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    messageLines.join("\n")
  )}`;

  const modalWhatsappLink = document.getElementById("modal-whatsapp-link");
  if (modalWhatsappLink) {
    modalWhatsappLink.href = lastEnquiryWhatsappUrl;
  }

  const modal = document.getElementById("enquiry-success-modal");
  openDialog(modal);

  e.target.reset();
}

/* Initialization */
document.addEventListener("DOMContentLoaded", () => {
  // Automatically detect ultra-low-end hardware or Data-Saver mode
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const saveData = Boolean(conn && conn.saveData);
  const lowCores = typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 2;
  const lowMem = typeof navigator.deviceMemory === "number" && navigator.deviceMemory <= 2;
  const isLowEnd = Boolean(saveData || (lowCores && lowMem));
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (isLowEnd) {
    document.documentElement.classList.add("is-low-end");
  }

  // Trigger cinematic curtain lift & hero stagger as soon as first paint is ready
  const revealPageCurtain = () => {
    requestAnimationFrame(() => {
      document.body.classList.add("is-loaded");
      const curtain = document.getElementById("page-curtain");
      if (curtain) {
        setTimeout(() => {
          curtain.hidden = true;
        }, 800);
      }
    });
  };

  const heroImg = document.querySelector(".hero-bg-image");
  if (heroImg && !heroImg.complete) {
    let revealed = false;
    const onceReveal = () => {
      if (revealed) return;
      revealed = true;
      revealPageCurtain();
    };
    heroImg.addEventListener("load", onceReveal, { once: true });
    heroImg.addEventListener("error", onceReveal, { once: true });
    // Safety cap (260ms) so slow mobile networks never wait on image download
    setTimeout(onceReveal, 260);
  } else {
    revealPageCurtain();
  }

  // Set minimum selectable date on event date picker to today (local timezone safe)
  const dateInput = document.getElementById("input-date");
  if (dateInput) {
    dateInput.setAttribute("min", getLocalTodayIso());
  }

  // Marathi by default; restore within active tab session if visitor toggled language
  let initialLang = "mr";
  try {
    const savedSessionLang = sessionStorage.getItem("vmk_lang");
    if (savedSessionLang && translations[savedSessionLang]) {
      initialLang = savedSessionLang;
    }
  } catch (_) {
    /* Ignore restricted sessionStorage */
  }
  setLanguage(initialLang);

  // Declarative Event Listeners (Strict CSP compliant — zero inline onclick/onsubmit)
  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetLang = btn.getAttribute("data-lang-btn");
      if (targetLang) setLanguage(targetLang);
    });
  });

  document.querySelectorAll("[data-open-dialog]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-open-dialog");
      if (id) openDialog(document.getElementById(id));
    });
  });

  document.querySelectorAll("[data-close-dialog]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-close-dialog");
      if (id) closeDialog(document.getElementById(id));
    });
  });

  document.querySelectorAll("[data-drawer-link]").forEach((link) => {
    link.addEventListener("click", () => {
      closeDialog(document.getElementById("mobile-drawer"));
    });
  });

  document.querySelectorAll("[data-preselect-event]").forEach((link) => {
    link.addEventListener("click", () => {
      const evType = link.getAttribute("data-preselect-event");
      if (evType) preselectEvent(evType);
    });
  });

  document.querySelectorAll("[data-gallery-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-gallery-tab");
      if (cat) filterGallery(cat);
    });
  });

  document.querySelectorAll("[data-lightbox-index]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number.parseInt(btn.getAttribute("data-lightbox-index") || "0", 10);
      if (!Number.isNaN(idx)) openLightbox(idx);
    });
  });

  document.querySelectorAll("[data-lightbox-step]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const step = Number.parseInt(btn.getAttribute("data-lightbox-step") || "0", 10);
      if (step !== 0 && !Number.isNaN(step)) stepLightbox(step);
    });
  });

  const enquiryForm = document.getElementById("enquiry-form");
  if (enquiryForm) {
    enquiryForm.addEventListener("submit", handleEnquirySubmit);
    enquiryForm.addEventListener("input", () => {
      const errEl = document.getElementById("form-error");
      if (errEl && !errEl.hidden) setFormError(null);
    });
  }

  // Backdrop click-to-close & scroll-lock cleanup on Escape / native close
  document.querySelectorAll("dialog").forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        closeDialog(dialog);
      }
    });
    dialog.addEventListener("close", syncModalScrollLock);
  });

  // Keyboard navigation & Touch swipe inside Lightbox
  const lightbox = document.getElementById("gallery-lightbox");
  if (lightbox) {
    document.addEventListener("keydown", (event) => {
      if (!lightbox.open) return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepLightbox(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        stepLightbox(1);
      }
    });

    let touchStartX = 0;
    lightbox.addEventListener(
      "touchstart",
      (event) => {
        touchStartX = event.changedTouches[0].screenX;
      },
      { passive: true }
    );
    lightbox.addEventListener(
      "touchend",
      (event) => {
        const diff = event.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 45) {
          stepLightbox(diff > 0 ? -1 : 1);
        }
      },
      { passive: true }
    );
  }

  // Translucent navbar state, desktop-only GPU hero parallax, & active section spy
  // Mobile touch-scroll runs with ZERO DOM writes during 99.9% of scrolling!
  const header = document.getElementById("site-header");
  const heroSection = document.getElementById("home");
  const parallaxTrack = document.getElementById("hero-parallax-track");
  const toranTrack = document.getElementById("hero-toran-track");
  const progressBar = document.getElementById("scroll-progress");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  const supportsCssScrollTimeline = Boolean(
    window.CSS && typeof window.CSS.supports === "function" && window.CSS.supports("animation-timeline", "scroll()")
  );
  const isDesktopPointer = Boolean(
    window.matchMedia && window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches
  );

  let heroHeight = heroSection ? heroSection.offsetHeight : window.innerHeight;
  let maxDocScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
  let headerThreshold = Math.max(Math.min(heroHeight * 0.68, heroHeight - 84), 56);
  let isHeaderScrolled = null;
  const enableParallax = isDesktopPointer && !prefersReducedMotion && !isLowEnd && Boolean(parallaxTrack);
  const needJsProgress = Boolean(progressBar) && !supportsCssScrollTimeline;

  const refreshScrollMetrics = () => {
    heroHeight = heroSection ? heroSection.offsetHeight : window.innerHeight;
    maxDocScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    headerThreshold = Math.max(Math.min(heroHeight * 0.68, heroHeight - 84), 56);
  };
  window.addEventListener("resize", refreshScrollMetrics, { passive: true });
  window.addEventListener("load", refreshScrollMetrics, { once: true });

  let scrollTicking = false;
  const updateScrollState = () => {
    const y = window.scrollY;

    // 1. Toggle navbar class ONLY when crossing threshold boundary
    const nextScrolled = y > headerThreshold;
    if (header && nextScrolled !== isHeaderScrolled) {
      isHeaderScrolled = nextScrolled;
      header.classList.toggle("is-scrolled", nextScrolled);
    }

    // 2. Desktop-only GPU parallax (never runs on mobile touch screens)
    if (enableParallax && y <= heroHeight * 1.1) {
      const shiftY = Math.min(y * 0.2, heroHeight * 0.075);
      parallaxTrack.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0)`;
      if (toranTrack) {
        toranTrack.style.transform = `translate3d(0, ${(shiftY * 0.35).toFixed(1)}px, 0)`;
      }
    }

    // 3. Fallback JS scroll progress bar ONLY if browser lacks native CSS animation-timeline: scroll()
    if (needJsProgress) {
      const ratio = Math.min(Math.max(y / maxDocScroll, 0), 1);
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    scrollTicking = false;
  };

  const onScroll = () => {
    // Fast-path for mobile browsers with native CSS scroll-timeline: zero rAF unless crossing header threshold!
    if (!enableParallax && !needJsProgress) {
      const nextScrolled = window.scrollY > headerThreshold;
      if (nextScrolled !== isHeaderScrolled && header) {
        isHeaderScrolled = nextScrolled;
        header.classList.toggle("is-scrolled", nextScrolled);
      }
      return;
    }
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScrollState);
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  updateScrollState();

  if ("IntersectionObserver" in window) {
    // Active nav tracking
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((sec) => spyObserver.observe(sec));

    // Subtle cinematic reveal
    const revealEls = document.querySelectorAll(".reveal-on-scroll");
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    document.querySelectorAll(".reveal-on-scroll").forEach((el) => {
      el.classList.add("is-visible");
    });
  }
});

// Expose functions used by inline event handlers
window.setLanguage = setLanguage;
window.filterGallery = filterGallery;
window.openLightbox = openLightbox;
window.stepLightbox = stepLightbox;
window.preselectEvent = preselectEvent;
window.handleEnquirySubmit = handleEnquirySubmit;
