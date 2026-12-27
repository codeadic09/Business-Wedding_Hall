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
    heroSupport: "शाही विवाहसोहळा आणि रुचकर मेजवानीसाठी एक खास ठिकाण.",
    heroCta: "बुकिंगसाठी संपर्क करा",
    heroDiscountPill: "सवलतीचे दर व दर्जेदार सेवा",
    frontDiscountTitle: "कुटुंब व सर्व कार्यक्रमांसाठी सवलतीचे दर",
    frontDiscountSub: "लग्न आणि कौटुंबिक समारंभांसाठी खास पॅकेजेस उपलब्ध.",
    frontQualityTitle: "पारदर्शक शुल्क व उत्तम दर्जाची सेवा",
    frontQualitySub: "प्रशस्त हॉल, स्वच्छता, सुसज्ज सजावट आणि रुचकर केटरिंगचा संपूर्ण ताळमेळ.",
    aboutEyebrow: "आमच्याबद्दल",
    aboutHeading: "आनंदाच्या क्षणांसाठी खास ठिकाण",
    aboutLine1:
      "चाळीसगाव, भडगाव रोड येथे स्थित वैभव मंगल कार्यालय हे आपल्या कुटुंबातील प्रत्येक मंगल कार्याला एक अविस्मरणीय व शाही स्वरूप देणारे ठिकाण आहे.",
    aboutLine2:
      "भव्य आसनव्यवस्था, परंपरा जपणारे आदरातिथ्य आणि चविष्ट मेजवानी यांच्या संगमातून आम्ही आपला सोहळा अधिक समृद्ध करतो.",
    hallEyebrow: "विवाह हॉल",
    hallHeading: "तुमच्या स्वप्नातील विवाहसोहळा",
    hallCapacityValue: "२००० पाहुण्यांची क्षमता",
    hallCapacityLabel: "भव्य व प्रशस्त विवाह सभागृह",
    hallDesc: "भव्य व्यासपीठ, आकर्षक सजावट आणि २००० पाहुण्यांसाठी सुसज्ज बैठक व्यवस्था.",
    hallLocationBadge: "चाळीसगाव, भडगाव रोड",
    discountTagTitle: "सवलतीचे दर",
    discountTagCta: "आत्ताच संपर्क करा",
    cateringEyebrow: "केटरिंग",
    cateringHeading: "चवीतून जपलेली परंपरा",
    cateringIntro: "अस्सल महाराष्ट्रीयन चव आणि सात्त्विक पाहुणचाराची परंपरा.",
    cat1: "पारंपरिक महाराष्ट्रीयन जेवण",
    cat2: "शाकाहारी मेजवानी",
    cat3: "लग्न आणि समारंभ केटरिंग",
    cateringCta: "मेन्यू आणि चौकशी",
    galleryEyebrow: "गॅलरी",
    galleryHeading: "आठवणींचे सुंदर क्षण",
    galTabAll: "सर्व फोटो",
    galTabDecorative: "आकर्षक सजावट",
    galTabSimple: "साधी व प्रशस्त मांडणी",
    galDecorativeTitle: "आकर्षक सजावट व भव्य व्यासपीठ",
    galDecorativeSub: "शाही मंडप, फुलांची आरास आणि आकर्षक प्रकाशयोजना",
    galSimpleTitle: "प्रशस्त सभागृह व साधी मांडणी",
    galSimpleSub: "स्वच्छ, हवेशीर हॉल आणि सर्व कौटुंबिक कार्यक्रमांसाठी सुटसुटीत व्यवस्था",
    contactEyebrow: "संपर्क आणि बुकिंग",
    contactHeading: "आपला खास दिवस आजच ठरवा",
    contactSub: "लग्न, साखरपुडा किंवा केटरिंग चौकशीसाठी थेट संपर्क साधा किंवा खालील फॉर्म भरा.",
    addressFull: "भडगाव रोड, चाळीसगाव, जि. जळगाव, महाराष्ट्र",
    proprietorName: "भास्कर (भाऊसाहेब) चौधरी — 9422781260 / 9096177737",
    visitCardLabel: "अधिकृत व्हिजिटिंग कार्ड",
    visitCardTapHint: "मोठे करण्यासाठी क्लिक करा",
    ratesHeading: "कुटुंब व सर्व कार्यक्रमांसाठी विशेष सवलतीचे दर",
    ratesContactTag: "आत्ताच संपर्क करा",
    ratesQualityDesc:
      "आमच्या शुल्कामध्ये प्रशस्त सभागृह, स्वच्छता, सुसज्ज सजावट, अनुभवी पाहुणचार आणि उत्तम दर्जाच्या केटरिंग सेवेचा समावेश आहे — पारदर्शक दरात उच्च दर्जाची सेवा हीच आमची ओळख.",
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
    imgHeroAlt: "वैभव मंगल कार्यालय मुख्य विवाह मंडप आणि भव्य सजावट",
    imgAboutAlt: "वैभव मंगल कार्यालय श्री गणेश मूर्ती व मयूर स्तंभ मंगल सजावट",
    imgHallAlt: "वैभव मंगल कार्यालय २००० पाहुण्यांच्या क्षमतेचा भव्य विवाह हॉल आणि आसनव्यवस्था",
    imgCat1Alt: "वैभव मंगल कार्यालय समारंभ व पॅकेज व्यवस्था",
    imgCat2Alt: "वैभव मंगल कार्यालय प्रशस्त पाहुणचार व आसनव्यवस्था",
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
    heroSupport: "A distinguished destination for royal weddings and authentic culinary feasts.",
    heroCta: "Contact for Booking",
    heroDiscountPill: "Discounted Rates & Quality Service",
    frontDiscountTitle: "Discounted Rates for Family & All Functions",
    frontDiscountSub: "Special value packages available for weddings and family celebrations.",
    frontQualityTitle: "Transparent Charges & Quality Service",
    frontQualitySub: "Spacious hall, spotless upkeep, thoughtful decor, and authentic catering included.",
    aboutEyebrow: "About Us",
    aboutHeading: "A Special Place for Joyous Moments",
    aboutLine1:
      "Located on Bhadgaon Road in Chalisgaon, Vaibhav Mangal Karyalaya brings royal grace and timeless warmth to every family celebration.",
    aboutLine2:
      "With expansive seating, heartfelt Maharashtrian hospitality, and memorable cuisine, we turn your cherished occasions into lifelong memories.",
    hallEyebrow: "Wedding Hall",
    hallHeading: "The Wedding of Your Dreams",
    hallCapacityValue: "2,000 Guest Capacity",
    hallCapacityLabel: "Grand & Spacious Wedding Hall",
    hallDesc: "A grand ceremonial stage, elegant draping, and spacious seating for up to 2,000 guests.",
    hallLocationBadge: "Chalisgaon, Bhadgaon Road",
    discountTagTitle: "Discounted Rates",
    discountTagCta: "Contact Now",
    cateringEyebrow: "Catering",
    cateringHeading: "Tradition Preserved Through Taste",
    cateringIntro: "Authentic Maharashtrian flavours served with timeless warmth.",
    cat1: "Traditional Maharashtrian Cuisine",
    cat2: "Vegetarian Feast",
    cat3: "Wedding & Ceremony Catering",
    cateringCta: "Menu & Enquiry",
    galleryEyebrow: "Gallery",
    galleryHeading: "Beautiful Moments of Memories",
    galTabAll: "All Photos",
    galTabDecorative: "Decorative Setup",
    galTabSimple: "Simple & Spacious Hall",
    galDecorativeTitle: "Decorative Stage & Grand Hall Setup",
    galDecorativeSub: "Royal floral mandap, ceiling drapes, and festive stage lighting",
    galSimpleTitle: "Simple & Spacious Hall Layout",
    galSimpleSub: "Clean, airy seating and neat stage setup for all family functions",
    contactEyebrow: "Booking & Contact",
    contactHeading: "Reserve Your Special Day Today",
    contactSub: "Reach out directly via WhatsApp or phone, or send your event enquiry below.",
    addressFull: "Bhadgaon Road, Chalisgaon, Dist. Jalgaon, Maharashtra",
    proprietorName: "Bhaskar (Bhausaheb) Chaudhari — 9422781260 / 9096177737",
    visitCardLabel: "Official Visiting Card",
    visitCardTapHint: "Tap to view full size",
    ratesHeading: "Special Discounted Rates for Family & All Functions",
    ratesContactTag: "Contact Now",
    ratesQualityDesc:
      "Our charges reflect complete care: a spacious well-maintained hall, thoughtful decor, attentive hospitality, and quality catering services so your celebration unfolds effortlessly.",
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

  try {
    localStorage.setItem("vmk_lang", currentLang);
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

function openLightbox(index) {
  currentGalleryIndex = (index + galleryItems.length) % galleryItems.length;
  const dialog = document.getElementById("gallery-lightbox");
  const img = document.getElementById("lightbox-img");
  if (!dialog || !img) return;

  const isSingle = galleryItems[currentGalleryIndex]?.category === "card";
  document.querySelectorAll(".lightbox-nav-btn").forEach((btn) => {
    btn.hidden = isSingle;
  });

  img.src = galleryItems[currentGalleryIndex].src;
  updateLightboxCaption();

  if (!dialog.open) {
    dialog.showModal();
  }
}

function stepLightbox(delta) {
  const img = document.getElementById("lightbox-img");
  if (!img) return;

  const pool = getActiveLightboxIndices();
  if (pool.length <= 1) return;

  const curPos = Math.max(pool.indexOf(currentGalleryIndex), 0);
  const nextPos = (curPos + delta + pool.length) % pool.length;
  currentGalleryIndex = pool[nextPos];
  img.classList.add("is-switching");

  setTimeout(() => {
    img.src = galleryItems[currentGalleryIndex].src;
    updateLightboxCaption();
    img.onload = () => img.classList.remove("is-switching");
    setTimeout(() => img.classList.remove("is-switching"), 120);
  }, 110);
}

/* Preselect event type from Catering CTA */
function preselectEvent(typeVal) {
  const select = document.getElementById("input-type");
  if (select) {
    select.value = typeVal;
  }
}

/* Enquiry Submission */
function handleEnquirySubmit(e) {
  e.preventDefault();

  const name = (document.getElementById("input-name")?.value || "").trim();
  const phone = (document.getElementById("input-phone")?.value || "").trim();
  const date = (document.getElementById("input-date")?.value || "").trim();
  const typeSelect = document.getElementById("input-type");
  const eventLabel =
    typeSelect?.options[typeSelect.selectedIndex]?.textContent?.trim() || "";

  const messageLines =
    currentLang === "mr"
      ? [
          "नमस्कार, वैभव मंगल कार्यालय बुकिंग चौकशी:",
          `नाव: ${name}`,
          `मोबाईल: ${phone}`,
          `तारीख: ${date}`,
          `कार्यक्रम: ${eventLabel}`
        ]
      : [
          "Hello, Booking Enquiry for Vaibhav Mangal Karyalaya:",
          `Name: ${name}`,
          `Mobile: ${phone}`,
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
  if (modal && !modal.open) {
    modal.showModal();
  }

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

  // Set minimum selectable date on event date picker to today
  const dateInput = document.getElementById("input-date");
  if (dateInput) {
    const todayIso = new Date().toISOString().split("T")[0];
    dateInput.setAttribute("min", todayIso);
  }

  // Default to Marathi (as required), or restore explicit user choice if toggled earlier in session
  setLanguage("mr");

  // Backdrop click-to-close on all dialogs
  document.querySelectorAll("dialog").forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });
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

  // Translucent navbar state, GPU hero banner parallax, hairline scroll progress & active spy
  const header = document.getElementById("site-header");
  const heroSection = document.getElementById("home");
  const parallaxTrack = document.getElementById("hero-parallax-track");
  const toranTrack = document.getElementById("hero-toran-track");
  const progressBar = document.getElementById("scroll-progress");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  // Cache layout metrics on resize so scroll loop NEVER reads offsetHeight/scrollHeight (zero forced reflow)
  let heroHeight = heroSection ? heroSection.offsetHeight : window.innerHeight;
  let maxDocScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
  let headerThreshold = Math.max(Math.min(heroHeight * 0.72, heroHeight - 96), 64);
  const enableParallax = !prefersReducedMotion && !isLowEnd && Boolean(parallaxTrack);

  const refreshScrollMetrics = () => {
    heroHeight = heroSection ? heroSection.offsetHeight : window.innerHeight;
    maxDocScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    headerThreshold = Math.max(Math.min(heroHeight * 0.72, heroHeight - 96), 64);
  };
  window.addEventListener("resize", refreshScrollMetrics, { passive: true });
  window.addEventListener("load", refreshScrollMetrics, { once: true });

  let scrollTicking = false;
  const updateScrollState = () => {
    const y = window.scrollY;

    // 1. Switch translucent navbar from deep maroon/banner-tint to warm translucent ivory past hero
    if (header) {
      header.classList.toggle("is-scrolled", y > headerThreshold);
    }

    // 2. Quiet, silky GPU parallax on hero banner while hero is within viewport
    if (enableParallax && y <= heroHeight * 1.15) {
      // Gentle 0.22x factor on desktop, lighter 0.14x on mobile, clamped cleanly within -9% bleed
      const factor = window.innerWidth < 768 ? 0.14 : 0.22;
      const maxShift = heroHeight * 0.085;
      const shiftY = Math.min(y * factor, maxShift);
      parallaxTrack.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0)`;
      if (toranTrack) {
        toranTrack.style.transform = `translate3d(0, ${(shiftY * 0.35).toFixed(1)}px, 0)`;
      }
    }

    // 3. Hairline antique-gold scroll progress bar
    if (progressBar) {
      const ratio = Math.min(Math.max(y / maxDocScroll, 0), 1);
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    scrollTicking = false;
  };

  const onScroll = () => {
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
