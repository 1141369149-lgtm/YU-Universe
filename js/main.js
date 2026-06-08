const translations = {
  zh: {
    navHome: "首页",
    navAbout: "关于我",
    navMoments: "生活与灵感碎片",
    navLife: "生活",
    navInspiration: "灵感",
    navVideos: "视频作品",
    navMars: "火星",
    navContact: "联系",
    langButton: "EN",
    themeButton: "☾",
    heroSubtitle: "生活 · 影像 · 音乐 · 美好",
    heroPrimary: "看生活碎片",
    heroSecondary: "查看视频",
    aboutTitle: "关于我",
    momentsTitle: "生活与灵感碎片",
    videosTitle: "视频作品",
    marsTitle: "火星",
    happinessTitle: "美好清单",
    contactTitle: "联系我",
    photosEntry: "照片墙入口",
    articlesEntry: "公众号文章入口",
    videosEntry: "进入视频作品",
    marsEntry: "进入火星板块",
    backHome: "← 返回首页",
    pagePhotos: "生活照片",
    pageArticles: "公众号文章",
    pageVideos: "视频作品",
    pageMars: "火星",
    featuredVideos: "重点视频",
    moreVideos: "更多视频",
    originalArticle: "公众号原文",
    footer: "把小小的闪光留在这里。",
  },
  en: {
    navHome: "Home",
    navAbout: "About",
    navMoments: "Moments & Inspirations",
    navLife: "Life",
    navInspiration: "Inspiration",
    navVideos: "Videos",
    navMars: "Mars",
    navContact: "Contact",
    langButton: "中",
    themeButton: "☾",
    heroSubtitle: "Life · Video · Music · Moments",
    heroPrimary: "Explore Photos",
    heroSecondary: "View Videos",
    aboutTitle: "About",
    momentsTitle: "Moments & Inspirations",
    videosTitle: "Videos",
    marsTitle: "Mars",
    happinessTitle: "My Little Happiness",
    contactTitle: "Contact",
    photosEntry: "Photo Wall",
    articlesEntry: "Articles",
    videosEntry: "Enter Videos",
    marsEntry: "Enter Mars",
    backHome: "← Back Home",
    pagePhotos: "Photos",
    pageArticles: "Articles",
    pageVideos: "Videos",
    pageMars: "Mars",
    featuredVideos: "Featured Videos",
    moreVideos: "More Videos",
    originalArticle: "Original Article",
    footer: "Keeping the little sparks here.",
  },
};

const getLang = () => localStorage.getItem("yu-lang") || "zh";
const setLang = (lang) => localStorage.setItem("yu-lang", lang);
const getTheme = () => localStorage.getItem("yu-theme") || "light";
const setTheme = (theme) => localStorage.setItem("yu-theme", theme);

function applyLanguage(lang) {
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (translations[lang][key]) node.textContent = translations[lang][key];
  });
  document.querySelectorAll("[data-zh][data-en]").forEach((node) => {
    node.textContent = node.dataset[lang];
  });
  document.querySelectorAll("[data-title-zh][data-title-en]").forEach((node) => {
    node.setAttribute("title", node.dataset[`title${lang === "zh" ? "Zh" : "En"}`]);
  });
}

function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  const button = document.querySelector("[data-theme-toggle]");
  if (button) button.textContent = theme === "dark" ? "☼" : "☾";
}

function setupImages() {
  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", () => {
      img.classList.add("image-fallback");
      img.removeAttribute("src");
      img.alt = img.alt || "image placeholder";
    });
  });
}

function setupNav() {
  const menuButton = document.querySelector("[data-menu-toggle]");
  const links = document.querySelector(".nav-links");
  if (menuButton && links) {
    menuButton.addEventListener("click", () => links.classList.toggle("is-open"));
  }

  document.querySelector("[data-lang-toggle]")?.addEventListener("click", () => {
    const next = getLang() === "zh" ? "en" : "zh";
    setLang(next);
    applyLanguage(next);
  });

  document.querySelector("[data-theme-toggle]")?.addEventListener("click", () => {
    const next = getTheme() === "dark" ? "light" : "dark";
    setTheme(next);
    applyTheme(next);
  });
}

function setupProfileLightbox() {
  const lightbox = document.querySelector("[data-lightbox]");
  const lightboxImg = document.querySelector(".lightbox-img");
  const closeButton = document.querySelector(".lightbox-close");
  const photos = document.querySelectorAll(".profile-photo");

  if (!lightbox || !lightboxImg || photos.length === 0) return;

  const close = () => {
    lightbox.hidden = true;
    lightboxImg.removeAttribute("src");
    lightboxImg.alt = "";
  };

  photos.forEach((photo) => {
    photo.addEventListener("click", () => {
      const img = photo.querySelector("img");
      const src = photo.dataset.full || img?.getAttribute("src");
      if (!src) return;
      lightboxImg.src = src;
      lightboxImg.alt = img?.alt || "YU profile photo";
      lightbox.hidden = false;
    });
  });

  closeButton?.addEventListener("click", close);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) close();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(getTheme());
  applyLanguage(getLang());
  setupImages();
  setupNav();
  setupProfileLightbox();
});
