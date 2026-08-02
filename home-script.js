
const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
let currentSlide = 0;
let slideInterval;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove('active');
    if (i === index) slide.classList.add('active');
  });
}

function nextSlide() {
  const isRTL = document.documentElement.dir === 'rtl';
  if (isRTL) {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  } else {
    currentSlide = (currentSlide + 1) % slides.length;
  }
  showSlide(currentSlide);
}

function prevSlide() {
  const isRTL = document.documentElement.dir === 'rtl';
  if (isRTL) {
    currentSlide = (currentSlide + 1) % slides.length;
  } else {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  }
  showSlide(currentSlide);
}

function startAutoSlide() {
  stopAutoSlide();
  slideInterval = setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }, 4000);
}

function stopAutoSlide() {
  if (slideInterval) clearInterval(slideInterval);
}

if (nextBtn && prevBtn && slides.length > 0) {
  nextBtn.addEventListener('click', () => {
    nextSlide();
    startAutoSlide();
  });

  prevBtn.addEventListener('click', () => {
    prevSlide();
    startAutoSlide();
  });

  startAutoSlide();
}


// 2. Auth Modals Logic (Sign In & Sign Up)

document.addEventListener('DOMContentLoaded', () => {
  const loginBtn = document.getElementById('loginBtn');
  const signupBtn = document.getElementById('signupBtn');
  const loginModal = document.getElementById('loginModal');
  const signupModal = document.getElementById('signupModal');
  const closeBtns = document.querySelectorAll('.close-modal');

  const switchToSignup = document.getElementById('switchToSignup');
  const switchToLogin = document.getElementById('switchToLogin');

  function openModal(modal) {
    if (modal) modal.classList.add('active');
  }

  function closeModal(modal) {
    if (modal) modal.classList.remove('active');
  }

  if (loginBtn) loginBtn.addEventListener('click', () => openModal(loginModal));
  if (signupBtn) signupBtn.addEventListener('click', () => openModal(signupModal));

  if (switchToSignup) {
    switchToSignup.addEventListener('click', (e) => {
      e.preventDefault();
      closeModal(loginModal);
      openModal(signupModal);
    });
  }

  if (switchToLogin) {
    switchToLogin.addEventListener('click', (e) => {
      e.preventDefault();
      closeModal(signupModal);
      openModal(loginModal);
    });
  }

  closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      closeModal(loginModal);
      closeModal(signupModal);
    });
  });

  window.addEventListener('click', (e) => {
    if (e.target === loginModal) closeModal(loginModal);
    if (e.target === signupModal) closeModal(signupModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal(loginModal);
      closeModal(signupModal);
    }
  });
});


// Language Switcher Logic & Dictionary

const langBtn = document.getElementById('langBtn');
let currentLang = 'en';

const dict = {
  en: {
    // Navbar
    navMain: "Main",
    navDestinations: "Destinations",
    navTripPlanner: "Trip Planner",
    btnLogin: "Sign In",
    btnSignup: "Sign Up",
    
    // Hero Section
    heroTitle: "Plan Your Unforgettable Journey",
    heroDesc: "Explore Egypt's best destinations, discover historic and beach spots, and calculate your travel costs effortlessly with Trio Venture.",
    btnStart: "Start Planning",
    badgeText: "TRIO VENTURE • TRAVEL PLANNER •",

    // Services Section
    servicesTitle: "What We Offer",
    serv1Title: "Destination Guides",
    serv1Desc: "Get detailed information about coastal, historical, and desert destinations across Egypt.",
    serv2Title: "Cost Calculator",
    serv2Desc: "Estimate your trip budget instantly based on duration, group size, and destination.",
    serv3Title: "Smart Filters",
    serv3Desc: "Search and filter destinations matching your preferred travel style and budget easily.",

    // Destinations Section
    destTitle: "Popular Destinations",
    destSubtitle: "Discover Egypt's most breathtaking places and start planning your next escape.",
    
    // Badges & Card Buttons
    badgeCulture: "Cultural",
    badgeCoastal: "Coastal",
    badgeHistoric: "Historic",
    badgeAdventure: "Adventure",
    lblFrom: "From",
    btnPlanCard: "Plan Trip",
    pricePerDay: "/day",

    // Card Titles
    cairoTitle: "Cairo & Giza",
    sharmTitle: "Sharm El Sheikh",
    luxorTitle: "Luxor & Aswan",
    dahabTitle: "Dahab",

    // Card Descriptions
    cairoDesc: "Explore the iconic Pyramids, historic bazaars, and rich Pharonic heritage along the Nile.",
    sharmDesc: "Relax on crystal-clear beach shores and experience world-class Red Sea scuba diving.",
    luxorDesc: "Journey through ancient temples, majestic tombs, and peaceful Nile river cruises.",
    dahabDesc: "Unwind in a laid-back Bohemian paradise known for desert safaris and diving reefs.",

    // Auth Modals
    modalTitle: "Sign In",
    modalSignupTitle: "Create Account",
    emailPlaceholder: "Email Address",
    passPlaceholder: "Password",
    namePlaceholder: "Full Name"
  },
  ar: {
    // Navbar
    navMain: "الرئيسية",
    navDestinations: "الوجهات",
    navTripPlanner: "مخطط الرحلات",
    btnLogin: "تسجيل الدخول",
    btnSignup: "إنشاء حساب",

    // Hero Section
    heroTitle: "خطط لرحلتك القادمة بكل سهولة",
    heroDesc: "استكشف أفضل الوجهات السياحية في مصر، واكتشف الأماكن التاريخية والشاطئية، واحسب تكلفة رحلتك فوراً مع تريو فنشر.",
    btnStart: "ابدأ التخطيط",
    badgeText: "تريو فنشر • مخطط الرحلات •",

    
    
    // Auth Modals
    modalTitle: "تسجيل الدخول",
    modalSignupTitle: "إنشاء حساب جديد",
    emailPlaceholder: "البريد الإلكتروني",
    passPlaceholder: "كلمة المرور",
    namePlaceholder: "الاسم الكامل"
  }
};

function applyLanguage(lang) {
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = lang;
  if (langBtn) langBtn.textContent = lang === 'en' ? 'AR' : 'EN';

  // 1. تحديث النصوص البرمجية
  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.getAttribute('data-key');
    if (dict[lang] && dict[lang][key]) {
      el.textContent = dict[lang][key];
    }
  });

  // 2. تحديث الـ Placeholders
  document.querySelectorAll('[data-key-placeholder]').forEach(el => {
    const key = el.getAttribute('data-key-placeholder');
    if (dict[lang] && dict[lang][key]) {
      el.placeholder = dict[lang][key];
    }
  });

  // 3. تحديث نص الـ SVG الدائري
  const badgeTextPath = document.querySelector('.badge-ring-text textPath');
  if (badgeTextPath && dict[lang].badgeText) {
    badgeTextPath.textContent = dict[lang].badgeText;
  }
}

if (langBtn) {
  langBtn.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    applyLanguage(currentLang);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  applyLanguage(currentLang);
});




// قاموس الترجمات (اللغتين)
const translations = {
  en: {
    navMain: "Main",
    navDestinations: "Destinations",
    navTripPlanner: "Trip Planner",
    btnLogin: "Sign In",
    btnSignup: "Sign Up",
    bannerTitle: "Plan Your Unforgettable Journey",
    portfolioTitle: "Portfolio",
    portfolioDesc: "A glimpse into our unforgettable travel experiences",
    card1Title: "Siwa Oasis",
    card1Desc: "Feel the extreme beauty of salt lakes and golden dunes."
  },
  ar: {
    navMain: "الرئيسية",
    navDestinations: "الوجهات",
    navTripPlanner: "مخطط الرحلات",
    btnLogin: "تسجيل الدخول",
    btnSignup: "إنشاء حساب",
    bannerTitle: "خطط لرحلتك التي لا تُنسى",
    portfolioTitle: "أعمالنا",
    portfolioDesc: "لمحة عن تجارب السفر التي لا تُنسى",
    card1Title: "واحة سيوة",
    card1Desc: "اشعر بالجمال الاستثنائي للبحيرات المالحة والكثبان الرملية الذهبية."
  }
};

// دالة تغيير اللغة
function switchLanguage(lang) {
  const elements = document.querySelectorAll('[data-key]');
  
  elements.forEach(el => {
    const key = el.getAttribute('data-key');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  if (lang === 'ar') {
    document.documentElement.setAttribute('dir', 'rtl');
    document.documentElement.setAttribute('lang', 'ar');
  } else {
    document.documentElement.setAttribute('dir', 'ltr');
    document.documentElement.setAttribute('lang', 'en');
  }
}

// ربط الدالة بزرار الـ Lang حسب الـ ID الموجود في الـ HTML عندك (langBtn)
const langButton = document.getElementById('langBtn');
if (langButton) {
  let currentLang = 'en';
  langButton.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    switchLanguage(currentLang);
    langButton.textContent = currentLang === 'en' ? 'AR' : 'EN';
  });
}


document.addEventListener("DOMContentLoaded", function() {
  
  // 1. تشغيل مكتبة الـ AOS للأنيميشن
  AOS.init({
    duration: 1000,
    once: false
  });

  // 2. قاموس الترجمات (اللغتين)
  const translations = {
    en: {
      navMain: "Main",
      navDestinations: "Destinations",
      navTripPlanner: "Trip Planner",
      btnLogin: "Sign In",
      btnSignup: "Sign Up",
      bannerTitle: "Plan Your Unforgettable Journey",
      portfolioTitle: "Portfolio",
      portfolioDesc: "A glimpse into our unforgettable travel experiences",
      card1Title: "Campfire Nights",
      card1Desc: "Experience the magic of camping under the stars in Egypt.",
      card2Title: "Siwa Oasis",
      card2Desc: "Feel the extreme beauty of salt lakes and golden dunes.",
      card3Title: "Nile Cruises",
      card3Desc: "Sail through history with our exclusive trips in Aswan and Luxor.",
      card4Title: "Desert Safari",
      card4Desc: "Thrilling adventures and sand dune bashing with safety first.",
      whatWeDoTitle: "What we do",
      whatWeDoDesc: "We craft unforgettable travel experiences, turning your dream destinations into reality. From thrilling adventures to peaceful escapes, we guide you every step of the way to explore the world's hidden gems.",
      stat1Num: "100+",
      stat1Text: "Destinations",
      stat2Num: "100%",
      stat2Text: "Safe Trips",
      stat3Num: "VIP",
      stat3Text: "Traveler Care",
      stat4Num: "24/7",
      stat4Text: "Support",
     feedbacksTitle: "Feedbacks",
     feedbacksDesc: "We craft unforgettable travel experiences in Egypt, turning your dream destinations into reality. Enjoy the most amazing moments and stories shared by our travelers from the Pyramids to the Nile.",
     fb1Name: "Dakota Kembell from the USA",
     fb1Desc: "about the magic of the historic Giza Pyramids",
     fb2Name: "Lauren Flank from France",
     fb2Desc: "about the splendor of beach trips in Sharm El Sheikh",
     fb3Name: "David Jonson from Austria",
     fb3Desc: "about the magic of Siwa Oasis and salt lakes"
     
    },
    ar: {
      navMain: "الرئيسية",
      navDestinations: "الوجهات",
      navTripPlanner: "مخطط الرحلات",
      btnLogin: "تسجيل الدخول",
      btnSignup: "إنشاء حساب",
      bannerTitle: "خطط لرحلتك التي لا تُنسى",
      portfolioTitle: "أعمالنا",
      portfolioDesc: "لمحة عن تجارب السفر التي لا تُنسى",
      card1Title: "ليالي التخييم",
      card1Desc: "جرب سحر التخييم تحت النجوم في مصر.",
      card2Title: "واحة سيوة",
      card2Desc: "اشعر بالجمال الاستثنائي للبحيرات المالحة والكثبان الرملية الذهبية.",
      card3Title: "رحلات النيل",
      card3Desc: "أبحِر عبر التاريخ من خلال رحلاتنا الحصرية في أسوان والأقصر.",
      card4Title: "سفاري الصحراء",
      card4Desc: "مغامرات مثيرة وتسلق الكثبان الرملية مع ضمان الأمان أولاً.",
      whatWeDoTitle: "ماذا نُقدم",
      whatWeDoDesc: "نصنع تجارب سفر لا تُنسى، ونحول وجهات أحلامك إلى حقيقة. من المغامرات المثيرة إلى الهروب الهادئ، نرشدك في كل خطوة على الطريق لاستكشاف أروع الأماكن المخفية حول العالم.",
      stat1Num: "+١٠٠",
      stat1Text: "وجهة سياحية",
      stat2Num: "١٠٠٪",
      stat2Text: "رحلات آمنة",
      stat3Num: "VIP",
      stat3Text: "عناية بالمسافرين",
      stat4Num: "٢٤/٧",
      stat4Text: "دعم متواصل",
      feedbacksTitle: "آراء العملاء",
      
      feedbacksDesc: "نصنع تجارب سفر لا تُنسى في مصر، ونحول وجهات أحلامك إلى حقيقة. استمتع بأروع اللحظات والقصص المذهلة التي شاركها مسافرونا معنا من أهرامات الجيزة إلى سحر النيل.",
      fb1Name: "داكوتا كمبيل من أمريكا",
      fb1Desc: "عن سحر الأهرامات التاريخية في الجيزة",
      fb2Name: "لورين فلانك من فرنسا",
      fb2Desc: "عن روعة الرحلات الشاطئية في شرم الشيخ",
      fb3Name: "ديفيد جونسون من النمسا",
      fb3Desc: "عن سحر واحة سيوة والبحيرات المالحة"
    }
  };

  // 3. دالة تغيير اللغة
  window.switchLanguage = function(lang) {
    const elements = document.querySelectorAll('[data-key]');
    
    elements.forEach(el => {
      const key = el.getAttribute('data-key');
      if (translations[lang] && translations[lang][key]) {
        el.textContent = translations[lang][key];
      }
    });

    if (lang === 'ar') {
      document.documentElement.setAttribute('dir', 'rtl');
      document.documentElement.setAttribute('lang', 'ar');
    } else {
      document.documentElement.setAttribute('dir', 'ltr');
      document.documentElement.setAttribute('lang', 'en');
    }
  };



  // 3. ربط الدالة بزرار الـ Lang
  const langButton = document.getElementById('langBtn');
  if (langButton) {
    let currentLang = 'en';
    langButton.addEventListener('click', () => {
      currentLang = currentLang === 'en' ? 'ar' : 'en';
      switchLanguage(currentLang);
      langButton.textContent = currentLang === 'en' ? 'AR' : 'EN';
    });
  }

});



document.addEventListener("DOMContentLoaded", function() {
  
  // تشغيل مكتبة الـ AOS هنا
  AOS.init({
    duration: 1000, // سرعة الحركة
    once: false     // عشان تتكرر كل ما تطلعي وتنزلي
  });

  // ... باقي الكود بتاعك (الترجمات وتغيير اللغة) ...

});




document.addEventListener("DOMContentLoaded", function() {
  AOS.init({
    duration: 1000,
    once: false
  });
});





// دالة لإظهار إشعار النجاح الأنيق
function showToast(message) {
  // لو فيه إشعار قديم، امسحه
  let existingToast = document.getElementById('toastNotification');
  if (existingToast) existingToast.remove();

  // إنشاء عنصر الإشعار
  const toast = document.createElement('div');
  toast.id = 'toastNotification';
  toast.textContent = message;
  document.body.appendChild(toast);

  // إظهار الإشعار بتحريكه من اليمين
  setTimeout(() => {
    toast.classList.add('show');
  }, 100);

  // إخفاء الإشعار بعد 3 ثواني
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 500);
  }, 3000);
}

// ربط الإشعار بنماذج التسجيل والدخول
const authForms = document.querySelectorAll('.auth-form');
authForms.forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault(); 
    
    // إظهار رسالة النجاح من اليمين
    showToast('تم تسجيل الدخول بنجاح! 🎉');
    
    // غلق الـ Modals تلقائياً
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    
    if (loginModal) loginModal.classList.remove('active');
    if (signupModal) signupModal.classList.remove('active');
  });
});