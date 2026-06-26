const translations = {
  zh: {
    heroSubtitle: "數位體驗設計師 • 專注於互動、品牌與內容故事",
    heroTitle: "潘詠蓁",
    heroDescription: "畢業於北一女中，現就讀北醫藥學系，擅長視覺設計與溝通協作，展現優雅亞洲美感，讓每個網頁都充滿美麗與故事。",
    viewProfile: "探索更多",
    contactMe: "立即聯絡",
    heroBadge: "亞洲美感旅人",
    aboutLabel: "關於我",
    aboutTitle: "從設計到品牌，每一細節都不放過",
    missionTitle: "使命",
    missionText: "打造視覺流暢且具美感的互動介面，並透過溝通橋梁讓團隊與使用者之間產生共鳴。",
    backgroundTitle: "背景",
    backgroundText: "畢業於北一女中，目前就讀於北醫藥學系，對跨領域設計與科學應用有濃厚興趣。",
    skillsTitle: "技能",
    skill1: "品牌識別",
    skill2: "動態介面設計",
    skill3: "前端互動",
    skill4: "策略規劃",
    worksLabel: "事蹟",
    worksTitle: "重要專案與精彩瞬間",
    year2025: "2025",
    project1Title: "次世代智慧商務體驗",
    project1Text: "為全球 5 家品牌打造線上旗艦展館，融入 AR 試用、互動式購物與沉浸式品牌故事。",
    year2024: "2024",
    project2Title: "科技節情境式品牌重塑",
    project2Text: "協助國際科技展設計主視覺與互動講座網站，觀看時長提升 78%。",
    year2023: "2023",
    project3Title: "生活風格創作者合作",
    project3Text: "與知名創作者共同開發內容平台，將粉絲互動轉換成品牌社群活動。",
    galleryTitle1: "旅行筆記與創意靈感",
    galleryText1: "每次跨城市旅行都成為下一次作品視覺的靈感來源。",
    galleryTitle2: "夜間工作室概念",
    galleryText2: "以夜色為主題的品牌提案，結合冷光與自然材質，打造科技與溫度的平衡。",
    contactLabel: "聯絡我",
    contactTitle: "一起創造未來的數位體驗",
    contactEmailTitle: "電子郵件",
    contactPhoneTitle: "電 話",
    socialTitle: "社群",
    footerText: "© 2026 潘詠蓁。此為虛擬電子名片網站。"
  },
  en: {
    heroSubtitle: "Digital Experience Designer • Interaction, Brand & Story",
    heroTitle: "Sabrina Pan",
    heroDescription: "Graduated from Taipei First Girls High School and currently studying Pharmacy at TMU, skilled in visual design and communication to make every page feel beautiful and meaningful.",
    viewProfile: "Explore More",
    contactMe: "Contact Now",
    heroBadge: "Confident Asian Creator",
    aboutLabel: "About",
    aboutTitle: "Every detail matters—from design to brand expression",
    missionTitle: "Mission",
    missionText: "Build interfaces that tell stories and let users feel the brand at every touchpoint.",
    backgroundTitle: "Background",
    backgroundText: "A Taipei First Girls alum now studying Pharmacy at Taipei Medical University, passionate about interdisciplinary design and science.",
    skillsTitle: "Skills",
    skill1: "Brand Identity",
    skill2: "Motion UI",
    skill3: "Frontend Interaction",
    skill4: "Strategy",
    worksLabel: "Highlights",
    worksTitle: "Key projects and remarkable moments",
    year2025: "2025",
    project1Title: "Next-Gen Commerce Experience",
    project1Text: "Built flagship digital spaces for five brands with AR previews, interactive shopping, and immersive narrative design.",
    year2024: "2024",
    project2Title: "Tech Festival Brand Reboot",
    project2Text: "Designed hero visuals and event site for an international tech summit, boosting engagement by 78%.",
    year2023: "2023",
    project3Title: "Creator Lifestyle Collaboration",
    project3Text: "Co-created a content hub with a lifestyle creator to convert fan interaction into meaningful brand experiences.",
    galleryTitle1: "Travel Notes & Creative Sparks",
    galleryText1: "Every city trip becomes the next visual inspiration for a new digital story.",
    galleryTitle2: "Night Studio Concept",
    galleryText2: "A nocturnal brand concept that blends cool light with tactile, organic materials.",
    contactLabel: "Contact",
    contactTitle: "Let’s create the next digital experience together",
    contactEmailTitle: "Email",
    contactPhoneTitle: "Phone",
    socialTitle: "Social",
    footerText: "© 2026 Sabrina Pan. This is a fictional personal card website."
  }
};

const elements = document.querySelectorAll("[data-i18n]");
const langButton = document.querySelector(".toggle-lang");
const themeButton = document.querySelector(".toggle-theme");
const body = document.body;

let currentLang = localStorage.getItem("preferredLang") || "zh";
let currentTheme = localStorage.getItem("preferredTheme") || "light";

function updateLanguage(lang) {
  currentLang = lang;
  elements.forEach((el) => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
  langButton.textContent = lang === "zh" ? "EN" : "中文";
  localStorage.setItem("preferredLang", lang);
}

function updateTheme(theme) {
  currentTheme = theme;
  body.classList.toggle("dark", theme === "dark");
  body.classList.toggle("light", theme === "light");
  themeButton.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("preferredTheme", theme);
}

langButton.addEventListener("click", () => {
  updateLanguage(currentLang === "zh" ? "en" : "zh");
});

themeButton.addEventListener("click", () => {
  updateTheme(currentTheme === "light" ? "dark" : "light");
});

updateLanguage(currentLang);
updateTheme(currentTheme);

window.addEventListener("load", () => {
  if (typeof gsap !== "undefined" && gsap.registerPlugin) {
    gsap.registerPlugin(ScrollTrigger);
  }

  const intro = gsap.timeline({ defaults: { ease: "power3.out", duration: 1 } });
  intro.from(".topbar", { y: -36, opacity: 0 })
    .from(".hero-copy .eyebrow", { x: -28, opacity: 0 }, "-=0.7")
    .from(".hero-copy h1", { y: 20, opacity: 0 }, "-=0.6")
    .from(".hero-copy p", { y: 20, opacity: 0, stagger: 0.12 }, "-=0.6")
    .from(".btn", { y: 20, opacity: 0, stagger: 0.12 }, "-=0.7")
    .from(".hero-visual", { scale: 0.92, opacity: 0 }, "-=1");

  gsap.utils.toArray(".section").forEach((section) => {
    gsap.from(section, {
      scrollTrigger: {
        trigger: section,
        start: "top 82%",
      },
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power4.out",
      stagger: 0.2,
    });
  });

  gsap.utils.toArray(".timeline-item").forEach((item, index) => {
    gsap.from(item, {
      scrollTrigger: {
        trigger: item,
        start: "top 90%",
      },
      x: index % 2 === 0 ? -40 : 40,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
    });
  });
});
