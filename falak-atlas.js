/* ===== JAVASCRIPT BLOCK 1 ===== */
(function () {
  "use strict";

  const root = document.getElementById("nawasa-space");
  if (!root || root.dataset.started === "1") return;
  root.dataset.started = "1";

  /* The forum-wide RSS remains the default source until a section is chosen. */
  /* موجز Forumotion الأصلي من نفس نطاق الصفحة، بلا أي وسيط خارجي. */
  const forumOrigin = window.location.origin;
  const mainFeedUrl = new URL("/feed/?type=atom", forumOrigin).toString();
  let activeFeedUrl = mainFeedUrl;
  let activeSection = null;
  let feedRequestSerial = 0;
  const $ = (id) => root.querySelector("#" + id) || document.getElementById(id);
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const modal = $("nsModal");
  const modalOriginParent = modal ? modal.parentNode : null;
  const modalPlaceholder = modalOriginParent ? document.createComment("nsModal-home-anchor") : null;
  if (modalOriginParent && modalPlaceholder) modalOriginParent.insertBefore(modalPlaceholder, modal);
  let modalCloseTimer = 0;
  let bodyOverflowBeforeModal = "";
  let readerScrollY = 0;
  let readerScrollX = 0;
  let modalSession = 0;
  function portalReaderToBody() {
    if (modal && document.body && modal.parentNode !== document.body) document.body.appendChild(modal);
  }
  function restoreReaderHome() {
    if (modal && modalPlaceholder && modalPlaceholder.parentNode && modal.parentNode !== modalPlaceholder.parentNode) {
      modalPlaceholder.parentNode.insertBefore(modal, modalPlaceholder.nextSibling);
    }
  }
  const globe = $("nsGlobe");
  const globeTitles = $("nsGlobeTitles");
  const mapStrip = globe ? globe.querySelector(".ns-globe-map svg") : null;
  const continentLayer = $("nsContinents");
  const continentPanel = $("nsContinentPanel");
  const globeShell = root.querySelector(".ns-globe-shell");
  const letterLayer = $("nsLetters");
  const formedHeadlines = $("nsFormedHeadlines");
  let currentItem = null;
  let lastFocusedElement = null;
  let globeAnimationFrame = 0;
  let globeTags = [];
  let globePoints = [];
  let previousGlobeFrame = 0;
  let globeYaw = 0;
  let globePitch = 0;
  let globePausedAngle = 0;
  let globeAutoPaused = false;
  let globeDrag = null;
  let activeContinent = null;
  let continentHideTimer = 0;
  let headlineTimer = 0;
  let headlineBuildTimer = 0;
  let headlineItems = [];
  let headlineIndex = 0;

  /* Dense 3D character orbits around the globe. */
  function createFloatingLetters() {
    if (!letterLayer || letterLayer.childElementCount) return;
    const alphabet = Array.from("ابتثجحخدذرزسشصضطظعغفقكلمنهوي");
    const colors = ["#13845f", "#4caa81", "#9acdad", "#b99a62", "#267c79", "#d0b879"];
    const atlasWidth = root.clientWidth || window.innerWidth || 1024;
    const compact = atlasWidth <= 700;
    const count = atlasWidth <= 430 ? 18 : compact ? 28 : atlasWidth <= 1050 ? 42 : 60;

    for (let i = 0; i < count; i += 1) {
      const letter = document.createElement("span");
      letter.className = "ns-floating-letter";
      letter.textContent = alphabet[Math.floor(Math.random() * alphabet.length)];
      letter.style.setProperty("--letter-size", (compact ? 12 + Math.random() * 17 : 14 + Math.random() * 24) + "px");
      letter.style.setProperty("--letter-color", colors[i % colors.length]);
      letter.style.setProperty("--orbit-radius", (compact ? 168 + Math.random() * 105 : 205 + Math.random() * 190) + "px");
      letter.style.setProperty("--orbit-y", (Math.random() * 250 - 125) + "px");
      letter.style.setProperty("--orbit-tilt", (Math.random() * 115 - 57) + "deg");
      letter.style.setProperty("--duration", (13 + Math.random() * 22) + "s");
      letter.style.setProperty("--delay", (-Math.random() * 32) + "s");
      letterLayer.appendChild(letter);
    }
  }

  /* Make the latest titles sit on the visible hemisphere and orbit with the globe. */
  function makeGlobePoints(count) {
    const points = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i += 1) {
      const y = 1 - (2 * (i + 0.5)) / count;
      const radius = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      points.push({ x: Math.cos(theta) * radius, y, z: Math.sin(theta) * radius });
    }
    return points;
  }

  function updateGlobe(time) {
    if (!globe) return;
    const autoAngle = reduceMotion ? 0 : time * 0.000075;
    const angle = globeAutoPaused ? globePausedAngle : autoAngle + globeYaw;
    const pitch = globePitch;
    const size = globe.clientWidth || 340;
    const radius = size * 0.385;
    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);

    globeTags.forEach((tag, index) => {
      const point = globePoints[index];
      if (!point) return;
      const xYaw = point.x * cosA + point.z * sinA;
      const zYaw = -point.x * sinA + point.z * cosA;
      const y = point.y * cosP - zYaw * sinP;
      const z = point.y * sinP + zYaw * cosP;
      const depth = (z + 1) / 2;
      const visible = z > -0.18;
      const scale = 0.66 + depth * 0.45;
      const opacity = Math.max(0, Math.min(1, (z + 0.23) * 2.35));

      tag.style.setProperty("--x", (xYaw * radius) + "px");
      tag.style.setProperty("--y", (-y * radius) + "px");
      tag.style.setProperty("--z", (Math.max(0, z) * 22) + "px");
      tag.style.setProperty("--scale", scale.toFixed(3));
      tag.style.setProperty("--yaw", (Math.asin(Math.max(-1, Math.min(1, xYaw))) * 13) + "deg");
      tag.style.opacity = opacity.toFixed(3);
      tag.style.zIndex = String(20 + Math.round(depth * 100));
      tag.style.visibility = visible ? "visible" : "hidden";
      tag.style.pointerEvents = visible && opacity > 0.3 ? "auto" : "none";
    });

    if (continentLayer) {
      continentLayer.querySelectorAll(".ns-continent-hotspot").forEach((hotspot) => {
        const baseX = (parseFloat(hotspot.dataset.baseX || "50") - 50) / 43;
        const baseY = (50 - parseFloat(hotspot.dataset.baseY || "50")) / 43;
        const length = Math.hypot(baseX, baseY);
        const nx = length > .94 ? baseX * (.94 / length) : baseX;
        const ny = length > .94 ? baseY * (.94 / length) : baseY;
        const nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));
        const xYaw = nx * cosA + nz * sinA;
        const zYaw = -nx * sinA + nz * cosA;
        const y = ny * cosP - zYaw * sinP;
        const z = ny * sinP + zYaw * cosP;
        const opacity = Math.max(0, Math.min(1, (z + .18) * 2.15));
        hotspot.style.left = (50 + xYaw * 43) + "%";
        hotspot.style.top = (50 - y * 43) + "%";
        hotspot.style.opacity = opacity.toFixed(2);
        hotspot.style.visibility = z > -.08 ? "visible" : "hidden";
        hotspot.style.pointerEvents = z > -.08 && opacity > .22 ? "auto" : "none";
      });
    }

    if (mapStrip) {
      const turns = ((angle / (Math.PI * 2)) % 1 + 1) % 1;
      mapStrip.style.transform = "translateX(" + (-turns * 50).toFixed(3) + "%)";
    }
  }

  function animateGlobe(time) {
    if (!globe) return;
    if (time - previousGlobeFrame > 30 || reduceMotion) {
      updateGlobe(time);
      previousGlobeFrame = time;
    }
    if (!reduceMotion) globeAnimationFrame = window.requestAnimationFrame(animateGlobe);
  }

  function renderGlobeTitles(items) {
    if (!globeTitles) return;
    globeTitles.replaceChildren();
    globeTags = [];
    const titles = (items || []).slice(0, 16);

    titles.forEach((item) => {
      const tag = document.createElement("button");
      tag.type = "button";
      tag.className = "ns-globe-tag";
      tag.textContent = item.title || "موضوع من المنتدى";
      tag.dir = "rtl";
      tag.lang = "ar";
      tag.title = item.title || "قراءة الموضوع";
      tag.dataset.feedUrl = activeFeedUrl;
      if (activeSection) tag.dataset.sectionUrl = activeSection.url;
      tag.setAttribute("aria-label", "قراءة: " + (item.title || "موضوع من المنتدى"));
      tag.addEventListener("click", () => openArticle(item));
      globeTitles.appendChild(tag);
      globeTags.push(tag);
    });

    globePoints = makeGlobePoints(globeTags.length);
    if (globeAnimationFrame) window.cancelAnimationFrame(globeAnimationFrame);
    updateGlobe(performance.now());
    if (!reduceMotion) globeAnimationFrame = window.requestAnimationFrame(animateGlobe);
  }

  /* Assemble complete Arabic words, never isolate individual joining letters. */
  function showFormedHeadline(item, index, total) {
    if (!formedHeadlines) return;
    if (headlineBuildTimer) window.clearTimeout(headlineBuildTimer);
    formedHeadlines.replaceChildren();

    // Remove stray directional control marks sometimes embedded in RSS titles.
    // They can force otherwise-correct Arabic phrases to render in reverse order.
    const titleText = String(item && item.title ? item.title : "حكاية جديدة من منتدى نوّاسة البحر")
      .replace(/[\u200E\u200F\u202A-\u202E\u2066-\u2069]/gu, "")
      .replace(/\s+/gu, " ")
      .normalize("NFC")
      .trim();

    const title = document.createElement("div");
    title.className = "ns-formed-title";
    title.dataset.feedUrl = activeFeedUrl;
    if (activeSection) title.dataset.sectionUrl = activeSection.url;
    title.setAttribute("dir", "rtl");
    title.setAttribute("lang", "ar");
    title.style.direction = "rtl";
    title.style.unicodeBidi = "isolate";
    title.setAttribute("aria-label", titleText);

    const eyebrow = document.createElement("span");
    eyebrow.className = "ns-formed-eyebrow";
    eyebrow.setAttribute("dir", "ltr");
    eyebrow.textContent = "LATEST STORY  " + String(index + 1).padStart(2, "0") + " / " + String(total).padStart(2, "0");

    const textLine = document.createElement("span");
    textLine.className = "ns-formed-text";
    textLine.setAttribute("dir", "rtl");
    textLine.setAttribute("lang", "ar");
    textLine.style.direction = "rtl";
    textLine.style.unicodeBidi = "isolate";

    // Animate whole words as RTL flex items. Arabic letters remain joined,
    // and the first word in the RSS title always starts at the right edge.
    const words = titleText.split(/\s+/u).filter(Boolean);
    let wordIndex = 0;
    words.forEach((part) => {
      const word = document.createElement("span");
      word.className = "ns-title-word";
      word.setAttribute("dir", "rtl");
      word.setAttribute("lang", "ar");
      word.style.unicodeBidi = "isolate";
      word.textContent = part;
      const delay = Math.min(wordIndex, 18) * 125;
      word.style.setProperty("--word-delay", delay + "ms");
      word.style.setProperty("--word-x", (Math.random() * 300 - 150) + "px");
      word.style.setProperty("--word-y", (Math.random() * 150 - 75) + "px");
      word.style.setProperty("--word-z", (Math.random() * 220 - 110) + "px");
      textLine.appendChild(word);
      wordIndex += 1;
    });

    title.append(eyebrow, textLine);
    formedHeadlines.appendChild(title);

    const assembleTime = reduceMotion ? 0 : Math.min(wordIndex, 18) * 125 + 900;
    headlineBuildTimer = window.setTimeout(() => {
      title.classList.add("ns-complete");
    }, assembleTime);
  }

  function renderFormedHeadlines(items) {
    headlineItems = (items || []).slice(0, 16);
    headlineIndex = 0;
    if (headlineTimer) window.clearInterval(headlineTimer);
    if (headlineBuildTimer) window.clearTimeout(headlineBuildTimer);
    if (!headlineItems.length) {
      formedHeadlines.replaceChildren();
      return;
    }
    showFormedHeadline(headlineItems[0], 0, headlineItems.length);
    if (!reduceMotion && headlineItems.length > 1) {
      headlineTimer = window.setInterval(() => {
        headlineIndex = (headlineIndex + 1) % headlineItems.length;
        showFormedHeadline(headlineItems[headlineIndex], headlineIndex, headlineItems.length);
      }, 5600);
    }
  }

  /* Latest Arabic headline words become luminous miniature planets around the main RSS button. */
  function renderRssCosmos(items) {
    const wordOrbit = $("nsRssWordOrbit");
    const glyphOrbit = $("nsRssGlyphOrbit");
    if (!wordOrbit || !glyphOrbit) return;
    wordOrbit.replaceChildren();
    glyphOrbit.replaceChildren();

    /* Scale only the decorative orbital layer to the available component width. */
    const cosmos = $("nsRssCosmos");
    const syncCosmosScale = () => {
      const available = cosmos ? cosmos.clientWidth : 224;
      const scale = Math.max(0.62, Math.min(1, available / 224));
      wordOrbit.style.transform = "scale(" + scale + ")";
      glyphOrbit.style.transform = "scale(" + scale + ")";
    };
    syncCosmosScale();

    const words = [];
    (items || []).slice(0, 5).forEach((item) => {
      const title = String(item && item.title ? item.title : "")
        .replace(/[\u200E\u200F\u202A-\u202E\u2066-\u2069]/gu, " ")
        .replace(/https?:\/\/\S+/gu, " ")
        .normalize("NFC");
      title.split(/[\s،؛,.!?؟:()\[\]{}«»]+/u).forEach((word) => {
        const clean = word.trim();
        if (clean.length > 1 && !words.includes(clean)) words.push(clean);
      });
    });
    if (!words.length) words.push("نوّاسة", "الحكايات", "الأقسام", "المعرفة", "الإبداع", "المنتدى");

    const chosenWords = words.slice(0, 14);
    chosenWords.forEach((word, index) => {
      const planet = document.createElement("span");
      planet.className = "ns-rss-orbit-word";
      planet.textContent = word;
      planet.style.setProperty("--orbit-radius", (68 + (index % 4) * 11) + "px");
      planet.style.setProperty("--orbit-tilt", (48 + (index % 5) * 9) + "deg");
      const duration = 15 + (index % 5) * 3;
      planet.style.setProperty("--orbit-duration", duration + "s");
      planet.style.setProperty("--orbit-delay", (-duration * index / Math.max(1, chosenWords.length)) + "s");
      planet.style.zIndex = String(2 + (index % 3));
      wordOrbit.appendChild(planet);
    });

    const alphabet = Array.from("ابتثجحخدذرزسشصضطظعغفقكلمنهوي");
    const glyphCount = window.matchMedia("(max-width: 560px)").matches ? 14 : 22;
    for (let index = 0; index < glyphCount; index += 1) {
      const glyph = document.createElement("span");
      glyph.className = "ns-rss-orbit-glyph";
      glyph.textContent = index % 4 === 0 ? "✦" : alphabet[(index * 7 + 3) % alphabet.length];
      glyph.style.setProperty("--orbit-radius", (82 + (index % 5) * 9) + "px");
      glyph.style.setProperty("--orbit-tilt", (54 + (index % 4) * 8) + "deg");
      const duration = 11 + (index % 7) * 2.2;
      glyph.style.setProperty("--orbit-duration", duration + "s");
      glyph.style.setProperty("--orbit-delay", (-duration * index / glyphCount) + "s");
      glyph.style.setProperty("--glyph-size", (11 + (index % 4) * 2) + "px");
      glyph.style.setProperty("--glyph-color", ["#168b69", "#b3945c", "#338b91", "#6ca77d"][index % 4]);
      glyphOrbit.appendChild(glyph);
    }
  }

  /* Forumotion exposes an individual forum feed as /feed/?f=FORUM_ID. */
  function getSectionFeedUrl(sectionUrl) {
    try {
      const sectionPage = new URL(sectionUrl, forumOrigin);
      const match = sectionPage.pathname.match(/\/f(\d+)(?:-|\/|$)/i);
      if (!match) return mainFeedUrl;
      const sectionFeed = new URL("/feed/", forumOrigin);
      sectionFeed.searchParams.set("type", "atom");
      sectionFeed.searchParams.set("f", match[1]);
      return sectionFeed.toString();
    } catch (error) {
      console.warn("Nawasa Story Atlas: invalid section URL", sectionUrl, error);
      return mainFeedUrl;
    }
  }

  function feedNodeName(node) {
    return (node.localName || String(node.nodeName || "").split(":").pop()).toLowerCase();
  }

  function feedChild(parent, name) {
    return Array.from(parent.children || []).find((node) => feedNodeName(node) === name) || null;
  }

  function feedDescendants(parent, name) {
    return Array.from(parent.getElementsByTagName("*")).filter((node) => feedNodeName(node) === name);
  }

  function parseForumFeed(source, feedUrl) {
    const xml = new DOMParser().parseFromString(source, "application/xml");
    if (xml.getElementsByTagName("parsererror").length) throw new Error("صيغة XML الخاصة بالخلاصة غير صالحة");
    const atomEntries = feedDescendants(xml, "entry");
    const isAtom = atomEntries.length > 0;
    const entries = isAtom ? atomEntries : feedDescendants(xml, "item");

    return entries.map((entry) => {
      const titleNode = feedChild(entry, "title");
      const linkNodes = Array.from(entry.children || []).filter((node) => feedNodeName(node) === "link");
      const linkNode = isAtom
        ? (linkNodes.find((node) => !node.getAttribute("rel") || node.getAttribute("rel") === "alternate") || linkNodes[0])
        : linkNodes[0];
      const idNode = feedChild(entry, isAtom ? "id" : "guid");
      const rawLink = linkNode
        ? (linkNode.getAttribute("href") || linkNode.textContent)
        : (idNode ? idNode.textContent : "");
      const contentNode = feedChild(entry, "encoded") || feedChild(entry, "content");
      const summaryNode = feedChild(entry, "summary") || feedChild(entry, "description");
      const description = summaryNode ? summaryNode.textContent : (contentNode ? contentNode.textContent : "");
      const content = contentNode ? contentNode.textContent : description;
      const dateNode = feedChild(entry, "updated") || feedChild(entry, "published") || feedChild(entry, "pubDate") || feedChild(entry, "date");
      let link = "";
      try {
        const candidate = new URL(String(rawLink || "").trim(), feedUrl);
        if (candidate.protocol === "http:" || candidate.protocol === "https:") link = candidate.href;
      } catch (error) { /* تجاهل روابط الخلاصة غير الصالحة */ }

      return {
        title: titleNode ? titleNode.textContent.trim() : "",
        link,
        pubDate: dateNode ? String(dateNode.textContent || "").trim() : "",
        description: description || "",
        content: content || description || ""
      };
    }).filter((item) => item.title && item.link);
  }

  function updateFeedScope() {
    const scope = $("nsFeedScope");
    const mainButton = $("nsMainFeed");
    if (scope) {
      scope.textContent = activeSection
        ? "المصدر الحالي: " + activeSection.name
        : "المصدر الحالي: المنتدى بالكامل";
    }
    if (mainButton) {
      mainButton.setAttribute("aria-pressed", activeSection ? "false" : "true");
      mainButton.title = activeSection
        ? "العودة إلى خلاصة المنتدى العامة"
        : "أنت تعرض خلاصة المنتدى العامة الآن";
    }
    const rssCosmos = $("nsRssCosmos");
    if (rssCosmos) rssCosmos.dataset.scope = activeSection ? "section" : "main";
    if (continentPanel) {
      continentPanel.querySelectorAll(".ns-country-link").forEach((link) => {
        link.classList.toggle("ns-feed-active", !!activeSection && link.href === activeSection.url);
      });
    }
    const atlas = $("nsSectionAtlas");
    if (atlas) {
      atlas.querySelectorAll(".ns-mini-country").forEach((button) => {
        const selected = !!activeSection && button.dataset.sectionUrl === activeSection.url;
        button.classList.toggle("ns-feed-active", selected);
        button.setAttribute("aria-pressed", selected ? "true" : "false");
      });
    }
  }

  /* Forum sections are grouped into six poetic continents, using live forum links. */
  const poeticContinents = [
    {
      id: "light", name: "قارة النور", label: "النور", icon: "sparkles", accent: "#ffe6a6", x: 8, y: 29, w: 30, h: 29,
      description: "بلاد السكينة والساحات التي تلتقي فيها أصوات أهل المنتدى.",
      sections: [
        { name: "المنتدى الإسلامي", poem: "بلاد الذكر", url: "https://nawasa-elbahr.yoo7.com/f1-montada" },
        { name: "المنتدى العام", poem: "بلاد اللقاء", url: "https://nawasa-elbahr.yoo7.com/f11-montada" },
        { name: "قهوة المنتدى", poem: "بلاد الأحاديث", url: "https://nawasa-elbahr.yoo7.com/f54-montada" }
      ]
    },
    {
      id: "expression", name: "قارة البوح والإبداع", label: "البوح", icon: "quill", accent: "#ffc5b4", x: 24, y: 54, w: 23, h: 32,
      description: "أرض الخواطر والأفكار، حيث تتحول المشاعر إلى كلمات.",
      sections: [
        { name: "فضفضة", poem: "بلاد الاعترافات", url: "https://nawasa-elbahr.yoo7.com/f40-montada" },
        { name: "منتدى الإبداع", poem: "بلاد الخيال", url: "https://nawasa-elbahr.yoo7.com/f5-montada" }
      ]
    },
    {
      id: "knowledge", name: "قارة المعرفة", label: "المعرفة", icon: "book", accent: "#a8e6ff", x: 49, y: 23, w: 24, h: 25,
      description: "ممالك الكتب والعلوم والدروس، من الفكرة إلى الاكتشاف.",
      sections: [
        { name: "المكتبة الشاملة", poem: "بلاد الكتب", url: "https://nawasa-elbahr.yoo7.com/f23-montada" },
        { name: "المنتدى العلمي", poem: "بلاد الاكتشاف", url: "https://nawasa-elbahr.yoo7.com/f17-montada" },
        { name: "المنتدى التعليمي", poem: "بلاد الدروس", url: "https://nawasa-elbahr.yoo7.com/f46-montada" }
      ]
    },
    {
      id: "technology", name: "قارة التقنية", label: "التقنية", icon: "circuit", accent: "#8ff5e7", x: 69, y: 34, w: 27, h: 29,
      description: "أراضٍ رقمية تجمع الحاسوب والبرمجة والألعاب وتطبيقات الهاتف.",
      sections: [
        { name: "الكمبيوتر وبرامجه", poem: "بلاد الحواسيب", url: "https://nawasa-elbahr.yoo7.com/f4-montada" },
        { name: "لغات البرمجة", poem: "بلاد الشيفرات", url: "https://nawasa-elbahr.yoo7.com/f69-montada" },
        { name: "منتدى الألعاب", poem: "بلاد المغامرة", url: "https://nawasa-elbahr.yoo7.com/f12-montada" },
        { name: "برامج الجوال", poem: "بلاد الجيب الرقمي", url: "https://nawasa-elbahr.yoo7.com/f20-montada" }
      ]
    },
    {
      id: "arts", name: "قارة الفنون", label: "الفنون", icon: "palette", accent: "#e6c4ff", x: 49, y: 49, w: 26, h: 32,
      description: "ممالك الصورة والموسيقى والسينما وذكريات الشاشة الكبيرة.",
      sections: [
        { name: "منتدى السينما", poem: "بلاد الشاشة", url: "https://nawasa-elbahr.yoo7.com/f2-montada" },
        { name: "أفلام الزمن الجميل", poem: "بلاد الذكريات", url: "https://nawasa-elbahr.yoo7.com/f41-montada" },
        { name: "الأغاني والفيديو كليب", poem: "بلاد النغم", url: "https://nawasa-elbahr.yoo7.com/f3-montada" }
      ]
    },
    {
      id: "life", name: "قارة الحياة", label: "الحياة", icon: "leaf", accent: "#b9f1a9", x: 73, y: 66, w: 22, h: 22,
      description: "بلاد تفاصيل الحياة اليومية والجمال والمطبخ والعناية بالصحة.",
      sections: [
        { name: "هو وهي", poem: "بلاد الحكايات الإنسانية", url: "https://nawasa-elbahr.yoo7.com/f55-montada" },
        { name: "الطبخ والطهي", poem: "بلاد النكهات", url: "https://nawasa-elbahr.yoo7.com/f13-montada" },
        { name: "المنتدى الطبي", poem: "بلاد العافية", url: "https://nawasa-elbahr.yoo7.com/f22-montada" }
      ]
    }
  ];

  function clearContinentHide() {
    if (continentHideTimer) window.clearTimeout(continentHideTimer);
    continentHideTimer = 0;
  }

  function hideContinent() {
    if (globeAutoPaused) {
      const runningAngle = (reduceMotion ? 0 : performance.now() * 0.000075) + globeYaw;
      globeYaw += globePausedAngle - runningAngle;
      globeAutoPaused = false;
    }
    activeContinent = null;
    if (continentPanel) {
      continentPanel.classList.remove("ns-open");
      continentPanel.setAttribute("aria-hidden", "true");
    }
    if (globe) {
      globe.classList.remove("ns-region-zoom");
      globe.style.setProperty("--zoom-x", "0px");
      globe.style.setProperty("--zoom-y", "0px");
    }
    if (continentLayer) {
      continentLayer.querySelectorAll(".ns-continent-hotspot").forEach((button) => {
        button.classList.remove("ns-active");
        button.setAttribute("aria-expanded", "false");
      });
    }
  }

  /* Distinct luminous emblems for the six poetic continents. */
  const continentIconMarkup = {
    sparkles: '<path d="M12 2.4 14.45 9.55 21.6 12 14.45 14.45 12 21.6 9.55 14.45 2.4 12 9.55 9.55 12 2.4Z"/><path d="M19 2.5v4M17 4.5h4M4 17v4M2 19h4"/><circle cx="12" cy="12" r="2"/>',
    quill: '<path d="M20.8 3.2C13.4 2.8 7.1 5.6 5.1 11.1c-1 2.8.2 5.1 2.4 5.5 5.7 1 11.3-5 13.3-13.4Z"/><path d="M3.2 21c3.3-5.1 7.5-8.9 13.2-12.5M8.1 16.9l-3.4-.1M12.3 12.9l-.2-3.1"/><path d="M4 20h5"/>',
    book: '<path d="M3 5.5c3.5-1.4 6.5-.8 9 1.2v13c-2.5-2-5.5-2.6-9-1.2v-13Z"/><path d="M21 5.5c-3.5-1.4-6.5-.8-9 1.2v13c2.5-2 5.5-2.6 9-1.2v-13Z"/><path d="M6 9h3M6 12h3M15 9h3M15 12h3"/>',
    circuit: '<rect x="6" y="6" width="12" height="12" rx="2.2"/><path d="M9 2.5v3M15 2.5v3M9 18.5v3M15 18.5v3M2.5 9h3M2.5 15h3M18.5 9h3M18.5 15h3"/><path d="M9 10h6v4H9zM12 10V8"/>',
    palette: '<path d="M12 3C6.8 3 3 6.7 3 11.3c0 4.8 3.9 8.7 8.7 8.7h1.1c1.1 0 1.9-.9 1.9-1.9 0-.6-.3-1.1-.7-1.5-.4-.4-.7-.9-.7-1.4 0-1  .8-1.8 1.8-1.8h2.1c2.1 0 3.8-1.7 3.8-3.8C21 5.8 17 3 12 3Z"/><circle cx="7.5" cy="10" r="1"/><circle cx="11" cy="7.2" r="1"/><circle cx="15.2" cy="7.8" r="1"/><circle cx="17.4" cy="11" r="1"/>',
    leaf: '<path d="M20.5 3.5C11 3.2 5 6.6 4.2 12.8c-.5 3.6 2.1 6.3 5.4 5.8 6.3-.9 9.8-7.1 10.9-15.1Z"/><path d="M3.2 21c3.6-5.1 7.7-8.6 13.6-12.4M8.2 15.8l-1.1-3.4M12 12.6l-.1-3.1"/>'
  };

  function makeContinentEmblem(continent, compact) {
    const emblem = document.createElement("span");
    emblem.className = compact ? "ns-continent-emblem ns-continent-emblem-compact" : "ns-continent-emblem";
    emblem.style.setProperty("--emblem-accent", continent.accent || "#ffe6a6");
    emblem.setAttribute("aria-hidden", "true");
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.55");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.innerHTML = continentIconMarkup[continent.icon] || continentIconMarkup.sparkles;
    emblem.appendChild(svg);
    const halo = document.createElement("i");
    halo.className = "ns-continent-emblem-halo";
    emblem.appendChild(halo);
    return emblem;
  }

  /* Small SVG cartography: each forum section receives an emblem related to its subject. */
  const sectionIconMarkup = {
    crescent: '<path d="M19.5 15.4A8.5 8.5 0 0 1 8.6 4.5 8.7 8.7 0 1 0 19.5 15.4Z"/><path d="m17.7 3.2.8 2.1 2.1.8-2.1.8-.8 2.1-.8-2.1-2.1-.8 2.1-.8.8-2.1Z"/>',
    chat: '<path d="M20.5 11.2a7.7 7.7 0 0 1-8 7.4 8.7 8.7 0 0 1-3.2-.6L4 20l1.5-4.1a7 7 0 0 1-1-3.7 7.7 7.7 0 0 1 8-7.4 7.7 7.7 0 0 1 8 6.4Z"/><path d="M8 11h.1M12 11h.1M16 11h.1"/>',
    book: '<path d="M3 5.5c3.5-1.4 6.5-.8 9 1.2v13c-2.5-2-5.5-2.6-9-1.2v-13Z"/><path d="M21 5.5c-3.5-1.4-6.5-.8-9 1.2v13c2.5-2 5.5-2.6 9-1.2v-13Z"/><path d="M6 9h3M15 9h3"/>',
    atom: '<circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="9" ry="3.8"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)"/>',
    graduation: '<path d="m2.5 9 9.5-5 9.5 5-9.5 5-9.5-5Z"/><path d="M6 11v5.2c3.8 2.7 8.2 2.7 12 0V11M21.5 9v6"/><circle cx="21.5" cy="17" r="1"/>',
    monitor: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4M7 8h10M7 11h5"/>',
    code: '<path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M14 4l-4 16"/>',
    gamepad: '<path d="M7 8h10a4 4 0 0 1 3.8 5l-1 3.2a2 2 0 0 1-3.3.8l-2-2H9.5l-2 2a2 2 0 0 1-3.3-.8l-1-3.2A4 4 0 0 1 7 8Z"/><path d="M7 10.5v4M5 12.5h4M16.5 11h.1M18.5 13h.1"/>',
    phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.2"/><path d="M10 5h4M10.5 18.5h3"/>',
    film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M17 9h4M3 15h4M17 15h4"/>',
    music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    palette: '<path d="M12 3C6.8 3 3 6.7 3 11.3c0 4.8 3.9 8.7 8.7 8.7h1.1c1.1 0 1.9-.9 1.9-1.9 0-.6-.3-1.1-.7-1.5-.4-.4-.7-.9-.7-1.4 0-1 .8-1.8 1.8-1.8h2.1c2.1 0 3.8-1.7 3.8-3.8C21 5.8 17 3 12 3Z"/><circle cx="7.5" cy="10" r="1"/><circle cx="11" cy="7.2" r="1"/><circle cx="15.2" cy="7.8" r="1"/>',
    utensils: '<path d="M7 3v7M4.5 3v4.5A2.5 2.5 0 0 0 7 10a2.5 2.5 0 0 0 2.5-2.5V3M7 10v11M16 3c-2 2-2.5 5-2.5 8h4V3M15.5 11v10"/>',
    heart: '<path d="M20.5 8.8c0 5-8.5 11-8.5 11s-8.5-6-8.5-11A4.6 4.6 0 0 1 12 6.2a4.6 4.6 0 0 1 8.5 2.6Z"/><path d="M3.5 12h4l2-3 3.2 6 2-3h5.8"/>',
    quill: '<path d="M20.8 3.2C13.4 2.8 7.1 5.6 5.1 11.1c-1 2.8.2 5.1 2.4 5.5 5.7 1 11.3-5 13.3-13.4Z"/><path d="M3.2 21c3.3-5.1 7.5-8.9 13.2-12.5M8.1 16.9l-3.4-.1"/>'
  };

  function sectionIconFor(sectionName) {
    const name = String(sectionName || "");
    if (/إسلام|ذكر/u.test(name)) return "crescent";
    if (/فضفض|قهوة|عام|هو وهي/u.test(name)) return "chat";
    if (/مكتبة|شاملة/u.test(name)) return "book";
    if (/علمي/u.test(name)) return "atom";
    if (/تعليمي/u.test(name)) return "graduation";
    if (/كمبيوتر/u.test(name)) return "monitor";
    if (/برمج/u.test(name)) return "code";
    if (/ألعاب/u.test(name)) return "gamepad";
    if (/جوال/u.test(name)) return "phone";
    if (/سينما|أفلام/u.test(name)) return "film";
    if (/أغاني|فيديو/u.test(name)) return "music";
    if (/طبخ|طهي/u.test(name)) return "utensils";
    if (/طبي/u.test(name)) return "heart";
    if (/إبداع/u.test(name)) return "palette";
    return "quill";
  }

  function makeSectionIcon(section) {
    const emblem = document.createElement("span");
    emblem.className = "ns-section-emblem";
    emblem.setAttribute("aria-hidden", "true");
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.65");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.innerHTML = sectionIconMarkup[sectionIconFor(section.name)] || sectionIconMarkup.quill;
    emblem.appendChild(svg);
    return emblem;
  }

  /* Render every live section as a tiny raised island in the horizontal story atlas. */
  function createSectionAtlas() {
    const atlas = $("nsSectionAtlas");
    if (!atlas) return;
    const fragment = document.createDocumentFragment();

    poeticContinents.forEach((continent, continentIndex) => {
      const island = document.createElement("section");
      island.className = "ns-mini-continent";
      island.style.setProperty("--continent-accent", continent.accent || "#b8dfc4");
      island.setAttribute("aria-label", continent.name);

      const heading = document.createElement("div");
      heading.className = "ns-mini-continent-head";
      const marker = document.createElement("span");
      marker.className = "ns-mini-continent-dot";
      marker.setAttribute("aria-hidden", "true");
      marker.textContent = ["✧", "❧", "✦", "⌘", "◈", "❋"][continentIndex % 6];
      const continentName = document.createElement("span");
      continentName.textContent = continent.name;
      heading.append(marker, continentName);

      const grid = document.createElement("div");
      grid.className = "ns-mini-country-grid";

      continent.sections.forEach((section) => {
        section.feedUrl = getSectionFeedUrl(section.url);
        const button = document.createElement("button");
        button.type = "button";
        button.className = "ns-mini-country";
        button.style.setProperty("--continent-accent", continent.accent || "#b8dfc4");
        button.dataset.sectionUrl = section.url;
        button.dataset.feedUrl = section.feedUrl;
        button.dataset.continent = continent.id;
        button.setAttribute("aria-pressed", "false");
        button.setAttribute("aria-label", "تحميل خلاصة قسم " + section.name);
        button.title = "استكشف " + section.name + " — " + section.poem;

        const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        icon.setAttribute("viewBox", "0 0 24 24");
        icon.setAttribute("fill", "none");
        icon.setAttribute("stroke", "currentColor");
        icon.setAttribute("stroke-width", "1.65");
        icon.setAttribute("stroke-linecap", "round");
        icon.setAttribute("stroke-linejoin", "round");
        icon.setAttribute("aria-hidden", "true");
        icon.innerHTML = sectionIconMarkup[sectionIconFor(section.name)] || sectionIconMarkup.quill;

        const name = document.createElement("span");
        name.className = "ns-mini-country-name";
        name.textContent = section.name;
        button.append(icon, name);
        button.addEventListener("click", () => loadFeed(section.feedUrl, section));
        grid.appendChild(button);
      });

      island.append(heading, grid);
      fragment.appendChild(island);
    });

    atlas.replaceChildren(fragment);
    updateFeedScope();
  }

  function showContinent(continent) {
    if (!continent || !continentPanel || !globe) return;
    clearContinentHide();
    if (!globeAutoPaused) {
      globePausedAngle = (reduceMotion ? 0 : performance.now() * 0.000075) + globeYaw;
      globeAutoPaused = true;
    }
    activeContinent = continent.id;
    const trigger = continentLayer.querySelector('[data-continent="' + continent.id + '"]');
    continentLayer.querySelectorAll(".ns-continent-hotspot").forEach((button) => {
      const active = button === trigger;
      button.classList.toggle("ns-active", active);
      button.setAttribute("aria-expanded", active ? "true" : "false");
    });

    const panelHead = document.createElement("div");
    panelHead.className = "ns-continent-panel-head";
    const textGroup = document.createElement("div");
    const kicker = document.createElement("span");
    kicker.className = "ns-continent-kicker";
    kicker.textContent = "POETIC LANDS • NAWASA ATLAS";
    const title = document.createElement("h3");
    title.textContent = continent.name;
    textGroup.append(makeContinentEmblem(continent, true), kicker, title);
    const close = document.createElement("button");
    close.className = "ns-continent-close";
    close.type = "button";
    close.setAttribute("aria-label", "إغلاق القارة");
    close.textContent = "×";
    close.addEventListener("click", hideContinent);
    panelHead.append(textGroup, close);

    const desc = document.createElement("p");
    desc.className = "ns-continent-desc";
    desc.textContent = continent.description;
    const landTitle = document.createElement("p");
    landTitle.className = "ns-continent-lands-title";
    landTitle.textContent = "اختر بلادك داخل القارة";
    const lands = document.createElement("div");
    lands.className = "ns-continent-lands";

    continent.sections.forEach((section) => {
      section.feedUrl = getSectionFeedUrl(section.url);
      const link = document.createElement("a");
      link.className = "ns-country-link";
      /* Keep the real forum-section URL as the fallback / open-in-new-tab target. */
      link.href = section.url;
      link.dataset.feedUrl = section.feedUrl;
      link.classList.toggle("ns-feed-active", !!activeSection && activeSection.url === section.url);
      link.title = "عرض خلاصة " + section.name + " داخل أطلس الحكايات";
      link.setAttribute("aria-label", "تحميل خلاصة قسم " + section.name);
      link.addEventListener("click", (event) => {
        /* Ctrl/Cmd-click and middle-click still open the actual forum section. */
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        clearContinentHide();
        loadFeed(section.feedUrl, section);
      });
      const sectionCopy = document.createElement("span");
      sectionCopy.className = "ns-country-copy";
      const sectionName = document.createElement("strong");
      sectionName.textContent = section.name;
      const poeticName = document.createElement("small");
      poeticName.textContent = section.poem;
      sectionCopy.append(sectionName, poeticName);
      link.append(makeSectionIcon(section), sectionCopy);
      lands.appendChild(link);
    });

    continentPanel.replaceChildren(panelHead, desc, landTitle, lands);
    continentPanel.classList.add("ns-open");
    continentPanel.setAttribute("aria-hidden", "false");

    if (trigger) {
      const globeSize = globe.clientWidth || 340;
      const centerX = parseFloat(trigger.style.left);
      const centerY = parseFloat(trigger.style.top);
      const zoomShiftX = (50 - centerX) / 100 * globeSize * .58;
      const zoomShiftY = (50 - centerY) / 100 * globeSize * .58;
      globe.style.setProperty("--zoom-x", zoomShiftX.toFixed(1) + "px");
      globe.style.setProperty("--zoom-y", zoomShiftY.toFixed(1) + "px");
    }
    globe.classList.add("ns-region-zoom");
  }

  function createContinents() {
    if (!continentLayer || continentLayer.childElementCount) return;
    poeticContinents.forEach((continent) => {
      const hotspot = document.createElement("button");
      hotspot.type = "button";
      hotspot.className = "ns-continent-hotspot";
      hotspot.dataset.continent = continent.id;
      hotspot.dataset.label = continent.label;
      hotspot.dataset.baseX = (continent.x + continent.w / 2).toString();
      hotspot.dataset.baseY = (continent.y + continent.h / 2).toString();
      hotspot.style.left = hotspot.dataset.baseX + "%";
      hotspot.style.top = hotspot.dataset.baseY + "%";
      hotspot.style.width = continent.w + "%";
      hotspot.style.height = continent.h + "%";
      hotspot.setAttribute("aria-label", "تكبير " + continent.name + " وعرض أقسامها");
      hotspot.setAttribute("aria-controls", "nsContinentPanel");
      hotspot.setAttribute("aria-expanded", "false");
      hotspot.appendChild(makeContinentEmblem(continent, false));
      hotspot.addEventListener("pointerenter", () => showContinent(continent));
      hotspot.addEventListener("focus", () => showContinent(continent));
      hotspot.addEventListener("click", () => showContinent(continent));
      continentLayer.appendChild(hotspot);
    });
    if (globeShell) {
      globeShell.addEventListener("pointerenter", clearContinentHide);
      globeShell.addEventListener("pointerleave", () => {
        clearContinentHide();
        continentHideTimer = window.setTimeout(hideContinent, 260);
      });
      globeShell.addEventListener("focusout", (event) => {
        if (!globeShell.contains(event.relatedTarget)) {
          continentHideTimer = window.setTimeout(hideContinent, 500);
        }
      });
    }
    if (continentPanel) {
      continentPanel.addEventListener("pointerenter", clearContinentHide);
      continentPanel.addEventListener("pointerleave", () => {
        continentHideTimer = window.setTimeout(hideContinent, 260);
      });
    }
  }

  /* Pointer drag rotates the virtual globe; the auto-spin continues around it. */
  function attachGlobeControls() {
    if (!globe) return;
    globe.addEventListener("pointerdown", (event) => {
      if (event.target.closest("button")) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      globeDrag = { id: event.pointerId, x: event.clientX, y: event.clientY };
      globe.classList.add("ns-dragging");
      try { globe.setPointerCapture(event.pointerId); } catch (error) { /* capture may be unavailable */ }
      event.preventDefault();
    });
    globe.addEventListener("pointermove", (event) => {
      if (!globeDrag || globeDrag.id !== event.pointerId) return;
      const dx = event.clientX - globeDrag.x;
      const dy = event.clientY - globeDrag.y;
      globeDrag.x = event.clientX;
      globeDrag.y = event.clientY;
      globeYaw += dx * .008;
      if (globeAutoPaused) globePausedAngle += dx * .008;
      globePitch = Math.max(-.82, Math.min(.82, globePitch + dy * .006));
      updateGlobe(performance.now());
    });
    const finishDrag = (event) => {
      if (!globeDrag || (event && globeDrag.id !== event.pointerId)) return;
      globeDrag = null;
      globe.classList.remove("ns-dragging");
      if (event && globe.hasPointerCapture && globe.hasPointerCapture(event.pointerId)) {
        try { globe.releasePointerCapture(event.pointerId); } catch (error) { /* already released */ }
      }
    };
    globe.addEventListener("pointerup", finishDrag);
    globe.addEventListener("pointercancel", finishDrag);
    globe.addEventListener("lostpointercapture", () => finishDrag(null));
  }

  /* Smooth horizontal drag for the section strip; button clicks stay separate. */
  function attachSectionAtlasDrag() {
    const atlas = $("nsSectionAtlas");
    if (!atlas) return;

    let drag = null;
    let suppressNextClick = false;
    const isRTL = window.getComputedStyle(atlas).direction === "rtl";
    const interactiveSelector = "button, a, input, select, textarea, [role='button']";

    atlas.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;

      /* A mouse press on a section button is a click, not the start of a drag. */
      if (event.pointerType === "mouse" && event.target.closest(interactiveSelector)) return;

      drag = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        startScrollLeft: atlas.scrollLeft,
        moved: false
      };
    });

    /* Listen on window so a drag can continue even when the pointer leaves the strip. */
    window.addEventListener("pointermove", (event) => {
      if (!drag || drag.pointerId !== event.pointerId) return;

      const dx = event.clientX - drag.startX;
      const dy = event.clientY - drag.startY;

      if (!drag.moved) {
        const isHorizontalGesture = Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy) * 1.15;
        if (!isHorizontalGesture) return;
        drag.moved = true;
        atlas.classList.add("ns-atlas-dragging");
        document.documentElement.classList.add("ns-atlas-global-dragging");
      }

      /* Direct position mapping avoids easing lag and accumulated pointer jitter. */
      atlas.scrollLeft = drag.startScrollLeft + (isRTL ? dx : -dx);
      if (event.cancelable) event.preventDefault();
    }, { passive: false });

    const finishDrag = (event) => {
      if (!drag || (event && typeof event.pointerId === "number" && drag.pointerId !== event.pointerId)) return;
      const didMove = drag.moved;
      drag = null;
      atlas.classList.remove("ns-atlas-dragging");
      document.documentElement.classList.remove("ns-atlas-global-dragging");

      if (didMove) {
        suppressNextClick = true;
        window.setTimeout(() => { suppressNextClick = false; }, 0);
      }
    };

    window.addEventListener("pointerup", finishDrag);
    window.addEventListener("pointercancel", finishDrag);
    window.addEventListener("blur", finishDrag);

    atlas.addEventListener("click", (event) => {
      if (!suppressNextClick) return;
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
    }, true);
  }

  function cleanHTML(html) {
    const doc = new DOMParser().parseFromString(html || "", "text/html");
    doc.querySelectorAll("script,style,object,embed,form,iframe,frame,link,meta").forEach((node) => node.remove());

    doc.querySelectorAll("*").forEach((element) => {
      Array.from(element.attributes).forEach((attribute) => {
        const name = attribute.name.toLowerCase();
        const value = attribute.value.trim();
        if (name.startsWith("on") || name === "srcdoc" || name === "style") element.removeAttribute(attribute.name);
        if (["href", "src", "xlink:href", "formaction"].includes(name) && /^(javascript:|vbscript:|data:|file:)/i.test(value)) {
          element.removeAttribute(attribute.name);
        }
      });
      if (element.tagName === "A" && element.getAttribute("target") === "_blank") {
        element.setAttribute("rel", "noopener noreferrer");
      }
      if (element.tagName === "IMG") {
        element.setAttribute("loading", "lazy");
        element.removeAttribute("srcset");
      }
    });
    return doc.body.innerHTML;
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    let copied = false;
    try { copied = document.execCommand("copy"); } catch (error) { copied = false; }
    helper.remove();
    return copied;
  }

  async function share(item) {
    const data = {
      title: item.title || "موضوع من منتدى نوّاسة البحر",
      text: item.title || "",
      url: item.link || window.location.href
    };
    if (navigator.share) {
      try {
        await navigator.share(data);
        return;
      } catch (error) {
        if (error && error.name === "AbortError") return;
      }
    }
    try {
      const copied = await copyText(data.url);
      window.alert(copied ? "تم نسخ رابط الموضوع" : "تعذر نسخ الرابط؛ يمكنك نسخه من شريط العنوان");
    } catch (error) {
      window.prompt("انسخ رابط الموضوع", data.url);
    }
  }

  function openArticle(item) {
    if (!item || !modal) return;
    if (modalCloseTimer) {
      window.clearTimeout(modalCloseTimer);
      modalCloseTimer = 0;
    }
    modalSession += 1;
    currentItem = item;
    lastFocusedElement = document.activeElement;

    const titleNode = $("nsArticleTitle");
    const dateNode = $("nsArticleDate");
    const contentNode = $("nsArticleContent");
    const originalNode = $("nsOriginal");
    if (titleNode) titleNode.textContent = item.title || "موضوع جديد";
    if (dateNode) dateNode.textContent = item.pubDate || "من منتدى نوسا البحر";
    const content = item.content || item.description || "";
    if (contentNode) {
      contentNode.innerHTML = cleanHTML(content) ||
        "<p>لا يتوفر محتوى الموضوع داخل التغذية. يمكنك الانتقال إلى الموضوع الأصلي لقراءته بالكامل.</p>";
    }
    const articleUrl = item.link || activeFeedUrl || mainFeedUrl;
    if (originalNode) originalNode.href = articleUrl;

    const readerWasClosed = modal.getAttribute("aria-hidden") !== "false";
    if (readerWasClosed) {
      bodyOverflowBeforeModal = document.body.style.overflow;
      readerScrollY = window.scrollY || window.pageYOffset || 0;
      readerScrollX = window.scrollX || 0;
    }
    portalReaderToBody();
    modal.hidden = false;
    modal.style.removeProperty("display");
    modal.style.removeProperty("visibility");
    modal.classList.remove("ns-closing");
    modal.classList.add("ns-open", "ns-reader-visible", "ns-reader-tools-collapsed");
    const toolsButton = $("nsReaderToolsToggle");
    const toolsAside = $("nsReaderSidebar");
    if (toolsButton) {
      toolsButton.setAttribute("aria-expanded", "false");
      toolsButton.setAttribute("aria-label", "إظهار مقلمة القارئ");
      toolsButton.title = "إظهار مقلمة القارئ";
    }
    if (toolsAside) toolsAside.setAttribute("aria-hidden", "true");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.body.classList.add("ns-reader-open");

    const closeButton = $("nsClose");
    if (closeButton) closeButton.focus({ preventScroll: true });
    window.requestAnimationFrame(() => {
      if (!modal || modalSession < 1 || modal.getAttribute("aria-hidden") !== "false") return;
      modal.dispatchEvent(new CustomEvent("ns:reader-open", { bubbles: false }));
    });
  }

  function closeArticle() {
    if (!modal) return;
    const isOpen = modal.getAttribute("aria-hidden") === "false" ||
      modal.classList.contains("ns-open") || modal.classList.contains("ns-reader-visible");
    if (!isOpen || modal.classList.contains("ns-closing")) return;

    const closingSession = modalSession;
    modal.classList.remove("ns-open", "ns-reader-visible");
    modal.classList.add("ns-closing");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("ns-reader-open");
    document.body.style.overflow = bodyOverflowBeforeModal;

    modalCloseTimer = window.setTimeout(() => {
      if (closingSession !== modalSession) return;
      modal.classList.remove("ns-closing");
      modal.style.removeProperty("display");
      modal.style.removeProperty("visibility");
      restoreReaderHome();
      // Restore the forum's original viewport position after the modal
      // releases the body scroll lock (including mobile browser quirks).
      window.scrollTo(readerScrollX, readerScrollY);
      modalCloseTimer = 0;
      if (lastFocusedElement && lastFocusedElement.isConnected && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus({ preventScroll: true });
      }
    }, 230);
  }

  const closeButton = $("nsClose");
  if (closeButton && closeButton.dataset.closeBound !== "1") {
    closeButton.dataset.closeBound = "1";
    closeButton.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      closeArticle();
    });
  }
  if (modal && modal.dataset.backdropBound !== "1") {
    modal.dataset.backdropBound = "1";
    modal.addEventListener("click", (event) => {
      if (event.target && event.target.closest && event.target.closest('[data-close="1"]')) closeArticle();
    });
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && modal.getAttribute("aria-hidden") === "false") closeArticle();
  });
  const readerToolsToggle = $("nsReaderToolsToggle");
  const readerSidebar = $("nsReaderSidebar");
  function setReaderToolsCollapsed(collapsed) {
    if (!modal || !readerToolsToggle) return;
    modal.classList.toggle("ns-reader-tools-collapsed", !!collapsed);
    readerToolsToggle.setAttribute("aria-expanded", collapsed ? "false" : "true");
    readerToolsToggle.setAttribute("aria-label", collapsed ? "إظهار مقلمة القارئ" : "إخفاء مقلمة القارئ");
    readerToolsToggle.title = collapsed ? "إظهار مقلمة القارئ" : "إخفاء مقلمة القارئ";
    if (readerSidebar) readerSidebar.setAttribute("aria-hidden", collapsed ? "true" : "false");
  }
  if (readerToolsToggle && readerToolsToggle.dataset.bound !== "1") {
    readerToolsToggle.dataset.bound = "1";
    setReaderToolsCollapsed(true);
    readerToolsToggle.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const collapsed = !modal.classList.contains("ns-reader-tools-collapsed");
      setReaderToolsCollapsed(collapsed);
    });
  }
  $("nsArticleShare").addEventListener("click", () => {
    if (currentItem) share(currentItem);
  });

  function addCardTilt(card) {
    if (reduceMotion || window.matchMedia("(pointer: coarse)").matches) return;
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      card.style.setProperty("--card-rx", ((0.5 - y) * 7).toFixed(2) + "deg");
      card.style.setProperty("--card-ry", ((x - 0.5) * 8).toFixed(2) + "deg");
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--card-rx", "0deg");
      card.style.setProperty("--card-ry", "0deg");
    });
  }

  function render(items) {
    const feed = $("nsFeed");
    feed.replaceChildren();

    if (!items || !items.length) {
      const emptyFeedName = activeSection ? activeSection.name : "المنتدى بالكامل";
      $("nsStatus").textContent = "لا توجد مواضيع متاحة حالياً في خلاصة " + emptyFeedName + ".";
      renderGlobeTitles([]);
      renderFormedHeadlines([]);
      renderRssCosmos([]);
      syncCelestialFeed(activeSection, []);
      return;
    }

    syncCelestialFeed(activeSection, items);
    const latestItems = items.slice(0, 16);
    const feedLabel = activeSection ? activeSection.name : "المنتدى بالكامل";
    $("nsStatus").textContent = "✦ تم استحضار " + latestItems.length + " من أحدث حكايات " + feedLabel + " ✦";
    $("nsGlobeCaption").textContent = activeSection
      ? "تدور حكايات قسم " + activeSection.name + " حول أطلس نوسا"
      : "تدور أحدث " + latestItems.length + " حكاية حول أطلس نوسا";
    renderGlobeTitles(latestItems);
    renderFormedHeadlines(latestItems);
    renderRssCosmos(latestItems);

    latestItems.forEach((item, index) => {
      const card = document.createElement("article");
      card.className = "ns-item";
      card.dataset.feedUrl = activeFeedUrl;
      if (activeSection) card.dataset.sectionUrl = activeSection.url;
      card.style.setProperty("--card-delay", Math.min(index * 65, 850) + "ms");

      const head = document.createElement("div");
      head.className = "ns-card-head";

      const number = document.createElement("span");
      number.className = "ns-number";
      number.textContent = "STORY ATLAS / " + String(index + 1).padStart(2, "0");

      const symbol = document.createElement("span");
      symbol.className = "ns-card-symbol";
      symbol.setAttribute("aria-hidden", "true");
      symbol.textContent = ["✦", "❋", "✧", "❈"][index % 4];
      head.append(number, symbol);

      const title = document.createElement("button");
      title.className = "ns-title";
      title.type = "button";
      title.textContent = item.title || "موضوع بلا عنوان";
      title.addEventListener("click", () => openArticle(item));

      const date = document.createElement("time");
      date.className = "ns-date";
      date.textContent = item.pubDate || "من أرشيف المنتدى";

      const actions = document.createElement("div");
      actions.className = "ns-actions";
      const label = document.createElement("span");
      label.className = "ns-actions-label";
      label.textContent = "✧ افتح الحكاية";

      const actionButtons = document.createElement("div");
      actionButtons.className = "ns-action-buttons";

      const read = document.createElement("button");
      read.type = "button";
      read.title = "قراءة الموضوع";
      read.setAttribute("aria-label", "قراءة: " + (item.title || "موضوع المنتدى"));
      read.textContent = "↗";
      read.addEventListener("click", () => openArticle(item));

      const shareButton = document.createElement("button");
      shareButton.type = "button";
      shareButton.title = "مشاركة الموضوع";
      shareButton.setAttribute("aria-label", "مشاركة: " + (item.title || "موضوع المنتدى"));
      shareButton.textContent = "♧";
      shareButton.addEventListener("click", () => share(item));

      actionButtons.append(read, shareButton);
      actions.append(label, actionButtons);
      card.append(head, title, date, actions);
      feed.appendChild(card);
      addCardTilt(card);
    });
  }

  async function loadFeed(requestedFeedUrl, section) {
    const feedUrl = requestedFeedUrl || mainFeedUrl;
    const requestSerial = ++feedRequestSerial;
    activeFeedUrl = feedUrl;
    activeSection = section || null;
    updateFeedScope();

    const feedLabel = activeSection ? activeSection.name : "المنتدى بالكامل";
    $("nsStatus").textContent = "تُستحضر حكايات " + feedLabel + " وتنتظم على سطح الأطلس...";
    $("nsGlobeCaption").textContent = activeSection
      ? "جارٍ فتح قارة " + activeSection.name
      : "جارٍ استحضار حكايات منتدى نوسا البحر";
    renderRssCosmos([{ title: activeSection ? activeSection.name + " " + activeSection.poem : "نوّسا البحر الحكايات المنتدى" }]);

    try {
      const directFeedUrl = new URL(feedUrl, forumOrigin);
      if (directFeedUrl.origin !== window.location.origin) throw new Error("خلاصة الأطلس يجب أن تكون من نطاق المنتدى نفسه");
      const response = await fetch(directFeedUrl.toString(), {
        method: "GET",
        credentials: "same-origin",
        cache: "no-store",
        headers: { "Accept": "application/atom+xml, application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8" }
      });
      if (!response.ok) throw new Error("Feed request failed: " + response.status);
      const xmlText = await response.text();
      const items = parseForumFeed(xmlText, directFeedUrl.toString()).map((item) => ({
        ...item,
        sectionUrl: activeSection ? activeSection.url : "",
        sectionName: activeSection ? activeSection.name : ""
      }));
      if (requestSerial !== feedRequestSerial) return;
      if (!items.length) throw new Error("No topics in the forum feed");
      render(items.slice(0, 16));
    } catch (error) {
      if (requestSerial !== feedRequestSerial) return;
      console.error("Nawasa Story Atlas direct forum RSS:", error, feedUrl);
      $("nsStatus").textContent = "تعذر تحميل خلاصة " + feedLabel + " مباشرة من المنتدى. تأكد من تفعيل RSS.";
      renderGlobeTitles([]);
      renderFormedHeadlines([]);
      renderRssCosmos([]);
      renderCelestialHeadlines([], activeSection);
      setCelestialLive("تعذر تحديث خلاصة القسم؛ ستبقى الإحصاءات السابقة محفوظة", true);
      if ($("nsFeed")) $("nsFeed").replaceChildren();
    }
  }

  const mainFeedButton = $("nsMainFeed");
  if (mainFeedButton) {
    mainFeedButton.addEventListener("click", () => loadFeed(mainFeedUrl, null));
  }


  /* ================================================================
     NAWASA CELESTIAL OBSERVATORY
     Live section statistics are based on the actual same-origin RSS
     entries returned by each forum-section feed.
     ================================================================ */
  const nsCelestial = {
    sections: [],
    currentItems: [],
    currentSection: null,
    selectedIndex: 0,
    headlineIndex: 0,
    headlineTimer: 0,
    refreshTimer: 0,
    pendingLoadTimer: 0,
    rotation: 0,
    statsBusy: false,
    lastUpdated: null
  };

  let observatoryVisible = false;
  let observatoryStatsStarted = false;

  function pauseObservatoryActivity() {
    if (nsTopicGlobe.frame) window.cancelAnimationFrame(nsTopicGlobe.frame);
    nsTopicGlobe.frame = 0;
    if (nsCelestial.headlineTimer) window.clearInterval(nsCelestial.headlineTimer);
    nsCelestial.headlineTimer = 0;
    if (nsCelestial.refreshTimer) window.clearInterval(nsCelestial.refreshTimer);
    nsCelestial.refreshTimer = 0;
  }

  function resumeObservatoryActivity() {
    if (!observatoryVisible || document.hidden) return;
    updateTopicGlobe(performance.now());
    updateCelestialInstrumentRotation();
    if (!reduceMotion && nsTopicGlobe.sourceItems.length && !nsTopicGlobe.frame) {
      nsTopicGlobe.frame = window.requestAnimationFrame(animateTopicGlobe);
    }
    if (!reduceMotion && nsCelestial.currentItems.length > 1 && !nsCelestial.headlineTimer) {
      nsCelestial.headlineTimer = window.setInterval(() => stepCelestialHeadline(1), 6500);
    }
    if (!observatoryStatsStarted) {
      observatoryStatsStarted = true;
      loadAllCelestialStats();
    }
    if (!nsCelestial.refreshTimer) {
      nsCelestial.refreshTimer = window.setInterval(() => loadAllCelestialStats(), 5 * 60 * 1000);
    }
    window.requestAnimationFrame(() => {
      updateTopicGlobe(performance.now());
      window.dispatchEvent(new Event("resize"));
    });
  }

  function initObservatoryToggle() {
    const dashboard = celestialElements("nsCelestialDashboard");
    const button = celestialElements("nsObservatoryToggle");
    if (!dashboard || !button || button.dataset.ready === "1") return;
    button.dataset.ready = "1";
    observatoryVisible = false;
    dashboard.hidden = true;
    dashboard.setAttribute("aria-hidden", "true");
    dashboard.inert = true;
    button.setAttribute("aria-expanded", "false");
    button.classList.remove("is-active");

    const title = celestialElements("nsObservatoryToggleTitle");
    const subtitle = celestialElements("nsObservatoryToggleSubtitle");
    const state = celestialElements("nsObservatoryToggleState");
    const setVisibility = (visible) => {
      observatoryVisible = Boolean(visible);
      dashboard.hidden = !observatoryVisible;
      dashboard.setAttribute("aria-hidden", String(!observatoryVisible));
      dashboard.inert = !observatoryVisible;
      button.setAttribute("aria-expanded", String(observatoryVisible));
      button.setAttribute("aria-label", observatoryVisible ? "إخفاء مرصد نوسا الفلكي" : "إظهار مرصد نوسا الفلكي");
      button.classList.toggle("is-active", observatoryVisible);
      if (title) title.textContent = observatoryVisible ? "إخفاء مرصد نوسا الفلكي" : "إظهار مرصد نوسا الفلكي";
      if (subtitle) subtitle.textContent = observatoryVisible ? "أخفِ المرصد للعودة إلى مساحة المنتدى" : "خريطة النجوم • البوصلة • الأسطرلاب • كرة الحكايات";
      if (state) state.textContent = observatoryVisible ? "−" : "+";
      if (observatoryVisible) resumeObservatoryActivity();
      else pauseObservatoryActivity();
    };
    button.addEventListener("click", () => setVisibility(!observatoryVisible));
  }

  const nsTopicGlobe = {
    items: [],
    sourceItems: [],
    sourceSection: null,
    sizeMode: "",
    resizeObserver: null,
    titleNodes: [],
    titlePoints: [],
    moonNodes: [],
    keywords: [],
    activeKeyword: "",
    yaw: 0,
    pitch: 0,
    drag: null,
    frame: 0,
    lastFrame: 0,
    stage: null,
    titleLayer: null,
    moonLayer: null
  };

  function celestialElements(id) { return $(id); }

  function initCelestialDashboard() {
    const dashboard = celestialElements("nsCelestialDashboard");
    if (!dashboard || dashboard.dataset.initialized === "1") return;
    dashboard.dataset.initialized = "1";
    nsCelestial.sections = poeticContinents.flatMap((continent) => continent.sections.map((section) => {
      section.feedUrl = section.feedUrl || getSectionFeedUrl(section.url);
      section.continentName = continent.name;
      section.accent = continent.accent || "#d9bd83";
      section.items = Array.isArray(section.items) ? section.items : [];
      section.count = null;
      section.loaded = false;
      return section;
    }));

    const sectionCount = celestialElements("nsCelestialSectionCount");
    if (sectionCount) sectionCount.textContent = String(nsCelestial.sections.length);
    buildCelestialStarMap();
    initTopicGlobe();
    attachCelestialInstrument(celestialElements("nsCelestialCompassFace"), "compass");
    attachCelestialInstrument(celestialElements("nsCelestialAstrolabeHandle"), "astrolabe");
    const previous = celestialElements("nsCelestialPrev");
    const next = celestialElements("nsCelestialNext");
    if (previous) previous.addEventListener("click", () => stepCelestialHeadline(-1));
    if (next) next.addEventListener("click", () => stepCelestialHeadline(1));
    renderCelestialChart();
    syncCelestialFeed(null, []);
    setCelestialLive("تُحمّل خلاصات الأقسام الآن");
    loadAllCelestialStats();
    // Heavy observatory animation and statistics polling start only after the user reveals it.
  }

  function initTopicGlobe() {
    nsTopicGlobe.stage = celestialElements("nsTopicGlobeStage");
    nsTopicGlobe.titleLayer = celestialElements("nsTopicTitleLayer");
    nsTopicGlobe.moonLayer = celestialElements("nsTopicMoonLayer");
    const clearButton = celestialElements("nsTopicGlobeClear");
    if (!nsTopicGlobe.stage || !nsTopicGlobe.titleLayer || !nsTopicGlobe.moonLayer) return;
    if (nsTopicGlobe.stage.dataset.ready === "1") return;
    nsTopicGlobe.stage.dataset.ready = "1";

    const scheduleTopicGlobeResize = () => {
      if (!nsTopicGlobe.sourceItems.length) return;
      const nextMode = topicGlobeDisplaySettings(nsTopicGlobe.stage.clientWidth || 720).mode;
      if (nextMode === nsTopicGlobe.sizeMode || nsTopicGlobe.resizePending) return;
      nsTopicGlobe.resizePending = true;
      window.requestAnimationFrame(() => {
        nsTopicGlobe.resizePending = false;
        renderTopicGlobe(nsTopicGlobe.sourceItems, nsTopicGlobe.sourceSection);
      });
    };
    if (typeof ResizeObserver === "function") {
      nsTopicGlobe.resizeObserver = new ResizeObserver(scheduleTopicGlobeResize);
      nsTopicGlobe.resizeObserver.observe(nsTopicGlobe.stage);
    } else {
      window.addEventListener("resize", scheduleTopicGlobeResize, { passive: true });
    }

    if (clearButton) clearButton.addEventListener("click", () => {
      nsTopicGlobe.activeKeyword = "";
      applyTopicKeywordFilter();
    });

    nsTopicGlobe.stage.addEventListener("pointerdown", (event) => {
      if (event.target.closest("button")) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      nsTopicGlobe.drag = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
      if (nsTopicGlobe.stage.setPointerCapture) nsTopicGlobe.stage.setPointerCapture(event.pointerId);
    });
    nsTopicGlobe.stage.addEventListener("pointermove", (event) => {
      const drag = nsTopicGlobe.drag;
      if (!drag || drag.id !== event.pointerId) return;
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 2) drag.moved = true;
      nsTopicGlobe.yaw += dx * 0.006;
      nsTopicGlobe.pitch = Math.max(-0.72, Math.min(0.72, nsTopicGlobe.pitch + dy * 0.004));
      drag.x = event.clientX;
      drag.y = event.clientY;
      if (drag.moved) nsTopicGlobe.stage.classList.add("ns-topic-dragging");
    });
    const finishTopicDrag = (event) => {
      if (!nsTopicGlobe.drag || (event && event.pointerId !== nsTopicGlobe.drag.id)) return;
      const pointerId = nsTopicGlobe.drag.id;
      nsTopicGlobe.drag = null;
      nsTopicGlobe.stage.classList.remove("ns-topic-dragging");
      try {
        if (typeof nsTopicGlobe.stage.hasPointerCapture === "function" && nsTopicGlobe.stage.hasPointerCapture(pointerId)) {
          nsTopicGlobe.stage.releasePointerCapture(pointerId);
        }
      } catch (_) {}
    };
    nsTopicGlobe.stage.addEventListener("pointerup", finishTopicDrag);
    nsTopicGlobe.stage.addEventListener("pointercancel", finishTopicDrag);
    nsTopicGlobe.stage.addEventListener("lostpointercapture", finishTopicDrag);
    if (observatoryVisible && !reduceMotion && !nsTopicGlobe.frame) nsTopicGlobe.frame = window.requestAnimationFrame(animateTopicGlobe);
    else if (observatoryVisible) updateTopicGlobe(performance.now());
  }

  const topicStopWords = new Set((
    "في من على الى إلى عن مع هذا هذه ذلك تلك هو هي هم هن كان كانت يكون تكون تم قد ما لا لم لن ان أن او أو ثم كما حيث عند بين بعد قبل كل بعض جدا جداً اكثر أكثر أقل هناك هنا الذي التي الذين اللاتي الذيان التى كانه بها لها له لهم كما لكن بل إن إذا اذا حتى اما أما فقط حول ضمن عبر لدى ضد كلما أي اى يا نحن انت أنت انتم أنتم انا أنا موضوع موضوعات المنتدى منتدى نوسا البحر جديد جديدة اليوم أمس امس عام عاما سنة سنوات قسم أقسام مشاركة بواسطة صاحب الموضوع"
  ).split(/\s+/u));

  function topicPlainText(value) {
    if (!value) return "";
    const parser = new DOMParser();
    const doc = parser.parseFromString(String(value), "text/html");
    return (doc.body ? doc.body.textContent : String(value))
      .replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/gu, " ")
      .replace(/[\u0640\u064b-\u065f\u0670]/gu, "")
      .replace(/\s+/gu, " ").trim();
  }

  function topicWordsFromItem(item) {
    const source = [item.title || "", topicPlainText(item.description || ""), topicPlainText(item.content || "")].join(" ");
    const words = source.toLocaleLowerCase("ar").match(/[\p{L}\p{N}]{3,}/gu) || [];
    return Array.from(new Set(words.map((word) => word.normalize("NFC")).filter((word) =>
      !topicStopWords.has(word) && !/^\d+$/u.test(word)
    )));
  }

  function makeTopicSpherePoints(count) {
    const points = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let index = 0; index < count; index += 1) {
      const y = 1 - (2 * (index + 0.5)) / Math.max(1, count);
      const radius = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * index;
      points.push({ x: Math.cos(theta) * radius, y, z: Math.sin(theta) * radius });
    }
    return points;
  }

  function topicGlobeDisplaySettings(width) {
    if (width < 125) return { mode: "micro", maxTitles: 4, maxKeywords: 2 };
    if (width < 180) return { mode: "compact", maxTitles: 5, maxKeywords: 3 };
    if (width < 280) return { mode: "medium", maxTitles: 8, maxKeywords: 5 };
    return { mode: "wide", maxTitles: 16, maxKeywords: 9 };
  }

  function renderTopicGlobe(items, section) {
    const titleLayer = nsTopicGlobe.titleLayer || celestialElements("nsTopicTitleLayer");
    const moonLayer = nsTopicGlobe.moonLayer || celestialElements("nsTopicMoonLayer");
    if (!titleLayer || !moonLayer) return;
    nsTopicGlobe.sourceItems = Array.isArray(items) ? items.slice(0, 32) : [];
    nsTopicGlobe.sourceSection = section || null;
    const displaySettings = topicGlobeDisplaySettings((nsTopicGlobe.stage && nsTopicGlobe.stage.clientWidth) || 720);
    nsTopicGlobe.sizeMode = displaySettings.mode;
    nsTopicGlobe.items = nsTopicGlobe.sourceItems.slice(0, displaySettings.maxTitles);
    nsTopicGlobe.titleNodes = [];
    nsTopicGlobe.moonNodes = [];
    nsTopicGlobe.titlePoints = makeTopicSpherePoints(nsTopicGlobe.items.length);
    titleLayer.replaceChildren();
    moonLayer.replaceChildren();

    const countLabel = celestialElements("nsTopicGlobeCount");
    const hint = celestialElements("nsTopicGlobeHint");
    if (countLabel) countLabel.textContent = nsTopicGlobe.items.length
      ? nsTopicGlobe.items.length + " عنواناً معروضاً • " + (section ? section.name : "كل المنتدى")
      : "لا توجد عناوين حالياً";

    if (!nsTopicGlobe.items.length) {
      const empty = document.createElement("div");
      empty.className = "ns-topic-empty";
      empty.textContent = "ستظهر عناوين الموضوعات هنا فور وصول خلاصة القسم.";
      titleLayer.appendChild(empty);
      if (hint) hint.textContent = "اختر نجمة من خريطة الأقسام أو قسماً من البوصلة لاستحضار عناوينه.";
      nsTopicGlobe.keywords = [];
      nsTopicGlobe.activeKeyword = "";
      applyTopicKeywordFilter();
      return;
    }

    const keywordCounts = new Map();
    nsTopicGlobe.items.forEach((item, index) => {
      item._nawasaTopicWords = topicWordsFromItem(item);
      item._nawasaTopicIndex = index;
      item._nawasaTopicText = topicPlainText(item.title || "");
      item._nawasaSection = section || null;
      item._nawasaSectionUrl = section ? section.url : (item.sectionUrl || "");
      item._nawasaTopicWords.forEach((word) => keywordCounts.set(word, (keywordCounts.get(word) || 0) + 1));

      const node = document.createElement("button");
      node.type = "button";
      node.className = "ns-topic-title-node";
      node.dir = "rtl";
      node.lang = "ar";
      node.textContent = item.title || "موضوع من المنتدى";
      node.title = "فتح الموضوع: " + (item.title || "موضوع من المنتدى");
      node.setAttribute("aria-label", node.title);
      node.addEventListener("click", () => openArticle(item));
      titleLayer.appendChild(node);
      nsTopicGlobe.titleNodes.push(node);
    });

    nsTopicGlobe.keywords = Array.from(keywordCounts.entries())
      .filter(([word]) => word.length > 2)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "ar"))
      .slice(0, displaySettings.maxKeywords)
      .map(([word, weight], index) => ({ word, weight, index }));

    if (nsTopicGlobe.activeKeyword && !nsTopicGlobe.keywords.some((keyword) => keyword.word === nsTopicGlobe.activeKeyword)) {
      nsTopicGlobe.activeKeyword = "";
    }
    nsTopicGlobe.keywords.forEach((keyword, index) => {
      const moon = document.createElement("button");
      moon.type = "button";
      moon.className = "ns-topic-moon";
      moon.textContent = keyword.word;
      moon.dataset.keyword = keyword.word;
      moon.title = "إبراز الموضوعات المرتبطة بكلمة: " + keyword.word;
      moon.setAttribute("aria-pressed", "false");
      moon.addEventListener("click", () => {
        nsTopicGlobe.activeKeyword = nsTopicGlobe.activeKeyword === keyword.word ? "" : keyword.word;
        applyTopicKeywordFilter();
      });
      moonLayer.appendChild(moon);
      nsTopicGlobe.moonNodes.push(moon);
    });
    if (hint) hint.textContent = "اضغط على عنوان لفتح الموضوع، أو على قمر دلالي لإبراز الموضوعات التي تتضمن كلمته.";
    applyTopicKeywordFilter();
    updateTopicGlobe(performance.now());
    if (observatoryVisible && !reduceMotion && !nsTopicGlobe.frame) nsTopicGlobe.frame = window.requestAnimationFrame(animateTopicGlobe);
  }

  function applyTopicKeywordFilter() {
    const keyword = nsTopicGlobe.activeKeyword;
    nsTopicGlobe.titleNodes.forEach((node, index) => {
      const item = nsTopicGlobe.items[index];
      const matches = !keyword || (item && item._nawasaTopicWords && item._nawasaTopicWords.includes(keyword));
      node.classList.toggle("ns-topic-match", Boolean(keyword && matches));
      node.classList.toggle("ns-topic-dim", Boolean(keyword && !matches));
      node.setAttribute("aria-label", (matches ? "موضوع مرتبط: " : "موضوع: ") + (item ? item.title : node.textContent));
    });
    nsTopicGlobe.moonNodes.forEach((moon) => {
      const selected = moon.dataset.keyword === keyword;
      moon.classList.toggle("ns-moon-active", selected);
      moon.setAttribute("aria-pressed", selected ? "true" : "false");
    });
    const clear = celestialElements("nsTopicGlobeClear");
    if (clear) {
      clear.classList.toggle("ns-filter-active", Boolean(keyword));
      clear.setAttribute("aria-pressed", keyword ? "true" : "false");
      clear.textContent = keyword ? "إلغاء تصفية: " + keyword : "إظهار كل العناوين";
    }
    const hint = celestialElements("nsTopicGlobeHint");
    if (hint && keyword) {
      const matchCount = nsTopicGlobe.items.filter((item) => item._nawasaTopicWords && item._nawasaTopicWords.includes(keyword)).length;
      hint.textContent = "الكلمة المختارة: «" + keyword + "» — " + matchCount + " موضوعاً مرتبطاً. اضغط القمر نفسه لإلغاء التصفية.";
    }
  }

  function updateTopicGlobe(time) {
    const stage = nsTopicGlobe.stage;
    if (!stage) return;
    const width = stage.clientWidth || 720;
    const height = stage.clientHeight || 350;
    const centerX = width / 2;
    const centerY = height / 2;
    const sphereRadiusFactor = width < 125 ? .24 : (width < 180 ? .28 : (width < 280 ? .30 : .23));
    const radius = Math.min(width * sphereRadiusFactor, height * (width < 180 ? .31 : .39), 165);
    const autoYaw = reduceMotion ? 0 : time * 0.00011;
    const angle = nsTopicGlobe.yaw + autoYaw;
    const cp = Math.cos(nsTopicGlobe.pitch);
    const sp = Math.sin(nsTopicGlobe.pitch);
    const ca = Math.cos(angle);
    const sa = Math.sin(angle);

    nsTopicGlobe.titleNodes.forEach((node, index) => {
      const point = nsTopicGlobe.titlePoints[index];
      if (!point) return;
      const x = point.x * ca + point.z * sa;
      const z0 = -point.x * sa + point.z * ca;
      const y = point.y * cp - z0 * sp;
      const z = point.y * sp + z0 * cp;
      const depth = (z + 1) / 2;
      const scale = 0.70 + depth * 0.42;
      const visible = z > -0.23;
      const opacity = Math.max(0.03, Math.min(1, (z + 0.28) * 2.2));
      node.style.left = centerX + "px";
      node.style.top = centerY + "px";
      node.style.transform = "translate3d(" + (x * radius * 1.13).toFixed(1) + "px," + (-y * radius * .92).toFixed(1) + "px," + (z * 45).toFixed(1) + "px) translate(-50%,-50%) scale(" + scale.toFixed(3) + ")";
      node.style.opacity = String(opacity);
      node.style.zIndex = String(10 + Math.round(depth * 100));
      node.style.visibility = visible ? "visible" : "hidden";
      node.style.pointerEvents = visible && opacity > .24 ? "auto" : "none";
    });

    const moonCount = nsTopicGlobe.moonNodes.length;
    const moonRadiusFactor = width < 125 ? .18 : (width < 180 ? .21 : (width < 260 ? .27 : (width < 380 ? .31 : .39)));
    const moonRadiusX = Math.min(width * moonRadiusFactor, 310);
    const moonRadiusY = Math.min(height * (width < 180 ? .23 : (width < 260 ? .28 : .34)), 145);
    nsTopicGlobe.moonNodes.forEach((moon, index) => {
      const speed = 0.00016 + (index % 3) * 0.000035;
      const theta = (Math.PI * 2 * index / Math.max(1, moonCount)) + time * speed + nsTopicGlobe.yaw * .35;
      const tilt = index % 2 ? .48 : -.38;
      const x = Math.cos(theta) * moonRadiusX;
      const y = Math.sin(theta) * moonRadiusY + Math.sin(theta + tilt) * 13;
      const z = Math.sin(theta) * 0.5 + Math.cos(theta * .7) * .2;
      const scale = 0.78 + (z + 1) * .17;
      moon.style.left = centerX + "px";
      moon.style.top = centerY + "px";
      moon.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px," + (z * 35).toFixed(1) + "px) translate(-50%,-50%) scale(" + scale.toFixed(3) + ")";
      moon.style.zIndex = String(130 + Math.round((z + 1) * 10));
      moon.style.setProperty("--moon-depth", String(.76 + (z + 1) * .12));
    });
  }

  function animateTopicGlobe(time) {
    if (!nsTopicGlobe.stage || !observatoryVisible || document.hidden) { nsTopicGlobe.frame = 0; return; }
    if (time - nsTopicGlobe.lastFrame > 32) {
      updateTopicGlobe(time);
      nsTopicGlobe.lastFrame = time;
    }
    if (!reduceMotion) nsTopicGlobe.frame = window.requestAnimationFrame(animateTopicGlobe);
    else nsTopicGlobe.frame = 0;
  }

  function setCelestialLive(message, isError) {
    const node = celestialElements("nsCelestialLiveText");
    const live = root.querySelector(".ns-celestial-live");
    if (node) node.textContent = message;
    if (live) live.classList.toggle("ns-celestial-error", !!isError);
  }

  function sectionStarIcon(section) {
    const name = String((section && section.name) || "");
    const group = String((section && section.continentName) || "");
    const text = name + " " + group;
    const rules = [
      [/إسلام|ذكر|دين|مسجد|نور/u, "☪"],
      [/فضفضة|بوح|خواطر|شعر|أدب|إبداع/u, "✒"],
      [/قهوة/u, "☕"],
      [/عام|لقاء|حديث/u, "💬"],
      [/مكتبة|كتاب|قراءة/u, "📚"],
      [/علم|بحث|اكتشاف|معرفة/u, "🔬"],
      [/تعليم|درس|مدرسة/u, "🎓"],
      [/كمبيوتر|حاسوب|برامج/u, "💻"],
      [/برمج|شيفر|لغات/u, "⌘"],
      [/ألعاب|لعب|مغامر/u, "🎮"],
      [/جوال|هاتف|موبايل/u, "📱"],
      [/سينما|أفلام|شاشة/u, "🎬"],
      [/أغان|أغاني|فيديو|نغم/u, "♫"],
      [/هو وهي|إنساني|حكايات/u, "♡"],
      [/طبخ|طهي|نكهات/u, "♨"],
      [/طبي|صحة|عافية/u, "✚"],
      [/فن|فنون|صورة|موسيقى/u, "✿"]
    ];
    for (const [pattern, icon] of rules) if (pattern.test(text)) return icon;
    return "✦";
  }

  function compactSectionLabel(section) {
    let name = String((section && section.name) || "");
    const substitutions = [
      [/^المنتدى\s+/u, ""],
      [/^منتدى\s+/u, ""],
      [/وبرامجه/u, ""],
      [/والفيديو كليب/u, ""],
      [/الزمن الجميل/u, "القديمة"]
    ];
    substitutions.forEach(([pattern, replacement]) => { name = name.replace(pattern, replacement); });
    return name.trim();
  }

  function buildCelestialStarMap() {
    const map = celestialElements("nsCelestialStarMap");
    const nodes = celestialElements("nsCelestialStarNodes");
    const lines = celestialElements("nsCelestialStarLines");
    if (!map || !nodes || !lines) return;
    nodes.replaceChildren();
    lines.replaceChildren();

    const sections = nsCelestial.sections;
    const count = sections.length;
    if (!count) return;

    // Assemble the orbit artwork and section badges into one manually rotatable layer.
    let rotator = map.querySelector(".ns-star-map-rotator");
    if (!rotator) {
      rotator = document.createElement("div");
      rotator.className = "ns-star-map-rotator";
      map.appendChild(rotator);
    } else {
      rotator.replaceChildren();
    }
    rotator.style.setProperty("--star-map-rotation", "0deg");
    rotator.style.setProperty("--star-counter-rotation", "0deg");

    const orbitLayer = document.createElement("div");
    orbitLayer.className = "ns-star-static-orbits";
    [
      { w: 54, h: 48 },
      { w: 72, h: 66 },
      { w: 90, h: 84 }
    ].forEach((size, index) => {
      const ring = document.createElement("span");
      ring.className = "ns-star-static-orbit ns-star-static-orbit-" + (index + 1);
      ring.style.width = size.w + "%";
      ring.style.height = size.h + "%";
      orbitLayer.appendChild(ring);
    });

    const svgNS = "http://www.w3.org/2000/svg";
    lines.setAttribute("viewBox", "0 0 1000 540");
    lines.replaceChildren();
    const ellipseNodes = [];
    for (let i = 0; i < 3; i += 1) {
      const ellipse = document.createElementNS(svgNS, "ellipse");
      ellipse.setAttribute("cx", "500");
      ellipse.setAttribute("cy", "270");
      ellipse.setAttribute("class", "ns-star-orbit-line ns-star-orbit-line-" + (i + 1));
      lines.appendChild(ellipse);
      ellipseNodes.push(ellipse);
    }
    const constellationPath = document.createElementNS(svgNS, "path");
    constellationPath.setAttribute("class", "ns-star-constellation-path");
    lines.appendChild(constellationPath);
    const spokeLayer = document.createElementNS(svgNS, "g");
    lines.appendChild(spokeLayer);

    const nodeButtons = [];
    sections.forEach((section, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "ns-star-node";
      button.style.setProperty("--star-accent", section.accent || "#75d39b");
      button.dataset.sectionUrl = section.url;
      button.title = "استكشف " + section.name + " — " + section.continentName;
      button.setAttribute("aria-label", "فتح قسم " + section.name);
      button.setAttribute("aria-pressed", "false");

      const content = document.createElement("span");
      content.className = "ns-star-node-content";
      const icon = document.createElement("span");
      icon.className = "ns-star-node-orb ns-star-node-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = sectionStarIcon(section);
      const label = document.createElement("span");
      label.className = "ns-star-node-label";
      label.textContent = section.name;
      content.append(icon, label);
      button.appendChild(content);
      button.addEventListener("click", () => selectCelestialSection(index, true));
      nodes.appendChild(button);
      nodeButtons.push(button);
    });

    function radiiForWidth(width) {
      if (width < 150) return [{ x: 14, y: 17 }, { x: 21, y: 25 }, { x: 27, y: 33 }];
      if (width < 380) return [{ x: 18, y: 22 }, { x: 25, y: 31 }, { x: 32, y: 39 }];
      if (width < 620) return [{ x: 23, y: 24 }, { x: 31, y: 34 }, { x: 38, y: 42 }];
      return [{ x: 26, y: 25 }, { x: 34, y: 36 }, { x: 40, y: 45 }];
    }

    function layoutStarNodes() {
      // The dashboard starts hidden, so use the live container width as a fallback
      // and recalculate as soon as ResizeObserver sees its real displayed width.
      const width = map.clientWidth || root.clientWidth || 520;
      const compact = width < 380;
      map.classList.toggle("ns-star-map-compact", compact);
      const radii = radiiForWidth(width);
      const ringSlots = [0, 0, 0];
      const ringTotals = [0, 0, 0];
      sections.forEach((_, index) => { ringTotals[index % 3] += 1; });
      const coords = [];
      nodeButtons.forEach((button, index) => {
        const ringIndex = index % 3;
        const slot = ringSlots[ringIndex]++;
        const slots = ringTotals[ringIndex];
        const angle = (-90 + slot * 360 / Math.max(1, slots) + ringIndex * 9) * Math.PI / 180;
        const radius = radii[ringIndex];
        const x = 50 + Math.cos(angle) * radius.x;
        const y = 50 + Math.sin(angle) * radius.y;
        button.style.setProperty("--star-node-x", x.toFixed(2) + "%");
        button.style.setProperty("--star-node-y", y.toFixed(2) + "%");
        const label = button.querySelector(".ns-star-node-label");
        if (label) label.textContent = compact ? compactSectionLabel(sections[index]) : sections[index].name;
        coords.push({ x: 500 + Math.cos(angle) * radius.x * 10, y: 270 + Math.sin(angle) * radius.y * 5.4 });
      });
      radii.forEach((radius, index) => {
        ellipseNodes[index].setAttribute("rx", String(radius.x * 10));
        ellipseNodes[index].setAttribute("ry", String(radius.y * 5.4));
      });
      constellationPath.setAttribute("d", coords.map((point, index) =>
        (index ? "L" : "M") + point.x.toFixed(1) + " " + point.y.toFixed(1)
      ).join(" "));
      spokeLayer.replaceChildren();
      coords.forEach((point, index) => {
        if (index % 2 !== 0) return;
        const spoke = document.createElementNS(svgNS, "path");
        spoke.setAttribute("class", "ns-star-spoke");
        spoke.setAttribute("d", "M500 270 L" + point.x.toFixed(1) + " " + point.y.toFixed(1));
        spokeLayer.appendChild(spoke);
      });
    }

    rotator.append(lines, orbitLayer);
    map.append(rotator, nodes);
    map.classList.add("ns-star-map-manual");
    layoutStarNodes();

    if (map._nsStarMapResizeObserver) map._nsStarMapResizeObserver.disconnect();
    if (typeof ResizeObserver === "function") {
      map._nsStarMapResizeObserver = new ResizeObserver(() => layoutStarNodes());
      map._nsStarMapResizeObserver.observe(map);
    }
    window.requestAnimationFrame(layoutStarNodes);

    if (map.dataset.manualDragReady !== "1") {
      map.dataset.manualDragReady = "1";
      let drag = null;
      let rotation = 0;
      map.addEventListener("pointerdown", (event) => {
        if (event.pointerType !== "mouse" || event.button !== 0) return;
        if (event.target.closest(".ns-star-node,button,a,input")) return;
        drag = { pointerId: event.pointerId, startX: event.clientX, startRotation: rotation, moved: false };
        map.classList.add("ns-star-map-grabbing");
        try { map.setPointerCapture(event.pointerId); } catch (error) { /* pointer capture may be unavailable */ }
      });
      map.addEventListener("pointermove", (event) => {
        if (!drag || drag.pointerId !== event.pointerId) return;
        const dx = event.clientX - drag.startX;
        if (Math.abs(dx) > 2) drag.moved = true;
        if (!drag.moved) return;
        rotation = drag.startRotation + dx * 0.48;
        rotator.style.setProperty("--star-map-rotation", rotation.toFixed(2) + "deg");
        rotator.style.setProperty("--star-counter-rotation", (-rotation).toFixed(2) + "deg");
        nodes.style.setProperty("--star-map-rotation", rotation.toFixed(2) + "deg");
        nodes.style.setProperty("--star-counter-rotation", (-rotation).toFixed(2) + "deg");
        map.setAttribute("aria-label", "خريطة الأقسام الدوارة يدوياً؛ زاوية العرض " + Math.round(((rotation % 360) + 360) % 360) + " درجة");
      });
      const finishMapDrag = (event) => {
        if (!drag || (event && event.pointerId !== drag.pointerId)) return;
        const pointerId = drag.pointerId;
        drag = null;
        map.classList.remove("ns-star-map-grabbing");
        if (map.hasPointerCapture && map.hasPointerCapture(pointerId)) {
          try { map.releasePointerCapture(pointerId); } catch (error) { /* already released */ }
        }
      };
      map.addEventListener("pointerup", finishMapDrag);
      map.addEventListener("pointercancel", finishMapDrag);
      map.addEventListener("lostpointercapture", finishMapDrag);
    }
  }

  function attachCelestialInstrument(element, instrument) {
    if (!element || element.dataset.dragReady === "1") return;
    element.dataset.dragReady = "1";
    let drag = null;
    const getAngle = (event) => {
      const rect = element.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      return Math.atan2(event.clientY - y, event.clientX - x) * 180 / Math.PI;
    };
    element.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      drag = { pointerId: event.pointerId, startAngle: getAngle(event), startRotation: nsCelestial.rotation, moved: false };
      if (element.setPointerCapture) {
        try { element.setPointerCapture(event.pointerId); } catch (error) { /* capture may be unavailable */ }
      }
      element.classList.add("ns-instrument-dragging");
      event.preventDefault();
    });
    element.addEventListener("pointermove", (event) => {
      if (!drag || drag.pointerId !== event.pointerId) return;
      const delta = getAngle(event) - drag.startAngle;
      let normalizedDelta = delta;
      if (normalizedDelta > 180) normalizedDelta -= 360;
      if (normalizedDelta < -180) normalizedDelta += 360;
      if (Math.abs(normalizedDelta) > 2) drag.moved = true;
      if (!drag.moved) return;
      nsCelestial.rotation = drag.startRotation + normalizedDelta;
      updateCelestialInstrumentRotation();
      const index = celestialIndexFromRotation(nsCelestial.rotation);
      scheduleCelestialSelection(index);
      if (event.cancelable) event.preventDefault();
    });
    const finish = (event) => {
      if (!drag || (event && typeof event.pointerId === "number" && drag.pointerId !== event.pointerId)) return;
      const moved = drag.moved;
      drag = null;
      element.classList.remove("ns-instrument-dragging");
      if (moved) {
        const index = celestialIndexFromRotation(nsCelestial.rotation);
        selectCelestialSection(index, true);
      }
    };
    element.addEventListener("pointerup", finish);
    element.addEventListener("pointercancel", finish);
    element.addEventListener("lostpointercapture", finish);
    element.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
      event.preventDefault();
      const step = (event.key === "ArrowRight" || event.key === "ArrowUp") ? 1 : -1;
      const next = (nsCelestial.selectedIndex + step + nsCelestial.sections.length) % nsCelestial.sections.length;
      nsCelestial.rotation = next * 360 / nsCelestial.sections.length;
      updateCelestialInstrumentRotation();
      selectCelestialSection(next, true);
    });
  }

  function celestialIndexFromRotation(rotation) {
    const count = nsCelestial.sections.length || 1;
    const step = 360 / count;
    const normalized = ((rotation % 360) + 360) % 360;
    return Math.floor((normalized + step / 2) / step) % count;
  }

  function updateCelestialInstrumentRotation() {
    const compass = celestialElements("nsCelestialCompassNeedle");
    const astro = celestialElements("nsCelestialAstroRotor");
    if (compass) compass.style.transform = "rotate(" + nsCelestial.rotation + "deg)";
    if (astro) astro.style.transform = "rotate(" + nsCelestial.rotation + "deg)";
  }

  function scheduleCelestialSelection(index) {
    const section = nsCelestial.sections[index];
    if (!section) return;
    previewCelestialSelection(index);
    if (nsCelestial.pendingLoadTimer) window.clearTimeout(nsCelestial.pendingLoadTimer);
    nsCelestial.pendingLoadTimer = window.setTimeout(() => {
      nsCelestial.pendingLoadTimer = 0;
      selectCelestialSection(index, true);
    }, 520);
  }

  function previewCelestialSelection(index) {
    const section = nsCelestial.sections[index];
    if (!section) return;
    nsCelestial.selectedIndex = index;
    updateCelestialSelectionUI(section, index);
  }

  function selectCelestialSection(index, shouldLoad) {
    if (!nsCelestial.sections.length) return;
    const safeIndex = ((index % nsCelestial.sections.length) + nsCelestial.sections.length) % nsCelestial.sections.length;
    const section = nsCelestial.sections[safeIndex];
    nsCelestial.selectedIndex = safeIndex;
    nsCelestial.currentSection = section;
    nsCelestial.rotation = safeIndex * 360 / nsCelestial.sections.length;
    updateCelestialInstrumentRotation();
    updateCelestialSelectionUI(section, safeIndex);
    if (section.items && section.items.length) renderCelestialHeadlines(section.items, section);
    else renderCelestialHeadlines([], section);
    setCelestialLive("تم تحديد " + section.name);
    if (shouldLoad) {
      if (nsCelestial.pendingLoadTimer) window.clearTimeout(nsCelestial.pendingLoadTimer);
      nsCelestial.pendingLoadTimer = 0;
      loadFeed(section.feedUrl || getSectionFeedUrl(section.url), section);
    }
  }

  function updateCelestialSelectionUI(section, index) {
    const name = section ? section.name : "كل الأقسام";
    const selectedName = celestialElements("nsCelestialSelectedName");
    const compassReadout = celestialElements("nsCelestialCompassReadout");
    const compassCount = celestialElements("nsCelestialCompassCount");
    const astroReadout = celestialElements("nsCelestialAstroReadout");
    const headlineSection = celestialElements("nsCelestialHeadlinesSection");
    const sectionLink = celestialElements("nsCelestialOpenSection");
    if (selectedName) selectedName.textContent = name;
    if (compassReadout) compassReadout.textContent = name;
    if (astroReadout) astroReadout.textContent = name;
    if (compassCount) compassCount.textContent = section ? ((section.count === null ? "جارٍ احتساب الموضوعات" : section.count + " موضوعاً في الخلاصة") + " • " + section.continentName) : "خلاصة المنتدى بالكامل";
    if (headlineSection) headlineSection.textContent = section ? section.name : "آخر موضوعات المنتدى بالكامل";
    if (sectionLink) {
      sectionLink.href = section ? section.url : "https://nawasa-elbahr.yoo7.com/forum";
      sectionLink.textContent = section ? "زيارة القسم ↗" : "زيارة المنتدى ↗";
    }
    const starNodes = celestialElements("nsCelestialStarNodes");
    if (starNodes) starNodes.querySelectorAll(".ns-star-node").forEach((node) => {
      const selected = !!section && node.dataset.sectionUrl === section.url;
      node.classList.toggle("ns-selected", selected);
      node.setAttribute("aria-pressed", selected ? "true" : "false");
    });
    const bars = celestialElements("nsCelestialChartBars");
    if (bars) bars.querySelectorAll(".ns-chart-row").forEach((row) => {
      const selected = !!section && row.dataset.sectionUrl === section.url;
      row.classList.toggle("ns-selected", selected);
      row.setAttribute("aria-pressed", selected ? "true" : "false");
    });
    const compass = celestialElements("nsCelestialCompassFace");
    const astro = celestialElements("nsCelestialAstrolabeHandle");
    [compass, astro].forEach((el) => {
      if (el) {
        el.setAttribute("aria-valuenow", String((typeof index === "number" ? index : 0) + 1));
        el.setAttribute("aria-valuetext", name);
      }
    });
  }

  function renderCelestialChart() {
    const host = celestialElements("nsCelestialChartBars");
    if (!host) return;
    host.replaceChildren();
    const values = nsCelestial.sections.map((section) => Number.isFinite(section.count) ? section.count : null);
    const max = Math.max(1, ...values.filter((value) => value !== null));
    nsCelestial.sections.forEach((section) => {
      const row = document.createElement("button");
      row.type = "button";
      row.className = "ns-chart-row";
      row.dataset.sectionUrl = section.url;
      row.title = "عرض موضوعات " + section.name;
      const name = document.createElement("span");
      name.className = "ns-chart-row-name";
      name.textContent = section.name;
      const track = document.createElement("span");
      track.className = "ns-chart-track";
      const fill = document.createElement("i");
      fill.className = "ns-chart-fill";
      fill.style.setProperty("--bar-accent", section.accent);
      fill.style.width = section.count === null ? "0%" : Math.max(section.count > 0 ? 4 : 0, section.count / max * 100) + "%";
      track.appendChild(fill);
      const count = document.createElement("span");
      count.className = "ns-chart-row-count";
      count.textContent = section.count === null ? "—" : String(section.count);
      row.append(name, track, count);
      row.addEventListener("click", () => selectCelestialSection(nsCelestial.sections.indexOf(section), true));
      host.appendChild(row);
    });
    const chartTotal = celestialElements("nsCelestialChartTotal");
    const topicTotal = celestialElements("nsCelestialTopicCount");
    const total = values.reduce((sum, value) => sum + (value || 0), 0);
    const ready = values.filter((value) => value !== null).length;
    if (chartTotal) chartTotal.textContent = ready ? String(total) : "—";
    if (topicTotal) topicTotal.textContent = ready ? String(total) : "—";
    updateCelestialSelectionUI(nsCelestial.currentSection, nsCelestial.selectedIndex);
  }

  function renderCelestialHeadlines(items, section) {
    const host = celestialElements("nsCelestialHeadlineList");
    if (!host) return;
    nsCelestial.currentItems = Array.isArray(items) ? items.slice(0, 16) : [];
    nsCelestial.headlineIndex = 0;
    renderTopicGlobe(nsCelestial.currentItems, section || null);
    const title = celestialElements("nsCelestialHeadlinesSection");
    if (title) title.textContent = section ? section.name : "آخر موضوعات المنتدى بالكامل";
    host.replaceChildren();
    if (!nsCelestial.currentItems.length) {
      const empty = document.createElement("div");
      empty.className = "ns-headline-empty";
      empty.textContent = section ? "يجري استحضار موضوعات هذا القسم من خلاصته..." : "تظهر أحدث عناوين المنتدى هنا عند اكتمال الخلاصة.";
      host.appendChild(empty);
      return;
    }
    nsCelestial.currentItems.forEach((item, index) => {
      const row = document.createElement("div");
      row.className = "ns-headline-item" + (index === 0 ? " ns-current" : "");
      const number = document.createElement("span");
      number.className = "ns-headline-number";
      number.textContent = String(index + 1).padStart(2, "0");
      const titleButton = document.createElement("button");
      titleButton.type = "button";
      titleButton.className = "ns-headline-title";
      titleButton.textContent = item.title || "موضوع بلا عنوان";
      titleButton.title = "قراءة الموضوع: " + (item.title || "");
      titleButton.addEventListener("click", () => openArticle(item));
      const sectionButton = document.createElement("button");
      sectionButton.type = "button";
      sectionButton.className = "ns-headline-section";
      sectionButton.textContent = section ? "القسم" : (item.sectionName || "رابط الموضوع");
      sectionButton.title = section ? "عرض موضوعات قسم " + section.name : "فتح الرابط الأصلي للموضوع";
      sectionButton.addEventListener("click", () => {
        const target = section || nsCelestial.sections.find((candidate) => candidate.url === item.sectionUrl);
        if (target) selectCelestialSection(nsCelestial.sections.indexOf(target), true);
        else if (item.link) window.open(item.link, "_blank", "noopener,noreferrer");
      });
      row.append(number, titleButton, sectionButton);
      host.appendChild(row);
    });
  }

  function stepCelestialHeadline(step) {
    const rows = celestialElements("nsCelestialHeadlineList");
    if (!rows || !nsCelestial.currentItems.length) return;
    nsCelestial.headlineIndex = (nsCelestial.headlineIndex + step + nsCelestial.currentItems.length) % nsCelestial.currentItems.length;
    rows.querySelectorAll(".ns-headline-item").forEach((row, index) => row.classList.toggle("ns-current", index === nsCelestial.headlineIndex));
    const current = rows.querySelectorAll(".ns-headline-item")[nsCelestial.headlineIndex];
    if (current && nsCelestial.headlineIndex > 4) {
      // Scroll only the headlines panel. scrollIntoView() can scroll every
      // ancestor, including the forum document, during automatic rotation.
      const listRect = rows.getBoundingClientRect();
      const itemRect = current.getBoundingClientRect();
      const itemTop = itemRect.top - listRect.top + rows.scrollTop;
      const itemBottom = itemTop + current.offsetHeight;
      const visibleTop = rows.scrollTop;
      const visibleBottom = visibleTop + rows.clientHeight;
      let targetTop = visibleTop;
      if (itemTop < visibleTop) targetTop = Math.max(0, itemTop - 8);
      else if (itemBottom > visibleBottom) targetTop = Math.max(0, itemBottom - rows.clientHeight + 8);
      if (targetTop !== visibleTop) {
        rows.scrollTo({ top: targetTop, behavior: reduceMotion ? "auto" : "smooth" });
      }
    }
  }

  function syncCelestialFeed(section, items) {
    if (!celestialElements("nsCelestialDashboard")) return;
    const rawItems = Array.isArray(items) ? items : [];
    const cleanItems = rawItems.slice(0, 16);
    if (section) {
      const cached = nsCelestial.sections.find((candidate) => candidate.url === section.url) || section;
      cached.items = cleanItems;
      cached.count = rawItems.length;
      cached.loaded = true;
      nsCelestial.currentSection = cached;
      nsCelestial.selectedIndex = Math.max(0, nsCelestial.sections.findIndex((candidate) => candidate.url === cached.url));
      nsCelestial.rotation = nsCelestial.selectedIndex * 360 / Math.max(1, nsCelestial.sections.length);
      updateCelestialInstrumentRotation();
      updateCelestialSelectionUI(cached, nsCelestial.selectedIndex);
      renderCelestialHeadlines(cleanItems, cached);
      renderCelestialChart();
    } else {
      nsCelestial.currentSection = null;
      renderCelestialHeadlines(cleanItems, null);
      updateCelestialSelectionUI(null, nsCelestial.selectedIndex);
    }
  }

  async function loadAllCelestialStats() {
    if (nsCelestial.statsBusy || !nsCelestial.sections.length) return;
    nsCelestial.statsBusy = true;
    setCelestialLive("تحديث إحصاءات الأقسام...");
    const queue = nsCelestial.sections.slice();
    let cursor = 0;
    const worker = async () => {
      while (cursor < queue.length) {
        const section = queue[cursor++];
        try {
          const url = new URL(section.feedUrl, forumOrigin);
          if (url.origin !== window.location.origin) throw new Error("خلاصة خارج النطاق");
          const response = await fetch(url.toString(), {
            method: "GET",
            credentials: "same-origin",
            cache: "no-store",
            headers: { "Accept": "application/atom+xml, application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8" }
          });
          if (!response.ok) throw new Error("RSS " + response.status);
          const xmlText = await response.text();
          const allItems = parseForumFeed(xmlText, url.toString()).map((item) => ({ ...item, sectionUrl: section.url, sectionName: section.name }));
          const items = allItems.slice(0, 16);
          section.items = items;
          section.count = allItems.length;
          section.loaded = true;
          if (nsCelestial.currentSection && nsCelestial.currentSection.url === section.url) {
            nsCelestial.currentSection.items = items;
            nsCelestial.currentSection.count = items.length;
            renderCelestialHeadlines(items, section);
          }
        } catch (error) {
          if (!section.loaded) section.count = null;
          console.warn("Nawasa observatory: could not read section feed", section.name, error);
        }
        renderCelestialChart();
      }
    };
    try {
      await Promise.all([worker(), worker(), worker()]);
      nsCelestial.lastUpdated = new Date();
      const updated = celestialElements("nsCelestialUpdated");
      if (updated) updated.textContent = nsCelestial.lastUpdated.toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" });
      const successful = nsCelestial.sections.filter((section) => section.loaded).length;
      setCelestialLive(successful + " من " + nsCelestial.sections.length + " قسماً تم تحديثها");
    } finally {
      nsCelestial.statsBusy = false;
    }
  }


  createFloatingLetters();
  createContinents();
  createSectionAtlas();
  initCelestialDashboard();
  initObservatoryToggle();
  attachSectionAtlasDrag();
  attachGlobeControls();
  updateGlobe(performance.now());
  if (!reduceMotion) globeAnimationFrame = window.requestAnimationFrame(animateGlobe);
  updateFeedScope();
  loadFeed(mainFeedUrl, null);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (globeAnimationFrame) window.cancelAnimationFrame(globeAnimationFrame);
      if (nsTopicGlobe.frame) window.cancelAnimationFrame(nsTopicGlobe.frame);
      globeAnimationFrame = 0;
      nsTopicGlobe.frame = 0;
      return;
    }
    if (!reduceMotion) {
      if (globe && !globeAnimationFrame) globeAnimationFrame = window.requestAnimationFrame(animateGlobe);
      if (observatoryVisible && nsTopicGlobe.stage && !nsTopicGlobe.frame) nsTopicGlobe.frame = window.requestAnimationFrame(animateTopicGlobe);
    } else {
      updateGlobe(performance.now());
      if (observatoryVisible) updateTopicGlobe(performance.now());
    }
  });

  if (window.ResizeObserver && root) {
    let atlasResizeFrame = 0;
    const atlasResizeObserver = new ResizeObserver(() => {
      if (atlasResizeFrame) cancelAnimationFrame(atlasResizeFrame);
      atlasResizeFrame = requestAnimationFrame(() => {
        atlasResizeFrame = 0;
        updateGlobe(performance.now());
        updateTopicGlobe(performance.now());
      });
    });
    atlasResizeObserver.observe(root);
  }

  window.addEventListener("resize", () => {
    if (globeTags.length) updateGlobe(performance.now());
    const cosmos = $("nsRssCosmos");
    const wordOrbit = $("nsRssWordOrbit");
    const glyphOrbit = $("nsRssGlyphOrbit");
    if (cosmos && wordOrbit && glyphOrbit) {
      const scale = Math.max(0.62, Math.min(1, cosmos.clientWidth / 224));
      wordOrbit.style.transform = "scale(" + scale + ")";
      glyphOrbit.style.transform = "scale(" + scale + ")";
    }
  }, { passive: true });
})();

;

/* ===== JAVASCRIPT BLOCK 2 ===== */
(function () {
  "use strict";

  const atlas = document.querySelector("#nawasa-space #nsSectionAtlas");
  if (atlas && atlas.dataset.cursorStyleReady !== "1") {
    atlas.dataset.cursorStyleReady = "1";
    let drag = null;
    const interactiveSelector = "button, a, input, select, textarea, [role='button']";

    atlas.addEventListener("pointerdown", function (event) {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      if (event.target.closest(interactiveSelector)) return;
      drag = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, active: false };
    });

    window.addEventListener("pointermove", function (event) {
      if (!drag || drag.pointerId !== event.pointerId) return;
      const dx = event.clientX - drag.startX;
      const dy = event.clientY - drag.startY;
      if (!drag.active && Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy) * 1.15) {
        drag.active = true;
        document.documentElement.classList.add("ns-atlas-global-dragging");
      }
    });

    function finishDrag(event) {
      if (!drag) return;
      if (event && typeof event.pointerId === "number" && drag.pointerId !== event.pointerId) return;
      drag = null;
      document.documentElement.classList.remove("ns-atlas-global-dragging");
    }
    window.addEventListener("pointerup", finishDrag);
    window.addEventListener("pointercancel", finishDrag);
    window.addEventListener("blur", finishDrag);
  }

  function initReader() {
    const modal = document.getElementById("nsModal");
    const paper = modal && modal.querySelector(".ns-paper");
    const article = document.getElementById("nsArticleContent");
    const viewport = document.getElementById("nsReaderViewport");
    const stage = document.getElementById("nsReaderStage");
    const canvas = document.getElementById("nsAnnotationCanvas");
    if (!modal || !paper || !article || !viewport || !stage || !canvas || modal.dataset.readerReady === "1") return;
    modal.dataset.readerReady = "1";

    const fontDown = document.getElementById("nsFontDown");
    const fontUp = document.getElementById("nsFontUp");
    const fontReset = document.getElementById("nsFontReset");
    const fontSizeOutput = document.getElementById("nsFontSize");
    const penColor = document.getElementById("nsPenColor");
    const penWidth = document.getElementById("nsPenWidth");
    const undoButton = document.getElementById("nsUndoStroke");
    const clearButton = document.getElementById("nsClearStrokes");
    const status = document.getElementById("nsReaderToolStatus");
    const progressBar = document.getElementById("nsReaderProgressBar");

    const defaultFontSize = 20;
    const minFontSize = 15;
    const maxFontSize = 36;
    let currentFontSize = defaultFontSize;
    let activeTool = "";
    let strokes = [];
    let activeStroke = null;
    let cssWidth = 1;
    let cssHeight = 1;
    let lastArticleHTML = article.innerHTML;
    let resizeFrame = 0;

    function setFontSize(value) {
      currentFontSize = Math.max(minFontSize, Math.min(maxFontSize, value));
      modal.style.setProperty("--ns-reader-font-size", currentFontSize + "px");
      if (fontSizeOutput) fontSizeOutput.textContent = currentFontSize + "px";
      scheduleCanvasResize();
    }
    if (fontDown) fontDown.addEventListener("click", function () { setFontSize(currentFontSize - 2); });
    if (fontUp) fontUp.addEventListener("click", function () { setFontSize(currentFontSize + 2); });
    if (fontReset) fontReset.addEventListener("click", function () { setFontSize(defaultFontSize); });
    setFontSize(defaultFontSize);

    function toolLabel(tool) {
      return ({ pen: "القلم", marker: "قلم التمييز", eraser: "الممحاة" })[tool] || "القراءة العادية";
    }
    function setTool(tool) {
      activeTool = activeTool === tool ? "" : tool;
      stage.classList.toggle("ns-drawing", Boolean(activeTool));
      modal.querySelectorAll("[data-reader-tool]").forEach(function (button) {
        button.setAttribute("aria-pressed", button.dataset.readerTool === activeTool ? "true" : "false");
      });
      if (status) {
        status.textContent = activeTool
          ? toolLabel(activeTool) + " مفعّل — ارسم مباشرة فوق صفحة الموضوع. اضغط الأداة مرة أخرى للعودة إلى التمرير."
          : "وضع القراءة العادي مفعّل — اختر القلم أو التمييز لبدء الرسم.";
        status.classList.toggle("is-active", Boolean(activeTool));
      }
      canvas.style.pointerEvents = activeTool ? "auto" : "none";
    }
    modal.querySelectorAll("[data-reader-tool]").forEach(function (button) {
      button.addEventListener("click", function () { setTool(button.dataset.readerTool); });
    });

    function pointFromEvent(event) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: Math.max(0, Math.min(1, (event.clientX - rect.left) / Math.max(1, rect.width))),
        y: Math.max(0, Math.min(1, (event.clientY - rect.top) / Math.max(1, rect.height)))
      };
    }
    function strokeSettings() {
      const width = Number(penWidth && penWidth.value) || 3;
      return {
        tool: activeTool,
        color: (penColor && penColor.value) || "#bd8d34",
        width: activeTool === "marker" ? Math.max(9, width * 3.2) : activeTool === "eraser" ? Math.max(16, width * 5) : width,
        alpha: activeTool === "marker" ? 0.28 : 0.96
      };
    }
    function paintStroke(ctx, stroke) {
      if (!stroke || !stroke.points || !stroke.points.length) return;
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = stroke.width || 3;
      ctx.globalAlpha = stroke.alpha == null ? 1 : stroke.alpha;
      ctx.globalCompositeOperation = stroke.tool === "eraser" ? "destination-out" : "source-over";
      ctx.strokeStyle = stroke.color || "#bd8d34";
      ctx.fillStyle = stroke.color || "#bd8d34";
      const first = stroke.points[0];
      const x0 = first.x * cssWidth;
      const y0 = first.y * cssHeight;
      if (stroke.points.length === 1) {
        ctx.beginPath();
        ctx.arc(x0, y0, Math.max(1, ctx.lineWidth / 2), 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        for (let i = 1; i < stroke.points.length; i++) {
          const point = stroke.points[i];
          ctx.lineTo(point.x * cssWidth, point.y * cssHeight);
        }
        ctx.stroke();
      }
      ctx.restore();
    }
    function redrawCanvas() {
      const dpr = Math.max(1, Math.min(3, window.devicePixelRatio || 1));
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssWidth, cssHeight);
      strokes.forEach(function (stroke) { paintStroke(ctx, stroke); });
      if (activeStroke) paintStroke(ctx, activeStroke);
    }
    function resizeCanvas() {
      const width = Math.max(1, viewport.clientWidth);
      const contentHeight = Math.max(article.scrollHeight, article.offsetHeight, viewport.clientHeight, 180);
      cssWidth = width;
      cssHeight = contentHeight;
      stage.style.minHeight = contentHeight + "px";
      canvas.style.width = width + "px";
      canvas.style.height = contentHeight + "px";
      const dpr = Math.max(1, Math.min(3, window.devicePixelRatio || 1));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(contentHeight * dpr);
      redrawCanvas();
    }
    function scheduleCanvasResize() {
      if (resizeFrame) cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(function () {
        resizeFrame = 0;
        resizeCanvas();
      });
    }

    canvas.addEventListener("pointerdown", function (event) {
      if (!activeTool || event.button !== 0 && event.pointerType === "mouse") return;
      event.preventDefault();
      const settings = strokeSettings();
      activeStroke = Object.assign(settings, { points: [pointFromEvent(event)] });
      if (canvas.setPointerCapture) canvas.setPointerCapture(event.pointerId);
      redrawCanvas();
    });
    canvas.addEventListener("pointermove", function (event) {
      if (!activeStroke) return;
      event.preventDefault();
      activeStroke.points.push(pointFromEvent(event));
      redrawCanvas();
    });
    function finishStroke(event) {
      if (!activeStroke) return;
      if (event && canvas.hasPointerCapture && canvas.hasPointerCapture(event.pointerId)) {
        try { canvas.releasePointerCapture(event.pointerId); } catch (_) {}
      }
      strokes.push(activeStroke);
      activeStroke = null;
      redrawCanvas();
    }
    canvas.addEventListener("pointerup", finishStroke);
    canvas.addEventListener("pointercancel", finishStroke);
    if (undoButton) undoButton.addEventListener("click", function () { strokes.pop(); activeStroke = null; redrawCanvas(); });
    if (clearButton) clearButton.addEventListener("click", function () { strokes = []; activeStroke = null; redrawCanvas(); });

    viewport.addEventListener("scroll", function () {
      const maximum = viewport.scrollHeight - viewport.clientHeight;
      const percent = maximum > 0 ? (viewport.scrollTop / maximum) * 100 : 0;
      if (progressBar) progressBar.style.width = percent + "%";
    }, { passive: true });

    function resetForNewArticle() {
      strokes = [];
      activeStroke = null;
      activeTool = "";
      setTool("");
      viewport.scrollTop = 0;
      if (progressBar) progressBar.style.width = "0%";
      scheduleCanvasResize();
    }
    const articleObserver = new MutationObserver(function () {
      const nextHTML = article.innerHTML;
      if (nextHTML !== lastArticleHTML) {
        lastArticleHTML = nextHTML;
        resetForNewArticle();
      }
      scheduleCanvasResize();
    });
    articleObserver.observe(article, { childList: true, subtree: true, characterData: true, attributes: true });

    if (window.ResizeObserver) {
      const resizeObserver = new ResizeObserver(scheduleCanvasResize);
      resizeObserver.observe(article);
      resizeObserver.observe(viewport);
    }
    article.addEventListener("load", scheduleCanvasResize, true);
    window.addEventListener("resize", scheduleCanvasResize, { passive: true });

    // The primary atlas script owns modal opening, closing, and portalling.
    // This reader layer only resizes its drawing canvas after the single open event.
    modal.addEventListener("ns:reader-open", function () {
      requestAnimationFrame(function () {
        const freshHTML = article.innerHTML;
        if (freshHTML !== lastArticleHTML) {
          lastArticleHTML = freshHTML;
          resetForNewArticle();
        } else {
          viewport.scrollTop = 0;
          scheduleCanvasResize();
        }
        scheduleCanvasResize();
      });
    });

    scheduleCanvasResize();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initReader, { once: true });
  else initReader();
})();
