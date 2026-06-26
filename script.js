const translations = {
  zh: {
    brand: "李一亨",
    navAbout: "關於",
    navFocus: "學習方向",
    navContact: "聯絡",
    heroEyebrow: "台北醫學大學 · 公共衛生學系 · 大一新生",
    heroName: "李一亨",
    heroTitle: "用科學理解健康，用行動照顧人群。",
    heroDesc: "我正在公共衛生的起點學習流行病學、健康促進與資料分析，希望把課堂知識轉化為更乾淨、更安全、更友善的生活環境。",
    ctaContact: "聯絡我",
    ctaExplore: "查看學習方向",
    cardLabel: "Student Health Profile",
    dashMajor: "主修",
    dashMajorValue: "公共衛生",
    dashGrade: "年級",
    dashGradeValue: "大一",
    dashGoal: "關注",
    dashGoalValue: "健康促進",
    tag1: "流行病學",
    tag2: "健康促進",
    tag3: "環境衛生",
    tag4: "資料分析",
    tag5: "社區關懷",
    aboutEyebrow: "關於我",
    aboutTitle: "一位正在建立公衛視角的新鮮人。",
    aboutCard1Title: "對健康不只看個人",
    aboutCard1Body: "我關心疾病如何被生活環境、教育資源、飲食習慣與社會支持影響，期待學會用系統性的方式理解健康。",
    aboutCard2Title: "喜歡把資料說清楚",
    aboutCard2Body: "目前正在培養統計與資料視覺化能力，希望未來能把研究結果轉成一般人也能理解的資訊。",
    aboutCard3Title: "從校園開始實踐",
    aboutCard3Body: "想參與健康宣導、社區服務與校園衛生議題，從身邊的小觀察累積真正有用的行動經驗。",
    workEyebrow: "學習方向",
    workTitle: "大一開始，我想把基礎打乾淨。",
    work1Title: "流行病學入門",
    work1Body: "學習如何觀察疾病分布、判讀風險因子，理解健康事件背後的族群脈絡。",
    work2Title: "健康促進與衛教",
    work2Body: "練習把專業知識轉換成清楚、友善、可執行的宣導內容，讓健康資訊更容易被使用。",
    work3Title: "資料整理與視覺化",
    work3Body: "從表格、問卷與公開資料開始，建立整理、分析與呈現公共衛生議題的能力。",
    stat1: "大一新生",
    stat2: "學習主軸",
    stat3: "想探索的公衛議題",
    stat4: "保持好奇心",
    contactEyebrow: "聯絡我",
    contactTitle: "歡迎一起聊聊校園、公衛與健康生活。",
    contactBody: "如果你也對公共衛生、資料分析、健康宣導或台北醫學大學的新鮮人生活感興趣，歡迎與我交流。",
    footer: "© 2026 李一亨。台北醫學大學公共衛生學系大一新生電子名片。"
  },
  en: {
    brand: "Yi-Heng Li",
    navAbout: "About",
    navFocus: "Focus",
    navContact: "Contact",
    heroEyebrow: "Taipei Medical University · Public Health · First-Year Student",
    heroName: "Yi-Heng Li",
    heroTitle: "Understanding health through science, caring for people through action.",
    heroDesc: "I am beginning my public health journey through epidemiology, health promotion, and data analysis, hoping to turn classroom knowledge into cleaner, safer, and kinder living environments.",
    ctaContact: "Contact Me",
    ctaExplore: "View Focus",
    cardLabel: "Student Health Profile",
    dashMajor: "Major",
    dashMajorValue: "Public Health",
    dashGrade: "Year",
    dashGradeValue: "Freshman",
    dashGoal: "Focus",
    dashGoalValue: "Health Promotion",
    tag1: "Epidemiology",
    tag2: "Health Promotion",
    tag3: "Environmental Health",
    tag4: "Data Analysis",
    tag5: "Community Care",
    aboutEyebrow: "About",
    aboutTitle: "A freshman building a public health perspective.",
    aboutCard1Title: "Health Beyond Individuals",
    aboutCard1Body: "I care about how environments, education, diet, and social support shape health, and I want to understand health through systems thinking.",
    aboutCard2Title: "Making Data Clear",
    aboutCard2Body: "I am developing statistics and visualization skills so research findings can become information that everyday people can understand.",
    aboutCard3Title: "Practicing on Campus",
    aboutCard3Body: "I hope to join health education, community service, and campus hygiene projects, turning small observations into useful action.",
    workEyebrow: "Learning Focus",
    workTitle: "Starting freshman year with clean foundations.",
    work1Title: "Introduction to Epidemiology",
    work1Body: "Learning to observe disease distribution, read risk factors, and understand the population context behind health events.",
    work2Title: "Health Promotion and Education",
    work2Body: "Practicing how to translate professional knowledge into clear, friendly, and actionable health communication.",
    work3Title: "Data Organization and Visualization",
    work3Body: "Starting with tables, surveys, and open data to build the ability to analyze and present public health issues.",
    stat1: "Freshman Year",
    stat2: "Learning Pillars",
    stat3: "Public Health Topics",
    stat4: "Curiosity Level",
    contactEyebrow: "Contact",
    contactTitle: "Let's talk about campus, public health, and healthy living.",
    contactBody: "If you are also interested in public health, data analysis, health education, or freshman life at Taipei Medical University, feel free to connect.",
    footer: "© 2026 Yi-Heng Li. First-year Public Health student at Taipei Medical University."
  }
};

const state = {
  lang: localStorage.getItem("lang") || "zh",
  theme: localStorage.getItem("theme") || "light"
};

function applyTheme() {
  document.body.classList.toggle("dark", state.theme === "dark");
  localStorage.setItem("theme", state.theme);
}

function applyLanguage() {
  document.documentElement.lang = state.lang === "zh" ? "zh-Hant" : "en";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = translations[state.lang][key] || element.textContent;
  });
  document.getElementById("langToggle").textContent = state.lang === "zh" ? "EN" : "中";
  localStorage.setItem("lang", state.lang);
}

function animateLanguageSwap() {
  const nodes = document.querySelectorAll("[data-i18n]");
  if (!window.gsap) {
    applyLanguage();
    return;
  }
  gsap.to(nodes, {
    y: -6,
    opacity: 0,
    duration: 0.14,
    stagger: 0.004,
    onComplete: () => {
      applyLanguage();
      gsap.fromTo(nodes, { y: 6, opacity: 0 }, { y: 0, opacity: 1, duration: 0.24, stagger: 0.005, ease: "power2.out" });
    }
  });
}

function initGsap() {
  if (!window.gsap) {
    document.querySelectorAll(".reveal").forEach((el) => {
      el.style.opacity = 1;
      el.style.transform = "none";
    });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  gsap.utils.toArray(".reveal").forEach((el, index) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      delay: index < 6 ? index * 0.06 : 0,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        once: true
      }
    });
  });

  gsap.to(".health-card", {
    y: -12,
    rotateY: 5,
    duration: 4,
    yoyo: true,
    repeat: -1,
    ease: "sine.inOut"
  });

  gsap.to(".floating-chip", {
    y: -16,
    duration: 2.8,
    stagger: 0.4,
    yoyo: true,
    repeat: -1,
    ease: "sine.inOut"
  });

  gsap.utils.toArray(".stat strong").forEach((counter) => {
    const target = Number(counter.dataset.count);
    ScrollTrigger.create({
      trigger: counter,
      start: "top 88%",
      once: true,
      onEnter: () => {
        gsap.fromTo(counter, { textContent: 0 }, {
          textContent: target,
          duration: 1.4,
          ease: "power3.out",
          snap: { textContent: 1 },
          onUpdate: () => counter.textContent = Math.round(counter.textContent)
        });
      }
    });
  });
}

function initMagneticButtons() {
  if (!window.gsap) return;
  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("mousemove", (event) => {
      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      gsap.to(el, { x: x * 0.1, y: y * 0.1, duration: 0.24, ease: "power2.out" });
    });
    el.addEventListener("mouseleave", () => gsap.to(el, { x: 0, y: 0, duration: 0.45, ease: "elastic.out(1, 0.45)" }));
  });

  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      gsap.to(card, { rotateY: x * 4, rotateX: y * -4, duration: 0.25, ease: "power2.out" });
    });
    card.addEventListener("mouseleave", () => gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.45, ease: "power2.out" }));
  });
}

function initParticles() {
  const canvas = document.getElementById("particleCanvas");
  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let particles = [];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(56, Math.max(26, Math.floor(width / 26)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.2 + 0.8,
      vx: (Math.random() - 0.5) * 0.26,
      vy: (Math.random() - 0.5) * 0.26
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((p, index) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10;
      if (p.y > height + 10) p.y = -10;

      ctx.beginPath();
      ctx.fillStyle = document.body.classList.contains("dark") ? "rgba(94, 234, 212, 0.42)" : "rgba(20, 184, 166, 0.26)";
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();

      for (let j = index + 1; j < particles.length; j++) {
        const other = particles[j];
        const distance = Math.hypot(p.x - other.x, p.y - other.y);
        if (distance < 96) {
          ctx.strokeStyle = `rgba(14, 165, 233, ${(1 - distance / 96) * 0.12})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(other.x, other.y);
          ctx.stroke();
        }
      }
    });
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
}

document.getElementById("themeToggle").addEventListener("click", () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  applyTheme();
  if (window.gsap) gsap.fromTo("body", { filter: "brightness(1.08)" }, { filter: "brightness(1)", duration: 0.45, ease: "power2.out" });
});

document.getElementById("langToggle").addEventListener("click", () => {
  state.lang = state.lang === "zh" ? "en" : "zh";
  animateLanguageSwap();
});

applyTheme();
applyLanguage();
window.addEventListener("load", () => {
  initGsap();
  initMagneticButtons();
  initParticles();
});
