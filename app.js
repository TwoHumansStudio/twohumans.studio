(() => {
  const I18N = {
    en: {
      pageTitle: "TwoHumans Studio",
      pageDesc: "Games and tools, built with AI. Two humans: Orange (CEO) and Lin (CTO). Everyone else is on a monthly subscription.",
      "brand.name": "TwoHumans Studio",
      "nav.works": "Works",
      "nav.studio": "Studio",
      "nav.links": "Links",
      "hero.title": "TwoHumans Studio",
      "hero.lead": "Games and tools, built with AI.",
      "hero.sub": "Two humans on staff, Orange (CEO) and Lin (CTO). Everyone else is on a monthly subscription.",
      "hero.ctaPrimary": "Play BALLISTIC GP",
      "hero.ctaSecondary": "View game",
      "works.heading": "Works",
      "game.tab.cover": "Key Art",
      "game.tab.sunport": "Sunlit Harbor",
      "game.tab.canyon": "Ember Canyon",
      "game.tab.aurora": "Aurora Lake",
      "game.tab.clip": "Gameplay",
      "game.cap.cover": "3D marble racing in the browser.",
      "game.cap.sunport": "Sunlit Harbor — pink spring walls into the cannon.",
      "game.cap.canyon": "Ember Canyon — dive into the bends.",
      "game.cap.aurora": "Aurora Lake — low-grip ice, tight inside lines.",
      "game.cap.clip": "Ten seconds on the track.",
      "game.tag.genre": "3D Marble Racing",
      "game.tag.free": "Free to Play",
      "game.title": "BALLISTIC GP",
      "game.subtitle": "弹射狂飙",
      "game.hook": "You’ve seen marble races. Now you’re the marble.",
      "game.desc": "Pick a marble, fire out of a cannon and use your special ability to pass your friends before the third lap ends.",
      "game.stat1.label": "Roster",
      "game.stat1.val": "15 Marbles",
      "game.stat2.label": "Courses",
      "game.stat2.val": "3 Tracks",
      "game.stat3.label": "Players",
      "game.stat3.val": "Up to 12",
      "game.cta.web": "Play in browser",
      "studio.heading": "Studio",
      "studio.statement": "Small team. High bar.",
      "studio.detail": "We love watching marble races. We wanted to steer one of those marbles ourselves, so we made BALLISTIC GP.",
      "roster.orange.name": "Orange",
      "roster.orange.focus": "Product & Direction",
      "roster.lin.name": "Lin",
      "roster.lin.focus": "Engineering & Design",
      "roster.ai.name": "Rest of Team",
      "roster.ai.focus": "Monthly subscription",
      "find.heading": "Links",
      "find.xhsName": "RedNote",
      "find.douyin": "Douyin",
      "hero.alt": "Orange and Lin working at a lamp-lit studio desk",
      "studio.alt": "Orange and Lin",
      "nav.label": "Primary",
      "nav.language": "Language",
      "game.media": "BALLISTIC GP media",
    },
    zh: {
      pageTitle: "两只人类工作室 — TwoHumans Studio",
      pageDesc: "用 AI 做一些好玩、实用的产品。现有两只人类，CEO 橙子和 CTO 林工。其他成员按月续费。",
      "brand.name": "两只人类工作室",
      "nav.works": "作品",
      "nav.studio": "工作室",
      "nav.links": "关注我们",
      "hero.title": "两只人类工作室",
      "hero.lead": "用 AI 做一些好玩、实用的产品。",
      "hero.sub": "现有两只人类，CEO 橙子和 CTO 林工。\n其他成员按月续费。",
      "hero.ctaPrimary": "玩《弹射狂飙》",
      "hero.ctaSecondary": "游戏介绍",
      "works.heading": "作品",
      "game.tab.cover": "主视觉",
      "game.tab.sunport": "晴湾港",
      "game.tab.canyon": "赤岩峡谷",
      "game.tab.aurora": "极光冰湖",
      "game.tab.clip": "实机片段",
      "game.cap.cover": "打开浏览器即玩的 3D 弹珠竞速。",
      "game.cap.sunport": "晴湾港 — 借粉色弹簧墙变向，直冲炮口。",
      "game.cap.canyon": "赤岩峡谷 — 沿着山坡俯冲入弯。",
      "game.cap.aurora": "极光冰湖 — 低抓地力冰面，抢占内线。",
      "game.cap.clip": "10 秒实机片段。",
      "game.tag.genre": "3D 弹珠竞速",
      "game.tag.free": "免费即玩",
      "game.title": "弹射狂飙",
      "game.subtitle": "BALLISTIC GP",
      "game.hook": "看过弹珠比赛吧？这回你就是那颗弹珠。",
      "game.desc": "选一颗会放技能的弹珠，和朋友一起跑三圈。抢着钻进发射炮，冲出炮口，再用钩锁把前面的朋友拉回来。",
      "game.stat1.label": "球手",
      "game.stat1.val": "15 颗",
      "game.stat2.label": "赛道",
      "game.stat2.val": "3 条",
      "game.stat3.label": "联机",
      "game.stat3.val": "最多 12 人",
      "game.cta.web": "直接试玩",
      "studio.heading": "工作室",
      "studio.statement": "小团队，只做拿得出手的东西。",
      "studio.detail": "我们特别喜欢看弹珠竞速比赛。看着看着就想，要是能自己控制其中一颗就好了。于是就有了《弹射狂飙》。",
      "roster.orange.name": "橙子",
      "roster.orange.focus": "产品与审美",
      "roster.lin.name": "林工",
      "roster.lin.focus": "工程与设计",
      "roster.ai.name": "其他成员",
      "roster.ai.focus": "按月续费",
      "find.heading": "关注我们",
      "find.xhsName": "小红书",
      "find.douyin": "抖音",
      "hero.alt": "橙子举着捕虫网，瓢虫却停在林工的眼镜上。",
      "studio.alt": "橙子和林工",
      "nav.label": "主导航",
      "nav.language": "语言",
      "game.media": "弹射狂飙截图和实机片段",
    },
  };

  const MEDIA_ITEMS = {
    cover: { type: "image", src: "assets/images/ballistic-cover.webp", captionKey: "game.cap.cover" },
    sunport: { type: "image", src: "assets/images/track-sunport.webp", captionKey: "game.cap.sunport" },
    canyon: { type: "image", src: "assets/images/track-canyon.webp", captionKey: "game.cap.canyon" },
    aurora: { type: "image", src: "assets/images/track-aurora.webp", captionKey: "game.cap.aurora" },
    clip: { type: "video", captionKey: "game.cap.clip" },
  };

  let currentLang = "en";
  let currentMedia = "cover";

  const langButtons = document.querySelectorAll(".lang-btn");
  const stageImage = document.getElementById("stage-image");
  const stageVideo = document.getElementById("stage-video");
  const stageCaption = document.getElementById("stage-caption");
  const mediaTabs = document.querySelectorAll(".media-tab");
  const stageLink = document.getElementById("stage-link");

  function detectInitialLang() {
    try {
      const saved = localStorage.getItem("twohumans_lang");
      if (saved === "en" || saved === "zh") return saved;
    } catch (_) {}
    return (navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en";
  }

  function applyLang(lang) {
    currentLang = lang === "zh" ? "zh" : "en";
    const dict = I18N[currentLang];

    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
    document.title = dict.pageTitle;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", dict.pageDesc);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-alt]").forEach(el => el.alt = dict[el.dataset.alt]);
    document.querySelectorAll("[data-label]").forEach(el => el.setAttribute("aria-label", dict[el.dataset.label]));
    langButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.lang === currentLang ? "true" : "false");
    });

    updateCaption();
  }

  function updateCaption() {
    const item = MEDIA_ITEMS[currentMedia];
    if (!item || !stageCaption) return;
    stageCaption.textContent = I18N[currentLang][item.captionKey];
    stageImage.alt = I18N[currentLang]["game.title"] + " · " + stageCaption.textContent;
  }

  function selectMedia(key) {
    const item = MEDIA_ITEMS[key];
    if (!item) return;
    currentMedia = key;

    mediaTabs.forEach((tab) => {
      const active = tab.dataset.media === key;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-pressed", active ? "true" : "false");
    });

    if (item.type === "video") {
      stageLink.hidden = true;
      stageVideo.hidden = false;
      stageVideo.play().catch(() => {});
    } else {
      stageVideo.pause();
      stageVideo.hidden = true;
      stageLink.hidden = false;
      if (stageImage.getAttribute("src") !== item.src) {
        stageImage.classList.add("is-fading");
        stageImage.src = item.src;
        stageImage.onload = () => stageImage.classList.remove("is-fading");
        setTimeout(() => stageImage.classList.remove("is-fading"), 220);
      }
    }
    updateCaption();
  }

  mediaTabs.forEach(tab => tab.addEventListener("click", () => selectMedia(tab.dataset.media)));
  langButtons.forEach(btn => btn.addEventListener("click", () => {
    applyLang(btn.dataset.lang);
    try {
      localStorage.setItem("twohumans_lang", currentLang);
    } catch (_) {}
  }));

  applyLang(detectInitialLang());
})();
