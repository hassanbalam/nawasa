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
  const $ = (id) => root.querySelector("#" + id);
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const modal = $("nsModal");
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
    const mobile = window.matchMedia("(max-width: 560px)").matches;
    const count = mobile ? 42 : 76;

    for (let i = 0; i < count; i += 1) {
      const letter = document.createElement("span");
      letter.className = "ns-floating-letter";
      letter.textContent = alphabet[Math.floor(Math.random() * alphabet.length)];
      letter.style.setProperty("--letter-size", (mobile ? 12 + Math.random() * 17 : 14 + Math.random() * 24) + "px");
      letter.style.setProperty("--letter-color", colors[i % colors.length]);
      letter.style.setProperty("--orbit-radius", (mobile ? 168 + Math.random() * 105 : 205 + Math.random() * 190) + "px");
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
    if (!item) return;
    currentItem = item;
    lastFocusedElement = document.activeElement;
    $("nsArticleTitle").textContent = item.title || "موضوع جديد";
    $("nsArticleDate").textContent = item.pubDate || "من منتدى نوسا البحر";

    const content = item.content || item.description || "";
    $("nsArticleContent").innerHTML = cleanHTML(content) ||
      "<p>لا يتوفر محتوى الموضوع داخل التغذية. يمكنك الانتقال إلى الموضوع الأصلي لقراءته بالكامل.</p>";

    const articleUrl = item.link || activeFeedUrl || mainFeedUrl;
    $("nsOriginal").href = articleUrl;
    modal.classList.add("ns-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $("nsClose").focus();
  }

  function closeArticle() {
    if (!modal.classList.contains("ns-open")) return;
    modal.classList.remove("ns-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") lastFocusedElement.focus();
  }

  $("nsClose").addEventListener("click", closeArticle);
  modal.addEventListener("click", (event) => {
    if (event.target && event.target.dataset.close === "1") closeArticle();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("ns-open")) closeArticle();
  });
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
      return;
    }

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
      const items = parseForumFeed(xmlText, directFeedUrl.toString());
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
      if ($("nsFeed")) $("nsFeed").replaceChildren();
    }
  }

  const mainFeedButton = $("nsMainFeed");
  if (mainFeedButton) {
    mainFeedButton.addEventListener("click", () => loadFeed(mainFeedUrl, null));
  }

  createFloatingLetters();
  createContinents();
  createSectionAtlas();
  attachSectionAtlasDrag();
  attachGlobeControls();
  updateGlobe(performance.now());
  if (!reduceMotion) globeAnimationFrame = window.requestAnimationFrame(animateGlobe);
  updateFeedScope();
  loadFeed(mainFeedUrl, null);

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
