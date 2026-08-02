// قاموس الترجمات الشامل لصفحة الوجهات
const translations = {
  en: {
    // Navbar
    navMain: "Main",
    navDestinations: "Destinations",
    navTripPlanner: "Trip Planner",
    btnLogin: "Sign In",
    btnSignup: "Sign Up",

    // Destinations Section
    destinationsTitle: "Explore the most beautiful tourist destinations",
    searchPlaceholder: "Search for a place (like Sharm El Sheikh, Luxor...)...",
    filterAll: "All",
    filterBeach: "Beach",
    filterHistorical: "Historical",
    filterDesert: "Desert",

    // Cards Content
    sharmTitle: "Sharm El Sheikh",
    sharmDesc: "A paradise for diving and water sports on the Red Sea coast.",
    sharmPrice: "Cost: 3500 EGP",

    hurghadaTitle: "Hurghada",
    hurghadaDesc: "Enchanting sandy beaches and unforgettable sea trips.",
    hurghadaPrice: "Cost: 3000 EGP",

    luxorTitle: "Luxor",
    luxorDesc: "The world's largest open-air museum featuring great pharaonic monuments.",
    luxorPrice: "Cost: 2500 EGP",

    aswanTitle: "Aswan",
    aswanDesc: "The magic of the Nile, stunning nature, and authentic Nubian history.",
    aswanPrice: "Cost: 2700 EGP",

    alexTitle: "Alexandria",
    alexDesc: "The bride of the Mediterranean, rich history and Alexander's landmarks.",
    alexPrice: "Cost: 2000 EGP",

    siwaTitle: "Siwa",
    siwaDesc: "An oasis of relaxation, sulfur springs, and desert safaris.",
    siwaPrice: "Cost: 4000 EGP",


    hubTitle: "Not sure where to start? Let us help! 🧭",
    hubDesc: "Try our quick picker tool or browse the most popular places this week.",
    randomBtnText: "🎲 Pick a Random Destination in Egypt!",
    trending1Title: "Sharm El Sheikh",
    trending1Sub: "Most requested this week",
    trending2Title: "Luxor",
    trending2Sub: "Top cultural destination",
   destReviewsTitle: "Traveler Stories",

   feedbacksSubtitle: "Discover what travelers say about their unforgettable journeys across Egypt's top spots.",
   fb1Title: "Sharm El Sheikh Beach Trips",
   fb1Desc: "The beach trips in Sharm El Sheikh were more than amazing! The clear water and coral reefs there are truly magical.",
   fb2Title: "Luxor Historical Wonders",
   fb2Desc: "The experience of visiting the historical monuments in Luxor captured my heart; the grandeur of pharaonic history there is irreplaceable.",
   
   whyTag: "Why Choose Trio Venture",
   whyTitle: "Your Gateway to Unforgettable Egyptian Adventures",
   whyDesc: "We bring you the finest destinations in Egypt with smart planning that ensures a comfortable and exciting journey, combining natural beauty with timeless history.",
   featItem1: "Handcrafted Egyptian Itineraries",
   featItem2: "Trusted Local Destinations & Hidden Gems",
   featItem3: "Seamless and Fast Trip Planning",
   whyBtn: "Start Your Journey",


   thankBadge: "We Value Your Trust",
   thankTitle: "Thank You for Trusting Trio Venture",
   thankDesc: "Our journey wouldn't be special without your precious trust and choosing us to be your companions in discovering the finest corners of Egypt. Your happiness is our primary success, and we always promise you unforgettable trips.",
   thankCardTitle: "To Every Traveler With Us",
   thankCardDesc: "\"Thank you for making every adventure a success story we cherish. You are not just travelers, you are the Trio Venture family.\"",
    thankSign: "- Trio Venture Team",
  },
  ar: {
    // Navbar
    navMain: "الرئيسية",
    navDestinations: "الوجهات",
    navTripPlanner: "مخطط الرحلات",
    btnLogin: "تسجيل الدخول",
    btnSignup: "إنشاء حساب",

    // Destinations Section
    destinationsTitle: "استكشف أجمل الوجهات السياحية",
    searchPlaceholder: "ابحث عن مكان (مثل شرم الشيخ، الأقصر...)...",
    filterAll: "الكل",
    filterBeach: "شاطئية",
    filterHistorical: "تاريخية",
    filterDesert: "صحراوية",

    // Cards Content
    sharmTitle: "شرم الشيخ",
    sharmDesc: "جنة الغوص والرياضات البحرية على ساحل البحر الأحمر.",
    sharmPrice: "التكلفة: 3500 جنيه",

    hurghadaTitle: "الغردقة",
    hurghadaDesc: "شواطئ رملية ساحرة ورحلات بحرية لا تعوض.",
    hurghadaPrice: "التكلفة: 3000 جنيه",

    luxorTitle: "الأقصر",
    luxorDesc: "أكبر متحف مفتوح في العالم يضم آثار الفراعنة العظماء.",
    luxorPrice: "التكلفة: 2500 جنيه",

    aswanTitle: "أسوان",
    aswanDesc: "سحر النيل والطبيعة الخلابة والتاريخ النوبي الأصيل.",
    aswanPrice: "التكلفة: 2700 جنيه",

    alexTitle: "الإسكندرية",
    alexDesc: "عروس البحر المتوسط، عبق التاريخ ومعالم الإسكندر الأكبر.",
    alexPrice: "التكلفة: 2000 جنيه",

    siwaTitle: "سيوة",
    siwaDesc: "واحة الاسترخاء، عيون المياه الكبريتية، والسفاري الصحراوي.",
    siwaPrice: "التكلفة: 4000 جنيه",
    hubTitle: "مش عارف تبدأ منين؟ دعنا نساعدك! 🧭",
    hubDesc: "جرب أداة الاختيار السريع أو تصفح الأماكن الأكثر طلباً هذا الأسبوع.",
    randomBtnText: "🎲 اختار لي وجهة عشوائية في مصر!",
    trending1Title: "شرم الشيخ",
    trending1Sub: "الأكثر طلباً هذا الأسبوع",
    trending2Title: "الأقصر",
    trending2Sub: "الوجهة الثقافية الأولى",
   destReviewsTitle: "قصص المسافرين",


   feedbacksSubtitle: "اكتشف ما يقوله المسافرون عن رحلاتهم التي لا تنسى عبر أفضل الوجهات في مصر.",
   fb1Title: "روعة الرحلات الشاطئية في شرم الشيخ",
   fb1Desc: "الرحلات الشاطئية في شرم الشيخ كانت أكثر من رائعة! المياه الصافية والشعاب المرجانية هناك ساحرة بمعنى الكلمة.",
   fb2Title: "عجائب الأقصر التاريخية",
   fb2Desc: "تجربة زيارة المعالم التاريخية في الأقصر خطفت قلبي، عظمة التاريخ الفرعوني هناك لا تعوض.",
 
   whyTag: "لماذا تختار Trio Venture",
   whyTitle: "بوابتك لخوض مغامرات مصرية لا تُنسى",
   whyDesc: "نحن نضع بين يديك أجمل الوجهات السياحية في مصر بتخطيط ذكي يضمن لك رحلة مريحة وممتعة، تجمع بين سحر الطبيعة وعراقة التاريخ.",
   featItem1: "مسارات سياحية مصرية مصممة بعناية",
   featItem2: "وجهات محلية موثوقة وأماكن مخفية ساحرة",
  featItem3: "تخطيط سهل وسريع لكل تفاصيل رحلتك",
   whyBtn: "ابدأ رحلتك الآن",
   thankBadge: "نعتز بثقتكم",
thankTitle: "شكراً لثقتكم في Trio Venture",
thankDesc: "رحلتنا ما كانت لتكون مميزة بدون ثقتكم الغالية واختياركم لنا لنكون رفقاءكم في استكشاف أجمل خبايا مصر. سعادتكم هي نجاحنا الأول، ونعدكم دائماً برحلات لا تُنسى.",
thankCardTitle: "لكل مسافر رافقنا",
thankCardDesc: "\"شكراً لأنكم جعلتم من كل مغامرة قصة نجاح نعتز بها. أنتم لستم مجرد مسافرين، بل أنتم عائلة Trio Venture.\"",
thankSign: "- فريق Trio Venture",


}
};

let currentLang = 'en';

// دالة تغيير اللغة (نفس منطق الهوم تماماً)
function switchLanguage(lang) {
  // 1. تحديث النصوص التي تحمل data-key
  const elements = document.querySelectorAll('[data-key]');
  elements.forEach(el => {
    const key = el.getAttribute('data-key');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  // 2. تحديث خانة البحث (Placeholder)
  const searchInput = document.getElementById('searchInput');
  if (searchInput && translations[lang]['searchPlaceholder']) {
    searchInput.placeholder = translations[lang]['searchPlaceholder'];
  }

  // 3. ضبط اتجاه الصفحة واللغة
  if (lang === 'ar') {
    document.documentElement.setAttribute('dir', 'rtl');
    document.documentElement.setAttribute('lang', 'ar');
  } else {
    document.documentElement.setAttribute('dir', 'ltr');
    document.documentElement.setAttribute('lang', 'en');
  }
}

document.addEventListener("DOMContentLoaded", function() {
  
  // ربط زر الـ Lang تماماً مثل الهوم
  const langButton = document.getElementById('langBtn');
  if (langButton) {
    langButton.addEventListener('click', () => {
      currentLang = currentLang === 'en' ? 'ar' : 'en';
      switchLanguage(currentLang);
      langButton.textContent = currentLang === 'en' ? 'AR' : 'EN';
    });
  }

  // كود الفلترة (تصفية البطاقات)
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.dest-card');

  filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
          filterBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const filterValue = btn.getAttribute('data-filter');

          cards.forEach(card => {
              if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                  card.style.display = 'block';
              } else {
                  card.style.display = 'none';
              }
          });
      });
  });

  // كود البحث الفوري
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
      searchInput.addEventListener('input', (e) => {
          const searchText = e.target.value.toLowerCase().trim();
          cards.forEach(card => {
              const title = card.querySelector('h3').textContent.toLowerCase();
              const desc = card.querySelector('p').textContent.toLowerCase();
              if (title.includes(searchText) || desc.includes(searchText)) {
                  card.style.display = 'block';
              } else {
                  card.style.display = 'none';
              }
          });
      });
  }

});


document.addEventListener("DOMContentLoaded", function() {
  const loginBtn = document.getElementById('loginBtn');
  const signupBtn = document.getElementById('signupBtn');
  const loginModal = document.getElementById('loginModal');
  const signupModal = document.getElementById('signupModal');
  const closeLogin = document.getElementById('closeLogin');
  const closeSignup = document.getElementById('closeSignup');
  const switchToSignup = document.getElementById('switchToSignup');
  const switchToLogin = document.getElementById('switchToLogin');

  if (loginBtn && loginModal) {
    loginBtn.addEventListener('click', () => loginModal.style.display = 'flex');
  }
  if (signupBtn && signupModal) {
    signupBtn.addEventListener('click', () => signupModal.style.display = 'flex');
  }
  if (closeLogin && loginModal) {
    closeLogin.addEventListener('click', () => loginModal.style.display = 'none');
  }
  if (closeSignup && signupModal) {
    closeSignup.addEventListener('click', () => signupModal.style.display = 'none');
  }
  if (switchToSignup && loginModal && signupModal) {
    switchToSignup.addEventListener('click', (e) => {
      e.preventDefault();
      loginModal.style.display = 'none';
      signupModal.style.display = 'flex';
    });
  }
  if (switchToLogin && loginModal && signupModal) {
    switchToLogin.addEventListener('click', (e) => {
      e.preventDefault();
      signupModal.style.display = 'none';
      loginModal.style.display = 'flex';
    });
  }

  // إغلاق النافذة عند الضغط في أي مكان خارجها
  window.addEventListener('click', (e) => {
    if (e.target === loginModal) loginModal.style.display = 'none';
    if (e.target === signupModal) signupModal.style.display = 'none';
  });
});



const randomBtn = document.getElementById('randomDestBtn');
if (randomBtn) {
  randomBtn.addEventListener('click', () => {
    const pages = [
      'city-details.html?city=sharm', 
      'city-details.html?city=hurghada', 
      'city-details.html?city=luxor', 
      'city-details.html?city=aswan', 
      'city-details.html?city=alex', 
      'city-details.html?city=siwa'
    ];
    const randomPage = pages[Math.floor(Math.random() * pages.length)];
    window.location.href = randomPage;
  });
}



// تفعيل الحركة مع التمرير (Scroll) صعوداً وهبوطاً
window.addEventListener('scroll', function() {
  const card1 = document.getElementById('trendCard1');
  const card2 = document.getElementById('trendCard2');
  
  if (!card1 || !card2) return;

  const position1 = card1.getBoundingClientRect().top;
  const screenPosition = window.innerHeight / 1.2;

  // إذا ظهرت البطاقات في الشاشة أثناء التمرير
  if (position1 < screenPosition) {
    card1.classList.add('show');
    card2.classList.add('show');
  } else {
    // لو طلعت لفوق خالص تختفي عشان تشتغل تاني لما تنزل
    card1.classList.remove('show');
    card2.classList.remove('show');
  }
});


window.addEventListener('scroll', function() {
  const gallerySection = document.querySelector('.creative-gallery-section');
  const items = document.querySelectorAll('.creative-gallery-item');
  
  if (!gallerySection) return;

  const sectionPosition = gallerySection.getBoundingClientRect().top;
  const screenPosition = window.innerHeight / 1.3;

  if (sectionPosition < screenPosition) {
    items.forEach(item => {
      item.classList.add('active');
    });
  }
});
// تفعيل وتشغيل الحركة عند التمرير لأعلى ولأسفل بانتظام
window.addEventListener('scroll', function() {
  const gallerySection = document.querySelector('.creative-gallery-section');
  const items = document.querySelectorAll('.creative-gallery-item');
  
  if (!gallerySection) return;

  const sectionPosition = gallerySection.getBoundingClientRect().top;
  const screenPosition = window.innerHeight / 1.2;

  // لو القسم ظهر على الشاشة (سواء نازلة أو طالعة)
  if (sectionPosition < screenPosition && sectionPosition > -gallerySection.offsetHeight) {
    items.forEach(item => {
      item.classList.add('active');
    });
  } else {
    // أول ما تخرجي بره القسم، الكلاس يتشيل عشان الحركة تتعد من جديد لو رجعتي تاني
    items.forEach(item => {
      item.classList.remove('active');
    });
  }
});






