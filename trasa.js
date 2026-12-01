/* ===== Original script block: nwUnifiedApplication ===== */
/* =============================================================
   NAWASA EL BAHR — Unified UI Bootstrap
   Generates category, cinema, clinic and utilities markup from JS.
   ============================================================= */
(function () {
  'use strict';
  const NW_MARKUP = {
    floatingUtils: "<div class=\"floating-utils needs-click\" id=\"floatingUtils\">\n<!-- Satellites -->\n<div class=\"sat-wrapper fn-date-w orbiting\" style=\"--rotation: 0deg;\">\n<button class=\"satellite sat-date util-trigger\" data-desc=\"عرض الوقت والتاريخ الحالي بدقة\" data-name=\"التاريخ والوقت\" data-nw-action-args='[\"date\"]' data-nw-action-click=\"openTool\" data-target=\"date\">\n<i class=\"ri-calendar-line\"></i>\n</button>\n<span class=\"sat-label\">التاريخ</span>\n</div>\n<div class=\"sat-wrapper fn-prayer-w orbiting\" style=\"--rotation: 45deg;\">\n<button class=\"satellite sat-prayer util-trigger\" data-desc=\"متابعة أوقات الصلاة حسب موقعك\" data-name=\"مواقيت الصلاة\" data-nw-action-args='[\"prayer\"]' data-nw-action-click=\"openTool\" data-target=\"prayer\">\n<i class=\"fa-solid fa-mosque\"></i>\n</button>\n<span class=\"sat-label\">الصلاة</span>\n</div>\n<div class=\"sat-wrapper fn-dict-w orbiting\" style=\"--rotation: 90deg;\">\n<button class=\"satellite sat-dict util-trigger\" data-desc=\"ترجمة وبحث في المعاني والمفردات\" data-name=\"القاموس الشامل\" data-nw-action-args='[\"dict\"]' data-nw-action-click=\"openTool\" data-target=\"dict\">\n<i class=\"ri-book-mark-fill\"></i>\n</button>\n<span class=\"sat-label\">القاموس</span>\n</div>\n<div class=\"sat-wrapper fn-hijri-w orbiting\" style=\"--rotation: 135deg;\">\n<button class=\"satellite sat-hijri util-trigger\" data-desc=\"تحويل التاريخ بين الميلادي والهجري\" data-name=\"التحويل الهجري\" data-nw-action-args='[\"hijri\"]' data-nw-action-click=\"openTool\" data-target=\"hijri\">\n<i class=\"fa-solid fa-moon\"></i>\n</button>\n<span class=\"sat-label\">الهجري</span>\n</div>\n<div class=\"sat-wrapper fn-health-w orbiting\" style=\"--rotation: 180deg;\">\n<button class=\"satellite sat-health util-trigger\" data-desc=\"حساب كتلة الجسم والسعرات الحرارية\" data-name=\"حاسبة الصحة\" data-nw-action-args='[\"health\"]' data-nw-action-click=\"openTool\" data-target=\"health\">\n<i class=\"ri-women-fill\"></i>\n</button>\n<span class=\"sat-label\">الصحة</span>\n</div>\n<div class=\"sat-wrapper fn-calc-w orbiting\" style=\"--rotation: 225deg;\">\n<button class=\"satellite sat-calc util-trigger\" data-desc=\"إجراء العمليات الحسابية البسيطة والمعقدة\" data-name=\"الآلة الحاسبة\" data-nw-action-args='[\"calc\"]' data-nw-action-click=\"openTool\" data-target=\"calc\">\n<i class=\"ri-calculator-fill\"></i>\n</button>\n<span class=\"sat-label\">الحاسبة</span>\n</div>\n<div class=\"sat-wrapper fn-weather-w orbiting\" style=\"--rotation: 270deg;\">\n<button class=\"satellite sat-weather util-trigger\" data-desc=\"توقعات الطقس ودرجات الحرارة\" data-name=\"الطقس\" data-nw-action-args='[\"weather\"]' data-nw-action-click=\"openTool\" data-target=\"weather\">\n<i class=\"ri-sun-cloudy-line\"></i>\n</button>\n<span class=\"sat-label\">الطقس</span>\n</div>\n<div class=\"sat-wrapper fn-zodiac-w orbiting\" style=\"--rotation: 315deg;\">\n<button class=\"satellite sat-zodiac util-trigger\" data-desc=\"تعرف على توقعات برجك اليومي\" data-name=\"الأبراج\" data-nw-action-args='[\"zodiac\"]' data-nw-action-click=\"openTool\" data-target=\"zodiac\">\n<i class=\"ri-star-s-fill\"></i>\n</button>\n<span class=\"sat-label\">الأبراج</span>\n</div>\n<!-- Central Info Display (Tooltip) -->\n<div class=\"orbit-tooltip-display\" id=\"orbit-tooltip-display\">\n<h4 id=\"ot-title\">الأدوات</h4>\n<p id=\"ot-desc\">اختر أداة</p>\n</div>\n</div>",
    utilitiesModal: "<div class=\"utilities-modal\" id=\"utilities-modal\">\n<div class=\"modal-content-creative\">\n<button class=\"close-modal\" data-nw-action-args=\"[]\" data-nw-action-click=\"closeModal\">\n<i class=\"fa-solid fa-times\"></i>\n</button>\n<div class=\"modal-header-tools\">\n<h2>أدوات نوسا البحر الاحترافية</h2>\n<p style=\"color:var(--text-secondary);\">مجموعة أدوات يومية متكاملة بلمسة إبداعية</p>\n</div>\n<!-- Tool Content Area -->\n<div id=\"tool-content-area\">\n<!-- Smart Grid for Tool Selection -->\n<div class=\"utility-grid\" id=\"main-tool-grid\">\n<!-- Date & Time -->\n<div class=\"utility-card clock-card\" data-nw-action-args='[\"date\"]' data-nw-action-click=\"openTool\">\n<div class=\"card-icon\"><i class=\"ri-time-line\"></i></div>\n<h3>الساعة والتاريخ</h3>\n</div>\n<!-- World Clock -->\n<div class=\"utility-card world-card\" data-nw-action-args='[\"world\"]' data-nw-action-click=\"openTool\">\n<div class=\"card-icon\"><i class=\"ri-global-line\"></i></div>\n<h3>التوقيت العالمي</h3>\n</div>\n<!-- Prayer -->\n<div class=\"utility-card prayer-card\" data-nw-action-args='[\"prayer\"]' data-nw-action-click=\"openTool\">\n<div class=\"card-icon\"><i class=\"fa-solid fa-mosque\"></i></div>\n<h3>مواقيت الصلاة</h3>\n</div>\n<!-- Weather -->\n<div class=\"utility-card weather-card\" data-nw-action-args='[\"weather\"]' data-nw-action-click=\"openTool\">\n<div class=\"card-icon\"><i class=\"ri-sun-cloudy-fill\"></i></div>\n<h3>الطقس الآن</h3>\n</div>\n<!-- Zodiac -->\n<div class=\"utility-card zodiac-card\" data-nw-action-args='[\"zodiac\"]' data-nw-action-click=\"openTool\">\n<div class=\"card-icon\"><i class=\"ri-star-smile-line\"></i></div>\n<h3>حاسبة الأبراج</h3>\n</div>\n<!-- Luck Today -->\n<div class=\"utility-card luck-card\" data-nw-action-args='[\"luck\"]' data-nw-action-click=\"openTool\">\n<div class=\"card-icon\"><i class=\"ri-magic-line\"></i></div>\n<h3>حظك اليوم</h3>\n</div>\n<!-- Scientific Calculator -->\n<div class=\"utility-card calc-card\" data-nw-action-args='[\"calc\"]' data-nw-action-click=\"openTool\">\n<div class=\"card-icon\"><i class=\"ri-calculator-line\"></i></div>\n<h3>آلة حاسبة</h3>\n</div>\n<!-- Hijri Converter -->\n<div class=\"utility-card hijri-card\" data-nw-action-args='[\"hijri\"]' data-nw-action-click=\"openTool\" style=\"border-color:var(--accent);\">\n<div class=\"card-icon\" style=\"background:var(--accent);\"><i class=\"fa-solid fa-moon\"></i>\n</div>\n<h3>التحويل الهجري</h3>\n</div>\n<!-- Dictionary -->\n<div class=\"utility-card dict-card\" data-nw-action-args='[\"dict\"]' data-nw-action-click=\"openTool\" style=\"border-color:#f39c12;\">\n<div class=\"card-icon\" style=\"background:#f39c12;\"><i class=\"ri-book-mark-fill\"></i></div>\n<h3>القاموس الشامل</h3>\n</div>\n<!-- Health -->\n<div class=\"utility-card health-card\" data-nw-action-args='[\"health\"]' data-nw-action-click=\"openTool\">\n<div class=\"card-icon\"><i class=\"ri-heart-pulse-fill\"></i></div>\n<h3>صحة المرأة</h3>\n</div>\n<!-- Currency Converter (NEW) -->\n<div class=\"utility-card currency-card\" data-nw-action-args='[\"currency\"]' data-nw-action-click=\"openTool\" style=\"border-color:#f1c40f;\">\n<div class=\"card-icon\" style=\"background:#f1c40f;\"><i class=\"ri-exchange-funds-line\"></i></div>\n<h3>أسعار العملات</h3>\n</div>\n<!-- Nawasa Map & Coordinates (NEW) -->\n<div class=\"utility-card map-card\" data-nw-action-args='[\"map\"]' data-nw-action-click=\"openTool\" style=\"border-color:#e67e22;\">\n<div class=\"card-icon\" style=\"background:#e67e22;\"><i class=\"ri-map-pin-user-line\"></i></div>\n<h3>خريطة نوسا</h3>\n</div>\n<!-- Women's Medical Consultations (NEW) -->\n<div class=\"utility-card women-consult-card\" data-nw-action-args='[\"consult\"]' data-nw-action-click=\"openTool\" style=\"border-color:#e84393;\">\n<div class=\"card-icon\" style=\"background:#e84393;\"><i class=\"ri-nurse-line\"></i></div>\n<h3>استشارات طبية</h3>\n</div>\n</div>\n<!-- Individual Tool Views -->\n<!-- Date View -->\n<div class=\"tool-view\" id=\"tool-view-date\" style=\"display:none; text-align:center;\">\n<div class=\"tool-desc-panel\">\n<h3 id=\"live-time\" style=\"font-size:3rem; font-family:'Tajawal'; color:var(--primary);\">00:00:00\n                        </h3>\n<p id=\"live-date\" style=\"font-size:1.2rem; margin-top:10px;\">--/--/----</p>\n</div>\n<button class=\"tool-btn\" data-nw-action-args=\"[]\" data-nw-action-click=\"showMainGrid\">عودة للقائمة</button>\n</div>\n<!-- World Clock View -->\n<div class=\"tool-view\" id=\"tool-view-world\" style=\"display:none; text-align:center;\">\n<div class=\"tool-desc-panel\">\n<h3>التوقيت العالمي</h3>\n</div>\n<div class=\"world-clock-grid\" style=\"display:grid; grid-template-columns:repeat(auto-fit, minmax(120px, 1fr)); gap:1rem; margin-bottom:1rem;\">\n<div class=\"city-clock\"><b style=\"color:var(--accent);\">القاهرة</b><span id=\"wc-cairo\">--:--</span></div>\n<div class=\"city-clock\"><b style=\"color:var(--accent);\">مكة</b><span id=\"wc-mecca\">--:--</span>\n</div>\n<div class=\"city-clock\"><b style=\"color:var(--accent);\">لندن</b><span id=\"wc-london\">--:--</span></div>\n<div class=\"city-clock\"><b style=\"color:var(--accent);\">نيويورك</b><span id=\"wc-ny\">--:--</span>\n</div>\n<div class=\"city-clock\"><b style=\"color:var(--accent);\">طوكيو</b><span id=\"wc-tokyo\">--:--</span></div>\n<div class=\"city-clock\"><b style=\"color:var(--accent);\">دبي</b><span id=\"wc-dubai\">--:--</span>\n</div>\n</div>\n<button class=\"tool-btn\" data-nw-action-args=\"[]\" data-nw-action-click=\"showMainGrid\">عودة</button>\n</div>\n<!-- Prayer View -->\n<div class=\"tool-view\" id=\"tool-view-prayer\" style=\"display:none;\">\n<div class=\"tool-desc-panel\">\n<h3>مواقيت الصلاة</h3>\n<div id=\"prayer-city-name\">القاهرة، مصر</div>\n</div>\n<div class=\"prayer-list\" id=\"prayer-times-list\">\n<p>جاري التحميل...</p>\n</div>\n<button class=\"tool-btn\" data-nw-action-args=\"[]\" data-nw-action-click=\"showMainGrid\" style=\"margin-top:1rem;\">عودة</button>\n</div>\n<!-- Hijri View -->\n<div class=\"tool-view\" id=\"tool-view-hijri\" style=\"display:none;\">\n<div class=\"tool-desc-panel\">\n<h3>التقويم الهجري والميلادي</h3>\n<p>حول التاريخ بين الهجري والميلادي بسهولة</p>\n<!-- Display today's Hijri date -->\n<div id=\"today-hijri-display\" style=\"margin-top:1rem; padding:1rem; background:linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(6, 182, 212, 0.1)); border-radius:12px; border:1px solid var(--primary);\">\n<h4 style=\"color:var(--primary); margin-bottom:0.5rem; font-size:1.1rem;\">التاريخ الهجري\n                                اليوم</h4>\n<p id=\"current-hijri-date\" style=\"font-size:1.3rem; font-weight:bold; color:var(--accent); margin:0;\"></p>\n</div>\n</div>\n<div style=\"margin-top:1.5rem;\">\n<label style=\"display:block; text-align:right; margin-bottom:8px; font-weight:600;\">اختر تاريخاً\n                            للتحويل:</label>\n<input class=\"tool-input\" id=\"date-convert-input\" style=\"margin-bottom:15px;\" type=\"date\"/>\n<div style=\"display:flex; gap:10px; margin-bottom:10px;\">\n<button class=\"tool-btn\" data-nw-action-args=\"[true]\" data-nw-action-click=\"convertDate\" style=\"flex:1;\">تحويل للهجري</button>\n<button class=\"tool-btn\" data-nw-action-args=\"[]\" data-nw-action-click=\"setTodayDate\" style=\"flex:1; background:var(--accent);\">تعيين اليوم</button>\n</div>\n<div id=\"convert-result\" style=\"margin-top:20px; font-size:1.2rem; min-height:30px; padding:0.8rem; background:var(--bg-card); border-radius:8px;\">\n</div>\n</div>\n<button class=\"tool-btn\" data-nw-action-args=\"[]\" data-nw-action-click=\"showMainGrid\" style=\"margin-top:1.5rem;\">عودة</button>\n</div>\n<!-- Weather View -->\n<div class=\"tool-view\" id=\"tool-view-weather\" style=\"display:none;\">\n<div class=\"tool-desc-panel\">\n<i class=\"ri-sun-line\" id=\"w-icon\" style=\"font-size:4rem; color:var(--warning);\"></i>\n<h3 id=\"w-temp\" style=\"font-size:2.5rem;\">--°C</h3>\n<p id=\"w-desc\">جاري جلب الطقس...</p>\n</div>\n<button class=\"tool-btn\" data-nw-action-args=\"[]\" data-nw-action-click=\"showMainGrid\">عودة</button>\n</div>\n<!-- Zodiac View -->\n<div class=\"tool-view\" id=\"tool-view-zodiac\" style=\"display:none;\">\n<div class=\"tool-desc-panel\">\n<h3>اعرف برجك</h3>\n<div style=\"display:flex; justify-content:center; gap:10px; margin-bottom:10px;\">\n<input class=\"tool-input\" id=\"z-day\" placeholder=\"يوم\" style=\"width:70px;\" type=\"number\"/>\n<select class=\"tool-select\" id=\"z-month\" style=\"width:110px;\">\n<option value=\"1\">يناير</option>\n<option value=\"2\">فبراير</option>\n<option value=\"3\">مارس</option>\n<option value=\"4\">أبريل</option>\n<option value=\"5\">مايو</option>\n<option value=\"6\">يونيو</option>\n<option value=\"7\">يوليو</option>\n<option value=\"8\">أغسطس</option>\n<option value=\"9\">سبتمبر</option>\n<option value=\"10\">أكتوبر</option>\n<option value=\"11\">نوفمبر</option>\n<option value=\"12\">ديسمبر</option>\n</select>\n</div>\n<button class=\"tool-btn\" data-nw-action-args=\"[]\" data-nw-action-click=\"calcZodiac\">عرض</button>\n</div>\n<div id=\"zodiac-result\" style=\"text-align:center; padding:1rem; background:var(--bg-card); border-radius:10px; margin-bottom:1rem;\">\n<h4 id=\"z-sign-name\" style=\"color:var(--accent);\"></h4>\n<p id=\"z-sign-traits\" style=\"font-size:0.9rem;\"></p>\n</div>\n<button class=\"tool-btn\" data-nw-action-args=\"[]\" data-nw-action-click=\"showMainGrid\">عودة</button>\n</div>\n<!-- Luck View -->\n<div class=\"tool-view\" id=\"tool-view-luck\" style=\"display:none; text-align:center;\">\n<div class=\"tool-desc-panel\">\n<h3>حظك اليوم</h3>\n<div id=\"luck-loading\" style=\"display:none;\"><i class=\"fa-solid fa-spinner fa-spin\"></i></div>\n</div>\n<div id=\"luck-content\" style=\"padding:1.5rem; background:var(--bg-card); border-radius:15px; margin-bottom:1rem;\">\n<p>اضغط الزر لمعرفة حظك!</p>\n</div>\n<button class=\"tool-btn\" data-nw-action-args=\"[]\" data-nw-action-click=\"getLuckNow\">أخبرني بحظي</button>\n<button class=\"tool-btn\" data-nw-action-args=\"[]\" data-nw-action-click=\"showMainGrid\" style=\"background:transparent; border:1px solid var(--border); margin-top:5px;\">عودة</button>\n</div>\n<!-- Dictionary View -->\n<div class=\"tool-view\" id=\"tool-view-dict\" style=\"display:none;\">\n<div class=\"tool-desc-panel\">\n<h3>القاموس الشامل</h3>\n<p>ابحث عن معاني الكلمات والترجمة</p>\n</div>\n<div style=\"margin-top:1.5rem; text-align:center;\">\n<input class=\"tool-input\" id=\"dict-search-input\" placeholder=\"اكتب الكلمة هنا...\" style=\"margin-bottom:15px;\" type=\"text\"/>\n<button class=\"tool-btn\" data-nw-action-args=\"[]\" data-nw-action-click=\"searchDictionary\" style=\"width:100%;\"><i class=\"ri-search-line\"></i> بحث</button>\n<div id=\"dict-result\" style=\"margin-top:20px; text-align:right; padding:1rem; background:var(--bg-card); border:1px solid var(--border); border-radius:10px; min-height:50px;\">\n<p style=\"color:var(--text-secondary); text-align:center;\">نتائج البحث ستظهر هنا</p>\n</div>\n</div>\n<button class=\"tool-btn\" data-nw-action-args=\"[]\" data-nw-action-click=\"showMainGrid\" style=\"margin-top:1.5rem;\">عودة</button>\n</div>\n<!-- Enhanced Scientific Calculator View -->\n<div class=\"tool-view\" id=\"tool-view-calc\" style=\"display:none;\">\n<section aria-label=\"الحاسبة العلمية المتقدمة\" class=\"nw-advanced-calc\" dir=\"rtl\" id=\"nwAdvancedCalc\">\n<header class=\"nw-advcalc-head\">\n<div class=\"nw-advcalc-brand\"><span class=\"nw-advcalc-mark\"><i class=\"ri-function-line\"></i></span><div><h3>مختبر نوسا الرياضي</h3><p>حاسبة علمية · رسوم بيانية · معادلات · هندسة</p></div></div>\n<div class=\"nw-advcalc-angle\"><span>وحدة الزوايا</span><button aria-pressed=\"true\" class=\"nw-advcalc-switch is-on\" id=\"nwAdvAngle\" type=\"button\">درجات DEG</button></div>\n</header>\n<nav aria-label=\"أقسام الحاسبة\" class=\"nw-advcalc-tabs\" role=\"tablist\">\n<button aria-selected=\"true\" class=\"is-active\" data-adv-tab=\"scientific\" role=\"tab\" type=\"button\"><i class=\"ri-calculator-line\"></i> علمية</button>\n<button aria-selected=\"false\" data-adv-tab=\"graph2d\" role=\"tab\" type=\"button\"><i class=\"ri-line-chart-line\"></i> رسم 2D</button>\n<button aria-selected=\"false\" data-adv-tab=\"graph3d\" role=\"tab\" type=\"button\"><i class=\"ri-box-3-line\"></i> رسم 3D</button>\n<button aria-selected=\"false\" data-adv-tab=\"solver\" role=\"tab\" type=\"button\"><i class=\"ri-equalizer-2-line\"></i> حل المعادلات</button>\n<button aria-selected=\"false\" data-adv-tab=\"geometry\" role=\"tab\" type=\"button\"><i class=\"ri-shapes-line\"></i> الهندسة</button>\n</nav>\n<section class=\"nw-advcalc-panel is-active\" data-adv-panel=\"scientific\" role=\"tabpanel\">\n<div class=\"nw-advcalc-display\"><label for=\"nwAdvExpression\">التعبير الرياضي</label><input autocomplete=\"off\" dir=\"ltr\" id=\"nwAdvExpression\" inputmode=\"decimal\" spellcheck=\"false\" type=\"text\" value=\"sin(30)+sqrt(25)\"/><output aria-live=\"polite\" id=\"nwAdvResult\">النتيجة: —</output></div>\n<div class=\"nw-advcalc-keypad\">\n<button class=\"fn\" data-adv-insert=\"sin(\">sin</button><button class=\"fn\" data-adv-insert=\"cos(\">cos</button><button class=\"fn\" data-adv-insert=\"tan(\">tan</button><button class=\"fn\" data-adv-insert=\"asin(\">sin⁻¹</button><button class=\"fn\" data-adv-insert=\"acos(\">cos⁻¹</button>\n<button class=\"fn\" data-adv-insert=\"sqrt(\">√</button><button class=\"fn\" data-adv-insert=\"abs(\">|x|</button><button class=\"fn\" data-adv-insert=\"ln(\">ln</button><button class=\"fn\" data-adv-insert=\"log(\">log</button><button class=\"fn\" data-adv-insert=\"exp(\">eˣ</button>\n<button class=\"fn\" data-adv-insert=\"pi\">π</button><button class=\"fn\" data-adv-insert=\"e\">e</button><button class=\"op\" data-adv-insert=\"^\">xʸ</button><button class=\"op\" data-adv-insert=\"(\">(</button><button class=\"op\" data-adv-insert=\")\">)</button>\n<button data-adv-insert=\"7\">7</button><button data-adv-insert=\"8\">8</button><button data-adv-insert=\"9\">9</button><button class=\"op\" data-adv-insert=\"/\">÷</button><button class=\"op\" data-adv-command=\"backspace\">⌫</button>\n<button data-adv-insert=\"4\">4</button><button data-adv-insert=\"5\">5</button><button data-adv-insert=\"6\">6</button><button class=\"op\" data-adv-insert=\"*\">×</button><button class=\"op\" data-adv-insert=\"%\">%</button>\n<button data-adv-insert=\"1\">1</button><button data-adv-insert=\"2\">2</button><button data-adv-insert=\"3\">3</button><button class=\"op\" data-adv-insert=\"-\">−</button><button class=\"danger\" data-adv-command=\"clear\">C</button>\n<button data-adv-insert=\"0\">0</button><button data-adv-insert=\".\">.</button><button data-adv-insert=\"x\">x</button><button class=\"op\" data-adv-insert=\"+\">+</button><button class=\"equals\" data-adv-command=\"evaluate\">=</button>\n</div>\n<p class=\"nw-advcalc-note\">اكتب الدوال بصيغة مثل <bdi dir=\"ltr\">sin(x)+x^2</bdi>، واستخدم علامة النجمة للضرب.</p>\n</section>\n<section class=\"nw-advcalc-panel\" data-adv-panel=\"graph2d\" hidden=\"\" role=\"tabpanel\">\n<div class=\"nw-advcalc-form-row\"><label>الدالة y = <input dir=\"ltr\" id=\"nwAdvGraphExpr\" spellcheck=\"false\" type=\"text\" value=\"sin(x)\"/></label><label>من x <input id=\"nwAdvXMin\" step=\"any\" type=\"number\" value=\"-10\"/></label><label>إلى x <input id=\"nwAdvXMax\" step=\"any\" type=\"number\" value=\"10\"/></label><button class=\"nw-advcalc-primary\" data-adv-command=\"plot2d\" type=\"button\"><i class=\"ri-line-chart-line\"></i> ارسم الدالة</button></div>\n<div class=\"nw-advcalc-chart-wrap\"><canvas aria-label=\"رسم بياني ثنائي الأبعاد\" id=\"nwAdvGraph2D\"></canvas></div><p class=\"nw-advcalc-note\">يدعم الدوال المثلثية واللوغاريتمية والأسية والجذرية والمتعددة الحدود.</p>\n</section>\n<section class=\"nw-advcalc-panel\" data-adv-panel=\"graph3d\" hidden=\"\" role=\"tabpanel\">\n<div class=\"nw-advcalc-form-row\"><label>الدالة z = <input dir=\"ltr\" id=\"nwAdvSurfaceExpr\" spellcheck=\"false\" type=\"text\" value=\"sin(sqrt(x^2+y^2))\"/></label><label>النطاق <input id=\"nwAdvSurfaceRange\" max=\"12\" min=\"1\" step=\"1\" type=\"number\" value=\"5\"/></label><button class=\"nw-advcalc-primary\" data-adv-command=\"plot3d\" type=\"button\"><i class=\"ri-box-3-line\"></i> ارسم السطح</button></div>\n<div class=\"nw-advcalc-chart-wrap nw-advcalc-chart-3d\"><canvas aria-label=\"رسم سطح رياضي ثلاثي الأبعاد\" id=\"nwAdvGraph3D\"></canvas></div><p class=\"nw-advcalc-note\">أدخل دالة بمتغيرين x و y لرسم سطح ثلاثي الأبعاد شبكي. يتم الرسم عند الطلب لتقليل استهلاك الجهاز.</p>\n</section>\n<section class=\"nw-advcalc-panel\" data-adv-panel=\"solver\" hidden=\"\" role=\"tabpanel\">\n<div class=\"nw-advcalc-solver-card\"><div class=\"nw-advcalc-section-title\"><i class=\"ri-equation\"></i><div><b>حل المعادلات</b><small>حل عددي للجذور الحقيقية داخل النطاق المحدد</small></div></div>\n<label class=\"nw-advcalc-wide-label\">المعادلة <input dir=\"ltr\" id=\"nwAdvEquation\" spellcheck=\"false\" type=\"text\" value=\"x^2-5*x+6=0\"/></label>\n<div class=\"nw-advcalc-form-row\"><label>بداية النطاق <input id=\"nwAdvSolveMin\" step=\"any\" type=\"number\" value=\"-20\"/></label><label>نهاية النطاق <input id=\"nwAdvSolveMax\" step=\"any\" type=\"number\" value=\"20\"/></label><button class=\"nw-advcalc-primary\" data-adv-command=\"solve\" type=\"button\"><i class=\"ri-check-double-line\"></i> حل المعادلة</button></div>\n<div aria-live=\"polite\" class=\"nw-advcalc-answer\" id=\"nwAdvSolveResult\">اكتب المعادلة ثم اضغط حل المعادلة.</div>\n</div>\n</section>\n<section class=\"nw-advcalc-panel\" data-adv-panel=\"geometry\" hidden=\"\" role=\"tabpanel\">\n<div class=\"nw-advcalc-section-title\"><i class=\"ri-shapes-line\"></i><div><b>حاسبة المساحة والمحيط والحجم</b><small>أشكال مستوية ومجسمات ثلاثية الأبعاد</small></div></div>\n<div class=\"nw-advcalc-form-row nw-advcalc-geometry-select\"><label>نوع الشكل<select id=\"nwAdvGeoShape\"><optgroup label=\"أشكال مستوية\"><option value=\"circle\">دائرة</option><option value=\"square\">مربع</option><option value=\"rectangle\">مستطيل</option><option value=\"triangle\">مثلث</option><option value=\"parallelogram\">متوازي أضلاع</option><option value=\"trapezoid\">شبه منحرف</option><option value=\"ellipse\">قطع ناقص</option><option value=\"polygon\">مضلع منتظم</option></optgroup><optgroup label=\"مجسمات\"><option value=\"sphere\">كرة</option><option value=\"cube\">مكعب</option><option value=\"cuboid\">متوازي مستطيلات</option><option value=\"cylinder\">أسطوانة</option><option value=\"cone\">مخروط</option><option value=\"pyramid\">هرم رباعي</option><option value=\"prism\">منشور ثلاثي</option><option value=\"ellipsoid\">قطع ناقص ثلاثي الأبعاد</option></optgroup></select></label></div>\n<div class=\"nw-advcalc-geo-fields\" id=\"nwAdvGeoFields\"></div>\n<button class=\"nw-advcalc-primary nw-advcalc-geo-submit\" data-adv-command=\"geometry\" type=\"button\"><i class=\"ri-calculator-line\"></i> احسب الخصائص الهندسية</button>\n<div aria-live=\"polite\" class=\"nw-advcalc-answer\" id=\"nwAdvGeoResult\">اختر الشكل وأدخل أبعاده لعرض النتائج.</div>\n</section>\n<div hidden aria-hidden=\"true\"><div id=\"calc-expression\"></div><input id=\"calc-display\" type=\"text\" value=\"\"/></div>\n    <footer class=\"nw-advcalc-footer\"><span><i class=\"ri-shield-check-line\"></i> حسابات محلية دون إرسال بياناتك</span><button data-adv-command=\"back\" type=\"button\"><i class=\"ri-arrow-go-back-line\"></i> العودة إلى الأدوات</button></footer>\n</section>\n</div>\n<!-- Health View (Enhanced) -->\n<div class=\"tool-view\" id=\"tool-view-health\" style=\"display:none;\">\n<div class=\"tool-desc-panel\">\n<h3>قسم الصحة والمرأة</h3>\n<div class=\"health-tabs\" style=\"display:flex; justify-content:center; gap:10px; margin-bottom:15px;\">\n<button class=\"tool-btn\" data-nw-action-args='[\"bmi\"]' data-nw-action-click=\"switchHealthTab\" id=\"ht-bmi\" style=\"font-size:0.9rem;\">BMI</button>\n<button class=\"tool-btn\" data-nw-action-args='[\"preg\"]' data-nw-action-click=\"switchHealthTab\" id=\"ht-preg\" style=\"background:var(--bg-card); font-size:0.9rem;\">الحمل</button>\n<button class=\"tool-btn\" data-nw-action-args='[\"period\"]' data-nw-action-click=\"switchHealthTab\" id=\"ht-period\" style=\"background:var(--bg-card); font-size:0.9rem;\">الدورة</button>\n</div>\n<!-- BMI Section -->\n<div id=\"h-sec-bmi\">\n<input class=\"tool-input\" id=\"h-weight\" placeholder=\"الوزن (كجم)\" type=\"number\"/>\n<input class=\"tool-input\" id=\"h-height\" placeholder=\"الطول (سم)\" type=\"number\"/>\n<button class=\"tool-btn\" data-nw-action-args=\"[]\" data-nw-action-click=\"calcBMI\">احسب BMI</button>\n<div id=\"bmi-result\" style=\"margin-top:10px; font-weight:bold;\"></div>\n</div>\n<!-- Pregnancy Section -->\n<div id=\"h-sec-preg\" style=\"display:none;\">\n<label style=\"display:block; text-align:right; margin-bottom:5px;\">تاريخ آخر دورة:</label>\n<input class=\"tool-input\" id=\"preg-date\" type=\"date\"/>\n<button class=\"tool-btn\" data-nw-action-args=\"[]\" data-nw-action-click=\"calcPregnancy\">احسب موعد الولادة</button>\n<div id=\"preg-result\" style=\"margin-top:10px; font-weight:bold;\"></div>\n</div>\n<!-- Period Section -->\n<div id=\"h-sec-period\" style=\"display:none;\">\n<label style=\"display:block; text-align:right; margin-bottom:5px;\">تاريخ آخر دورة:</label>\n<input class=\"tool-input\" id=\"period-date\" type=\"date\"/>\n<input class=\"tool-input\" id=\"period-cycle\" placeholder=\"طول الدورة (28 يوم)\" type=\"number\"/>\n<button class=\"tool-btn\" data-nw-action-args=\"[]\" data-nw-action-click=\"calcPeriod\">توقع الدورة القادمة</button>\n<div id=\"period-result\" style=\"margin-top:10px; font-weight:bold;\"></div>\n</div>\n</div>\n<button class=\"tool-btn\" data-nw-action-args=\"[]\" data-nw-action-click=\"showMainGrid\">عودة</button>\n</div>\n<!-- Currency Converter View (NEW) -->\n<div class=\"tool-view\" id=\"tool-view-currency\" style=\"display:none;\">\n<div class=\"tool-desc-panel\" style=\"background: rgba(241, 196, 15, 0.05); border: 1px solid rgba(241, 196, 15, 0.2);\">\n<div style=\"display:flex; align-items:center; gap:15px; margin-bottom:15px;\">\n<div style=\"width:50px; height:50px; background:#f1c40f; border-radius:12px; display:flex; align-items:center; justify-content:center; color:#fff; font-size:1.5rem;\">\n<i class=\"ri-money-dollar-circle-line\"></i>\n</div>\n<div style=\"text-align:right;\">\n<h3 style=\"margin:0; color:#f1c40f;\">محول العملات العالمي</h3>\n<p style=\"margin:0; font-size:0.85rem; opacity:0.8;\">تحديث أسعار الصرف مقابل الجنيه\n                                    المصري</p>\n</div>\n</div>\n<!-- Mini Rates Dashboard -->\n<div style=\"display:grid; grid-template-columns: repeat(4, 1fr); gap:10px; margin-bottom:20px;\">\n<div style=\"background:var(--bg-card); padding:10px; border-radius:8px; text-align:center;\">\n<div style=\"font-size:0.75rem; opacity:0.7;\">USD</div>\n<div style=\"font-weight:bold; color:#2ecc71;\">50.40</div>\n</div>\n<div style=\"background:var(--bg-card); padding:10px; border-radius:8px; text-align:center;\">\n<div style=\"font-size:0.75rem; opacity:0.7;\">SAR</div>\n<div style=\"font-weight:bold; color:#3498db;\">13.44</div>\n</div>\n<div style=\"background:var(--bg-card); padding:10px; border-radius:8px; text-align:center;\">\n<div style=\"font-size:0.75rem; opacity:0.7;\">EUR</div>\n<div style=\"font-weight:bold; color:#9b59b6;\">54.20</div>\n</div>\n<div style=\"background:var(--bg-card); padding:10px; border-radius:8px; text-align:center;\">\n<div style=\"font-size:0.75rem; opacity:0.7;\">KWD</div>\n<div style=\"font-weight:bold; color:#e67e22;\">164.1</div>\n</div>\n</div>\n<!-- Interactive Chart (Mock Design) -->\n<div style=\"height:120px; position:relative; margin-bottom:20px; background:rgba(0,0,0,0.2); border-radius:10px; padding:10px; overflow:hidden;\">\n<div style=\"position:absolute; top:5px; right:10px; font-size:0.7rem; opacity:0.6;\">مؤشر\n                                الجنيه المصري (أسبوعي)</div>\n<svg preserveaspectratio=\"none\" style=\"width:100%; height:100%;\" viewbox=\"0 0 400 100\">\n<path d=\"M0,80 Q50,60 100,75 T200,40 T300,55 T400,20\" fill=\"none\" stroke=\"#f1c40f\" stroke-linecap=\"round\" stroke-width=\"3\">\n<animate attributename=\"stroke-dasharray\" dur=\"2s\" fill=\"freeze\" from=\"0,1000\" to=\"1000,0\"></animate>\n</path>\n<path d=\"M0,80 Q50,60 100,75 T200,40 T300,55 T400,20 L400,100 L0,100 Z\" fill=\"url(#chartGradient)\" style=\"opacity:0.2;\"></path>\n<defs>\n<lineargradient id=\"chartGradient\" x1=\"0\" x2=\"0\" y1=\"0\" y2=\"1\">\n<stop offset=\"0%\" stop-color=\"#f1c40f\"></stop>\n<stop offset=\"100%\" stop-color=\"transparent\"></stop>\n</lineargradient>\n</defs>\n</svg>\n</div>\n<!-- Converter Logic -->\n<div style=\"display:flex; flex-direction:column; gap:12px;\">\n<div style=\"display:flex; align-items:flex-end; gap:10px;\">\n<div style=\"flex:2;\">\n<label id=\"label-from\" style=\"display:block; text-align:right; font-size:0.8rem; margin-bottom:5px;\">من\n                                        (جنيه مصري)</label>\n<input class=\"tool-input\" data-nw-action-args=\"[]\" data-nw-action-input=\"calcExchange\" id=\"curr-amount\" type=\"number\" value=\"100\"/>\n</div>\n<button data-nw-action-args=\"[]\" data-nw-action-click=\"toggleExchangeDir\" style=\"background:rgba(241, 196, 15, 0.2); border:1px solid #f1c40f; color:#f1c40f; width:40px; height:40px; border-radius:50%; margin-bottom:0; display:flex; align-items:center; justify-content:center; cursor:pointer; transition:0.3s;\" title=\"تبديل اتجاه التحويل\">\n<i class=\"ri-arrow-left-right-line\" id=\"dir-icon\"></i>\n</button>\n<div style=\"flex:1;\">\n<label id=\"label-to\" style=\"display:block; text-align:right; font-size:0.8rem; margin-bottom:5px;\">إلى\n                                        عملة</label>\n<select class=\"tool-select\" data-nw-action-args=\"[]\" data-nw-action-change=\"calcExchange\" id=\"curr-target\">\n<option value=\"USD\">USD (دولار)</option>\n<option selected=\"\" value=\"SAR\">SAR (ريال)</option>\n<option value=\"EUR\">EUR (يورو)</option>\n<option value=\"KWD\">KWD (دينار)</option>\n</select>\n</div>\n</div>\n<div style=\"background:var(--bg-card); padding:15px; border-radius:12px; text-align:center; border:1px dashed rgba(241,196,15,0.3);\">\n<div style=\"font-size:0.9rem; opacity:0.8; margin-bottom:5px;\">النتيجة التقريبية</div>\n<div id=\"curr-result\" style=\"font-size:1.8rem; font-weight:bold; color:#f1c40f;\">---\n                                </div>\n</div>\n</div>\n</div>\n<button class=\"tool-btn\" data-nw-action-args=\"[]\" data-nw-action-click=\"showMainGrid\" style=\"margin-top:15px;\">عودة للقائمة</button>\n</div>\n<!-- Nawasa Map View (NEW) -->\n<div class=\"tool-view\" id=\"tool-view-map\" style=\"display:none;\">\n<div class=\"tool-desc-panel\" style=\"background: rgba(230, 126, 34, 0.05); border: 1px solid rgba(230, 126, 34, 0.2);\">\n<div style=\"display:flex; align-items:center; gap:15px; margin-bottom:15px;\">\n<div style=\"width:50px; height:50px; background:#e67e22; border-radius:12px; display:flex; align-items:center; justify-content:center; color:#fff; font-size:1.5rem;\">\n<i class=\"ri-map-2-line\"></i>\n</div>\n<div style=\"text-align:right;\">\n<h3 style=\"margin:0; color:#e67e22;\">خريطة نوسا البحر</h3>\n<p style=\"margin:0; font-size:0.85rem; opacity:0.8;\">مركز أجا - الدقهلية</p>\n</div>\n</div>\n<!-- Map Display -->\n<div style=\"height:250px; width:100%; border-radius:12px; overflow:hidden; border:2px solid #e67e22; margin-bottom:15px;\">\n<iframe allowfullscreen=\"\" height=\"100%\" loading=\"lazy\" src=\"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13702.40489370733!2d31.2889!3d30.8417!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14f7c16d6ea2dfc9%3A0xe67e22!2sNawasa%20Al%20Bahr%2C%20Aga%2C%20Dakahlia%20Governorate!5e0!3m2!1sen!2seg!4v1700000000000\" style=\"border:0;\" width=\"100%\"></iframe>\n</div>\n<!-- Coordinates Panel -->\n<div style=\"display:grid; grid-template-columns: 1fr 1fr; gap:10px;\">\n<div style=\"background:var(--bg-card); padding:10px; border-radius:8px; text-align:center;\">\n<div style=\"font-size:0.75rem; opacity:0.7;\">خط العرض (Latitude)</div>\n<div style=\"font-weight:bold; color:#e67e22;\">30.8417° N</div>\n</div>\n<div style=\"background:var(--bg-card); padding:10px; border-radius:8px; text-align:center;\">\n<div style=\"font-size:0.75rem; opacity:0.7;\">خط الطول (Longitude)</div>\n<div style=\"font-weight:bold; color:#e67e22;\">31.2889° E</div>\n</div>\n</div>\n</div>\n<button class=\"tool-btn\" data-nw-action-args=\"[]\" data-nw-action-click=\"showMainGrid\" style=\"margin-top:10px;\">عودة للقائمة</button>\n</div>\n<!-- Medical Consultation View (NEW) -->\n<div class=\"tool-view\" id=\"tool-view-consult\" style=\"display:none;\">\n<div class=\"tool-desc-panel\" style=\"background: rgba(232, 67, 147, 0.05); border: 1px solid rgba(232, 67, 147, 0.2);\">\n<div style=\"display:flex; align-items:center; gap:15px; margin-bottom:15px;\">\n<div style=\"width:50px; height:50px; background:#e84393; border-radius:12px; display:flex; align-items:center; justify-content:center; color:#fff; font-size:1.5rem;\">\n<i class=\"ri-heart-3-line\"></i>\n</div>\n<div style=\"text-align:right;\">\n<h3 style=\"margin:0; color:#e84393;\">نصائح واستشارات طبية</h3>\n<p style=\"margin:0; font-size:0.85rem; opacity:0.8;\">رعاية صحية شاملة للمرأة</p>\n</div>\n</div>\n<!-- Quick Advice Search -->\n<div style=\"margin-bottom:20px;\">\n<div style=\"display:flex; gap:8px;\">\n<input class=\"tool-input\" id=\"medical-search-q\" placeholder=\"مثلاً: نصائح الحمل، التغذية...\" style=\"margin-bottom:0;\" type=\"text\"/>\n<button data-nw-action-args=\"[]\" data-nw-action-click=\"medicalQuickSearch\" style=\"background:#e84393; color:white; border:none; padding:0 20px; border-radius:10px; cursor:pointer; font-weight:bold;\">\n<i class=\"ri-search-eye-line\"></i> بحث\n                                </button>\n</div>\n</div>\n<!-- Results Container (NEW) -->\n<div id=\"medical-results-area\" style=\"display:none; margin-bottom:20px;\">\n<div style=\"display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;\">\n<h4 style=\"color:#e84393; margin:0;\">نتائج الاستشارة المباشرة:</h4>\n<button class=\"tool-btn\" data-nw-action-args=\"[]\" data-nw-action-click=\"closeMedicalSearch\" style=\"padding:4px 10px; font-size:0.75rem; background:transparent; border:1px solid #e84393; color:#e84393;\">إغلاق\n                                    النتائج</button>\n</div>\n<div style=\"height:400px; width:100%; border-radius:12px; overflow:hidden; border:2px solid #e84393;\">\n<iframe height=\"100%\" id=\"medicalSearchIframe\" src=\"about:blank\" style=\"border:0;\" width=\"100%\"></iframe>\n</div>\n</div>\n<!-- Static Tips Grid -->\n<div id=\"medical-static-tips\" style=\"display:grid; grid-template-columns: 1fr 1fr; gap:10px; text-align:right;\">\n<div style=\"background:var(--bg-card); padding:12px; border-radius:10px; font-size:0.85rem; border-right:3px solid #e84393;\">\n<h4 style=\"color:#e84393; margin-bottom:5px;\">التغذية السليمة</h4>\n<p style=\"margin:0; opacity:0.7;\">أهمية شرب الماء والخضروات الورقية يومياً.</p>\n</div>\n<div style=\"background:var(--bg-card); padding:12px; border-radius:10px; font-size:0.85rem; border-right:3px solid #e84393;\">\n<h4 style=\"color:#e84393; margin-bottom:5px;\">ساعات النوم</h4>\n<p style=\"margin:0; opacity:0.7;\">احرصي على 8 ساعات نوم لتعزيز صحة البشرة والمناعة.</p>\n</div>\n<div style=\"background:var(--bg-card); padding:12px; border-radius:10px; font-size:0.85rem; border-right:3px solid #e84393;\">\n<h4 style=\"color:#e84393; margin-bottom:5px;\">استشارة طبيب</h4>\n<p style=\"margin:0; opacity:0.7;\">لا تترددي في استشارة المختصين عند الشعور بأي تعب\n                                    مفاجئ.</p>\n</div>\n<div style=\"background:var(--bg-card); padding:12px; border-radius:10px; font-size:0.85rem; border-right:3px solid #e84393;\">\n<h4 style=\"color:#e84393; margin-bottom:5px;\">الرياضة</h4>\n<p style=\"margin:0; opacity:0.7;\">المشي لمدة 30 دقيقة يحسن الحالة المزاجية والجسدية.</p>\n</div>\n</div>\n</div>\n<button class=\"tool-btn\" data-nw-action-args=\"[]\" data-nw-action-click=\"showMainGrid\" style=\"margin-top:10px;\">عودة للقائمة</button>\n</div>\n</div>\n</div>\n</div>",
    categories: "<section class=\"section categories\" id=\"categories\">\n<div class=\"container\">\n<div class=\"section-header fade-in\">\n<h2 class=\"section-title\">\n<i class=\"fa-solid fa-layer-group fa-bounce\" style=\"color:var(--accent); margin-left:10px;\"></i>\n                        أقسام المنتدى الشاملة\n                    </h2>\n<div class=\"title-line\"></div>\n</div>\n<div class=\"grid-categories-expanded\">\n<!-- General -->\n<a class=\"cat-card-creative fade-in\" data-forum-id=\"1\" href=\"https://nawasa-elbahr.yoo7.com/f1-%D8%A7%D9%84%D9%85%D9%86%D8%AA%D8%AF%D9%89-%D8%A7%D9%84%D8%A7%D8%B3%D9%84%D8%A7%D9%85%D9%89\">\n<div class=\"cat-icon\"><i class=\"fa-solid fa-mosque\"></i></div>\n<h3>المنتدى الاسلامى</h3>\n</a>\n<a class=\"cat-card-creative fade-in\" href=\"https://nawasa-elbahr.yoo7.com/f11-montada\">\n<div class=\"cat-icon\"><i class=\"fa-solid fa-comments\"></i></div>\n<h3>المنتدى العام</h3>\n</a>\n<a class=\"cat-card-creative fade-in\" href=\"https://nawasa-elbahr.yoo7.com/f54-montada\">\n<div class=\"cat-icon\"><i class=\"fa-solid fa-mug-hot\"></i></div>\n<h3>قهوة المنتدى</h3>\n</a>\n<a class=\"cat-card-creative fade-in\" href=\"https://nawasa-elbahr.yoo7.com/f40-montada\">\n<div class=\"cat-icon\"><i class=\"fa-solid fa-comment-dots\"></i></div>\n<h3>فضفضة</h3>\n</a>\n<!-- Culture -->\n<a class=\"cat-card-creative fade-in\" href=\"https://nawasa-elbahr.yoo7.com/f5-montada\">\n<div class=\"cat-icon\"><i class=\"fa-solid fa-paintbrush\"></i></div>\n<h3>منتدى الابداع</h3>\n</a>\n<a class=\"cat-card-creative fade-in\" href=\"https://nawasa-elbahr.yoo7.com/f23-montada\">\n<div class=\"cat-icon\"><i class=\"fa-solid fa-book\"></i></div>\n<h3>المكتبة الشاملة</h3>\n</a>\n<a class=\"cat-card-creative fade-in\" href=\"https://nawasa-elbahr.yoo7.com/f17-montada\">\n<div class=\"cat-icon\"><i class=\"fa-solid fa-flask\"></i></div>\n<h3>المنتدى العلمى</h3>\n</a>\n<!-- Arts -->\n<a class=\"cat-card-creative fade-in\" href=\"https://nawasa-elbahr.yoo7.com/f2-montada\">\n<div class=\"cat-icon\"><i class=\"fa-solid fa-film\"></i></div>\n<h3>منتدى السينما</h3>\n</a>\n<a class=\"cat-card-creative fade-in\" href=\"https://nawasa-elbahr.yoo7.com/f41-montada\">\n<div class=\"cat-icon\"><i class=\"fa-solid fa-video\"></i></div>\n<h3>أفلام الزمن الجميل</h3>\n</a>\n<a class=\"cat-card-creative fade-in\" href=\"https://nawasa-elbahr.yoo7.com/f3-montada\">\n<div class=\"cat-icon\"><i class=\"fa-solid fa-music\"></i></div>\n<h3>الأغانى والفيديو كليب</h3>\n</a>\n<!-- Tech & Games -->\n<a class=\"cat-card-creative fade-in\" href=\"https://nawasa-elbahr.yoo7.com/f4-montada\">\n<div class=\"cat-icon\"><i class=\"fa-solid fa-laptop\"></i></div>\n<h3>الكمبيوتر وبرامجه</h3>\n</a>\n<a class=\"cat-card-creative fade-in\" href=\"https://nawasa-elbahr.yoo7.com/f12-montada\">\n<div class=\"cat-icon\"><i class=\"fa-solid fa-gamepad\"></i></div>\n<h3>منتدى الألعاب</h3>\n</a>\n<a class=\"cat-card-creative fade-in\" href=\"https://nawasa-elbahr.yoo7.com/f69-montada\">\n<div class=\"cat-icon\"><i class=\"fa-solid fa-code\"></i></div>\n<h3>لغات البرمجة</h3>\n</a>\n<!-- Lifestyle -->\n<a class=\"cat-card-creative fade-in\" href=\"https://nawasa-elbahr.yoo7.com/f55-montada\">\n<div class=\"cat-icon\"><i class=\"fa-solid fa-venus-mars\"></i></div>\n<h3>هـو و هـى</h3>\n</a>\n<a class=\"cat-card-creative fade-in\" href=\"https://nawasa-elbahr.yoo7.com/f13-montada\">\n<div class=\"cat-icon\"><i class=\"fa-solid fa-utensils\"></i></div>\n<h3>الطبخ والطهى</h3>\n</a>\n<a class=\"cat-card-creative fade-in\" href=\"https://nawasa-elbahr.yoo7.com/f22-montada\">\n<div class=\"cat-icon\"><i class=\"fa-solid fa-heart-pulse\"></i></div>\n<h3>المنتدى الطبى</h3>\n</a>\n<!-- Mobile -->\n<a class=\"cat-card-creative fade-in\" href=\"https://nawasa-elbahr.yoo7.com/f20-montada\">\n<div class=\"cat-icon\"><i class=\"fa-solid fa-mobile-screen\"></i></div>\n<h3>برامج الجوال</h3>\n</a>\n<!-- Education -->\n<a class=\"cat-card-creative fade-in\" href=\"https://nawasa-elbahr.yoo7.com/f46-montada\">\n<div class=\"cat-icon\"><i class=\"fa-solid fa-graduation-cap\"></i></div>\n<h3>المنتدى التعليمى</h3>\n</a>\n<!-- أقسام إضافية من الفهرس الرسمي للمنتدى -->\n<a class=\"cat-card-creative fade-in\" href=\"https://nawasa-elbahr.yoo7.com/f16-%D8%A3%D8%AE%D8%A8%D8%A7%D8%B1%D9%86%D9%88%D8%B3%D8%A7-%D8%A7%D9%84%D8%A8%D8%AD%D8%B1\">\n<div class=\"cat-icon\"><i class=\"fa-solid fa-bullhorn\"></i></div>\n<h3>أخبار نوسا البحر</h3>\n</a>\n<a class=\"cat-card-creative fade-in\" href=\"https://nawasa-elbahr.yoo7.com/f27-%D8%B5%D9%88%D8%B1-%D9%86%D9%88%D8%B3%D8%A7-%D8%A7%D9%84%D8%A8%D8%AD%D8%B1\">\n<div class=\"cat-icon\"><i class=\"fa-solid fa-camera-retro\"></i></div>\n<h3>صور نوسا البحر</h3>\n</a>\n<a class=\"cat-card-creative fade-in\" href=\"https://nawasa-elbahr.yoo7.com/f18-%D8%AB%D9%82%D8%A7%D9%81%D8%A9-%D9%83%D8%A7%D8%AA%D9%85-%D8%A7%D9%84%D8%B5%D9%88%D8%AA%D9%85%D9%82%D8%A7%D9%84%D8%A7%D8%AA\">\n<div class=\"cat-icon\"><i class=\"fa-solid fa-feather-pointed\"></i></div>\n<h3>الثقافة والمقالات</h3>\n</a>\n<a class=\"cat-card-creative fade-in\" href=\"https://nawasa-elbahr.yoo7.com/f15-%D9%85%D9%86%D8%AA%D8%AF%D9%89-%D8%A7%D9%84%D8%B3%D8%A7%D8%AD%D8%B1%D9%87-%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D8%AF%D9%8A%D8%B1%D9%87\">\n<div class=\"cat-icon\"><i class=\"fa-solid fa-futbol\"></i></div>\n<h3>منتدى الرياضة</h3>\n</a>\n<a class=\"cat-card-creative fade-in\" href=\"https://nawasa-elbahr.yoo7.com/f34-%D9%85%D9%86%D8%AA%D8%AF%D9%89-%D8%A7%D9%84%D8%B5%D9%88%D8%B1-%D9%88%D8%A7%D9%84%D9%81%D9%88%D8%AA%D9%88%D8%B4%D9%88%D8%A8-%D9%88%D8%A7%D9%84%D8%AC%D8%B1%D8%A7%D9%81%D9%83%D8%B3\">\n<div class=\"cat-icon\"><i class=\"fa-solid fa-image\"></i></div>\n<h3>الصور والفوتوشوب</h3>\n</a>\n</div>\n</div>\n</section>",
    cinema: "<section class=\"section cinema-section\" id=\"nawasaCinema\">\n<div class=\"cinema-header fade-in\">\n<a class=\"cinema-section-title\" href=\"https://nawasa-elbahr.yoo7.com/f41-montada\" target=\"_blank\">\n<i class=\"fa-solid fa-clapperboard fa-bounce\" style=\"color:var(--accent); margin-left:10px;\"></i>\n                    سينما نوسا البحر\n                </a>\n<div class=\"title-line\"></div>\n<p style=\"color:var(--text-secondary); margin-top:10px;\">أفلام الزمن الجميل - تجربة سينمائية ثلاثية\n                    الأبعاد</p>\n</div>\n<div class=\"cinema-theater\">\n<!-- 3D Curtains -->\n<div class=\"curtain-top\"></div>\n<div class=\"cinema-curtain curtain-left\" id=\"curtainLeft\"></div>\n<div class=\"cinema-curtain curtain-right\" id=\"curtainRight\"></div>\n<!-- Projector Beam -->\n<div class=\"projector-beam\"></div>\n<!-- Screen -->\n<div class=\"cinema-screen-wrapper\">\n<div class=\"cinema-screen\" id=\"cinemaScreen\">\n<!-- Slides Injected by JS -->\n</div>\n</div>\n<!-- 3D Movie Titles Marquee -->\n<div class=\"cinema-marquee-container\">\n<div class=\"cinema-marquee-track\" id=\"cinemaMarquee\">\n<a class=\"marquee-film-title\" href=\"https://nawasa-elbahr.yoo7.com/t10197-topic\" target=\"_blank\">\n<i class=\"fa-solid fa-masks-theater\"></i>\n                            الظلال في الجانب الآخر\n                        </a>\n<a class=\"marquee-film-title\" href=\"https://nawasa-elbahr.yoo7.com/t10623-topic\" target=\"_blank\">\n<i class=\"fa-solid fa-paw\"></i>\n                            الثعلب والحرباء\n                        </a>\n<a class=\"marquee-film-title\" href=\"https://nawasa-elbahr.yoo7.com/t10622-topic\" target=\"_blank\">\n<i class=\"fa-solid fa-person-walking-luggage\"></i>\n                            رحلة عذاب\n                        </a>\n<a class=\"marquee-film-title\" href=\"https://nawasa-elbahr.yoo7.com/t10504-topic\" target=\"_blank\">\n<i class=\"fa-solid fa-cat\"></i>\n                            الجاكوار السوداء\n                        </a>\n<a class=\"marquee-film-title\" href=\"https://nawasa-elbahr.yoo7.com/t13250-topic\" target=\"_blank\">\n<i class=\"fa-solid fa-star\"></i>\n                            سمارة\n                        </a>\n<!-- Duplicate for seamless loop -->\n<a class=\"marquee-film-title\" href=\"https://nawasa-elbahr.yoo7.com/t10197-topic\" target=\"_blank\">\n<i class=\"fa-solid fa-masks-theater\"></i>\n                            الظلال في الجانب الآخر\n                        </a>\n<a class=\"marquee-film-title\" href=\"https://nawasa-elbahr.yoo7.com/t10623-topic\" target=\"_blank\">\n<i class=\"fa-solid fa-paw\"></i>\n                            الثعلب والحرباء\n                        </a>\n<a class=\"marquee-film-title\" href=\"https://nawasa-elbahr.yoo7.com/t10622-topic\" target=\"_blank\">\n<i class=\"fa-solid fa-person-walking-luggage\"></i>\n                            رحلة عذاب\n                        </a>\n</div>\n</div>\n<!-- 3D Seats -->\n<div class=\"cinema-seats-container\">\n<div class=\"seats-row seats-row-1\">\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n</div>\n<div class=\"seats-row seats-row-2\">\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n</div>\n<div class=\"seats-row seats-row-3\">\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n<div class=\"seat\"></div>\n</div>\n</div>\n<!-- Navigation Dots -->\n<div class=\"cinema-dots\" id=\"cinemaDots\"></div>\n<!-- Film Strip Container (Below Seats) -->\n<div class=\"film-strip-container\">\n<div class=\"film-strip\" id=\"filmStrip\"></div>\n</div>\n<!-- Film Reels (Below Screen) -->\n<div class=\"film-reel reel-left\" id=\"reelLeft\"></div>\n<div class=\"film-reel reel-right\" id=\"reelRight\"></div>\n</div>\n\n</section>",
    clinic: "<section class=\"section medical-clinic-section\" id=\"nawasaClinic\">\n<div class=\"clinic-header fade-in\">\n<a class=\"clinic-section-title\" href=\"https://nawasa-elbahr.yoo7.com/f22-montada\" target=\"_blank\">\n<i class=\"fa-solid fa-heart-pulse\"></i>\n                    عيادة نوسا البحر\n                </a>\n<div class=\"title-line\"></div>\n<p>المنتدى الطبى - أحدث المواضيع والنصائح الصحية</p>\n</div>\n<div class=\"clinic-room-3d\">\n<!-- DNA Helix Decorations -->\n<div class=\"dna-helix left\">\n<div class=\"dna-strand\"></div>\n</div>\n<div class=\"dna-helix right\">\n<div class=\"dna-strand\"></div>\n</div>\n<!-- Navigation Buttons -->\n<!-- Navigation Buttons (Moved outside desk for better visibility) -->\n<button class=\"clinic-nav-btn next\" id=\"clinicNext\"><i class=\"fa-solid fa-chevron-left\"></i></button>\n<button class=\"clinic-nav-btn prev\" id=\"clinicPrev\"><i class=\"fa-solid fa-chevron-right\"></i></button>\n<!-- 3D Clinic Desk -->\n<div class=\"clinic-desk-wrapper\">\n<!-- Diagnostic Computer -->\n<div class=\"clinic-computer\">\n<div class=\"clinic-screen\">\n<!-- Screen Header -->\n<div class=\"screen-header\">\n<i class=\"fa-solid fa-laptop-medical\"></i>\n<span class=\"screen-header-logo\">عيادة نوسا البحر الطبية</span>\n<i class=\"fa-solid fa-notes-medical\"></i>\n</div>\n<!-- Slideshow Container -->\n<div class=\"clinic-slideshow\" id=\"clinicSlideshow\">\n<!-- Slides will be injected by JS -->\n</div>\n</div>\n</div>\n<!-- Computer Stand -->\n<div class=\"computer-stand\"></div>\n<!-- Stethoscope Decoration -->\n<div class=\"medical-equipment stethoscope\">\n<i class=\"fa-solid fa-stethoscope stethoscope-icon\"></i>\n</div>\n<!-- Heartbeat Monitor -->\n<div class=\"medical-equipment heartbeat-monitor\">\n<div class=\"heartbeat-line\"></div>\n</div>\n<!-- Pills Decoration -->\n<div class=\"pills-deco\">\n<div class=\"pill\"></div>\n<div class=\"pill\"></div>\n<div class=\"pill\"></div>\n</div>\n<!-- Syringe Decoration -->\n<div class=\"syringe-deco\">\n<i class=\"fa-solid fa-syringe\"></i>\n</div>\n</div>\n<!-- Floor Reflection -->\n<div class=\"clinic-floor-reflection\"></div>\n<!-- Navigation Dots -->\n<div class=\"clinic-dots\" id=\"clinicDots\"></div>\n</div>\n\n</section>"
  };
  function mount(id, html) {
    const host = document.getElementById(id);
    if (!host) return null;
    const template = document.createElement('template');
    template.innerHTML = String(html || '').trim();
    const node = template.content.firstElementChild;
    if (!node) return null;
    host.replaceWith(node);
    return node;
  }
  mount('nwFloatingUtilsMount', NW_MARKUP.floatingUtils);
  mount('nwUtilitiesModalMount', NW_MARKUP.utilitiesModal);
  mount('nwCategoriesMount', NW_MARKUP.categories);
  mount('nwCinemaMount', NW_MARKUP.cinema);
  mount('nwClinicMount', NW_MARKUP.clinic);

  const utilitiesDialog = document.getElementById('utilities-modal');
  if (utilitiesDialog) {
    utilitiesDialog.setAttribute('role', 'dialog');
    utilitiesDialog.setAttribute('aria-modal', 'true');
    utilitiesDialog.setAttribute('aria-hidden', 'true');
    utilitiesDialog.addEventListener('click', (event) => {
      if (event.target === utilitiesDialog && typeof window.closeModal === 'function') window.closeModal();
    });
  }
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && utilitiesDialog?.classList.contains('active') && typeof window.closeModal === 'function') {
      window.closeModal();
    }
  });

  // All legacy inline handlers are now safe declarative data actions.
  function dispatchAction(event, type) {
    const attr = 'data-nw-action-' + type;
    const target = event.target.closest('[' + attr + ']');
    if (!target) return;
    const action = target.getAttribute(attr);
    if (!action) return;
    let args = [];
    try { args = JSON.parse(target.getAttribute('data-nw-action-args') || '[]'); } catch (_) { args = []; }
    if (action === 'nwScrollTop') { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    const fn = window[action];
    if (typeof fn !== 'function') return;
    if (type === 'click') event.preventDefault();
    try { fn.apply(window, args); } catch (error) { console.error('Nawasa action failed:', action, error); }
  }
  document.addEventListener('click', (event) => dispatchAction(event, 'click'));
  document.addEventListener('input', (event) => dispatchAction(event, 'input'));
  document.addEventListener('change', (event) => dispatchAction(event, 'change'));
  window.NawasaUnifiedUI = { mountCount: 5 };
})();

/* ===== Original script 1: image deck ===== */
;(() => {

 document.addEventListener("DOMContentLoaded", () => {
                    const deckContainer = document.getElementById('solitaireDeck');
                    const infoContainer = document.getElementById('solitaireInfoContent');
                    const handIcon = document.getElementById('handData');
                    const btnNext = document.getElementById('solitaireNext');
                    const btnPrev = document.getElementById('solitairePrev');

                    // Recent shared photos are loaded dynamically from Forumotion /images.
                    let images = [
                        { src: 'https://2img.net/280x/i.servimg.com/u/f27/20/26/76/31/unname17.jpg', title: 'إنجيل برنابا كامل النسخة الأصلية قراءة مباشرة', desc: '', icon: 'fa-book-bible', link: 'https://nawasa-elbahr.yoo7.com/r27572' },
                        { src: 'https://2img.net/280x/i.servimg.com/u/f27/20/26/76/31/unname16.jpg', title: 'الطين.. تلك التميمةُ التي تركها المطرُ على ناصيةِ الشارع', desc: '', icon: 'fa-cloud-rain', link: 'https://nawasa-elbahr.yoo7.com/r27567' },
                        { src: 'https://2img.net/280x/i.servimg.com/u/f27/20/26/76/31/unname15.jpg', title: 'الطين.. تلك التميمةُ التي تركها المطرُ على ناصيةِ الشارع', desc: '', icon: 'fa-umbrella', link: 'https://nawasa-elbahr.yoo7.com/r27567' },
                        { src: 'https://2img.net/280x/i.servimg.com/u/f27/20/26/76/31/unname19.jpg', title: 'كونى معى روحاً تعانقُ واقعى وتحيطُ بالأحلامِ نهرَ حياتِى', desc: '', icon: 'fa-heart', link: 'https://nawasa-elbahr.yoo7.com/r27566' },
                        { src: 'https://2img.net/280x/i.servimg.com/u/f27/20/26/76/31/unname18.jpg', title: 'كونى معى روحاً تعانقُ واقعى وتحيطُ بالأحلامِ نهرَ حياتِى', desc: '', icon: 'fa-water', link: 'https://nawasa-elbahr.yoo7.com/r27566' },
                        { src: 'https://2img.net/280x/i.servimg.com/u/f27/20/26/76/31/3o10.jpg', title: 'نوسا سفر التاريخ المفقود', desc: '', icon: 'fa-scroll', link: 'https://nawasa-elbahr.yoo7.com/r27563' }
                    ];

                    let currentIndex = 0;
                    let autoPlayInterval;
                    let albumRefreshTimer = 0;
                    let albumSignature = '';
                    let latestImagesCache = [];
                    const originalImages = images.slice();
                    let usingRecentImages = false;
                    const albumLatestToggle = document.getElementById('nwAlbumLatestToggle');
                    const albumSourceStatus = document.getElementById('nwAlbumSourceStatus');
                    const albumPageUrl = 'https://nawasa-elbahr.yoo7.com/images';

                    const albumEscape = (value) => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
                    function albumImageUrl(raw) {
                        if (!raw) return '';
                        try {
                            let value = String(raw).trim().replace(/&amp;/g, '&');
                            if (value.startsWith('//')) value = 'https:' + value;
                            const url = new URL(value, albumPageUrl);
                            if (url.protocol === 'http:') url.protocol = 'https:';
                            if (url.protocol !== 'https:') return '';
                            if (/logo|avatar|smilies|smiley|favicon|toolbar|adserver|spacer/i.test(url.pathname)) return '';
                            return url.href;
                        } catch (_) { return ''; }
                    }
                    function albumTopicUrl(raw, fallback) {
                        try {
                            const url = new URL(raw || fallback || albumPageUrl, albumPageUrl);
                            return url.protocol === 'https:' ? url.href : (fallback || albumPageUrl);
                        } catch (_) { return fallback || albumPageUrl; }
                    }
                    function albumIconFor(title) {
                        const text = String(title || '');
                        if (/كتاب|قراءة|رواية|ديوان/.test(text)) return 'fa-book-open';
                        if (/شعر|قصيدة|أدب/.test(text)) return 'fa-feather-pointed';
                        if (/بحر|طبيعة|سماء|مطر/.test(text)) return 'fa-water';
                        if (/فن|رسم|تصميم|صورة/.test(text)) return 'fa-palette';
                        return 'fa-image';
                    }
                    function collectRecentForumImages(doc, rawHtml = '') {
                        const root = doc.querySelector('#imageList, .container-imgs-list, .images-list, #recentImages, .recent-images') || doc.body;
                        const found = [];
                        const seen = new Set();
                        const add = (source, titleValue, linkValue, descriptionValue) => {
                            const src = albumImageUrl(source);
                            if (!src || seen.has(src)) return;
                            seen.add(src);
                            const title = String(titleValue || '').replace(/\s+/g, ' ').trim() || `صورة حديثة من نوسا البحر ${found.length + 1}`;
                            const link = albumTopicUrl(linkValue, src);
                            const desc = String(descriptionValue || title).replace(/\s+/g, ' ').trim();
                            found.push({ src, title, desc, icon: albumIconFor(title), link });
                        };

                        Array.from(root.querySelectorAll('img')).forEach(img => {
                            const srcset = img.getAttribute('srcset') || '';
                            const srcsetBest = srcset.split(',').map(part => part.trim()).sort((a,b) => {
                                const wa = Number((a.match(/(\d+(?:\.\d+)?)w/) || [])[1] || 0);
                                const wb = Number((b.match(/(\d+(?:\.\d+)?)w/) || [])[1] || 0);
                                return wb - wa;
                            })[0]?.split(/\s+/)[0] || '';
                            const source = img.getAttribute('data-original') || img.getAttribute('data-src') || img.getAttribute('data-lazy-src') || img.getAttribute('data-image') || img.currentSrc || img.getAttribute('src') || srcsetBest;
                            const anchor = img.closest('a[href]');
                            const host = img.closest('figure, .image_column, .image-column, .image-item, .image, li, article, div') || img.parentElement;
                            const topicAnchor = host?.querySelector('a[href*="/t"],a[href*="/p"],a[href*="/viewtopic"]') || anchor;
                            const title = img.getAttribute('alt') || img.getAttribute('title') || anchor?.getAttribute('title') || topicAnchor?.textContent || host?.querySelector('figcaption,.title,.image-title,.topic-title,.post-title')?.textContent || '';
                            const anchorHref = anchor?.getAttribute('href') || '';
                            const topicHref = topicAnchor?.getAttribute('href') || anchorHref;
                            const directImageLink = /\.(?:jpe?g|png|gif|webp|avif)(?:[?#]|$)/i.test(anchorHref);
                            add(directImageLink ? anchorHref : source, title, topicHref && !/\.(?:jpe?g|png|gif|webp|avif)(?:[?#]|$)/i.test(topicHref) ? topicHref : '', host?.textContent || title);
                        });

                        Array.from(root.querySelectorAll('[style*="background-image"]')).forEach(node => {
                            const match = (node.getAttribute('style') || '').match(/url\(["']?([^"')]+)["']?\)/i);
                            if (!match) return;
                            const anchor = node.closest('a[href]');
                            add(match[1], node.getAttribute('title') || node.getAttribute('aria-label') || node.textContent, anchor?.getAttribute('href') || '', node.textContent);
                        });

                        // The Forumotion template may include a script-generated image payload.
                        if (!found.length) {
                            const scriptText = Array.from(root.querySelectorAll('script')).map(node => node.textContent || '').join('\n');
                            const text = [rawHtml, scriptText].join('\n');
                            const urls = text.match(/(?:https?:)?\\?\/\\?\/[a-z0-9._~:/?#[\]@!$&'()*+,;=%-]+\.(?:jpe?g|png|gif|webp|avif)(?:\?[^\s"'<>]*)?/gi) || [];
                            urls.forEach(url => add(url.replace(/\\\//g, '/'), '', '', ''));
                        }
                        return found.slice(0, 48);
                    }

                    function showAlbumMessage(message, isError = false) {
                        if (deckContainer) deckContainer.innerHTML = `<div class="nw-album-status ${isError ? 'is-error' : ''}" role="status"><i class="fa-solid ${isError ? 'fa-triangle-exclamation' : 'fa-circle-notch fa-spin'}"></i><span>${albumEscape(message)}</span></div>`;
                        if (infoContainer) {
                            infoContainer.innerHTML = `<div class="info-item active"><h3 class="info-title">${isError ? 'تعذر تحديث ألبوم الصور' : 'ألبوم صور نوسا البحر'}</h3><p class="info-desc">${albumEscape(message)}</p>${isError ? `<a class="btn-3d-creative" href="${albumPageUrl}" target="_blank" rel="noopener noreferrer"><span>فتح صور المنتدى</span><i class="fa-solid fa-arrow-up-right-from-square"></i></a><button type="button" class="btn-3d-creative" id="nwAlbumRetry"><span>إعادة المحاولة</span><i class="fa-solid fa-rotate"></i></button>` : ''}</div>`;
                            infoContainer.querySelector('#nwAlbumRetry')?.addEventListener('click', () => loadForumRecentImages(false));
                        }
                        if (btnNext) btnNext.disabled = true;
                        if (btnPrev) btnPrev.disabled = true;
                    }

                    function readForumImagesFromLiveFrame() {
                        return new Promise(resolve => {
                            // Use a live same-origin page when possible so Forumotion's imageList scripts can run.
                            if (location.origin !== new URL(albumPageUrl).origin) { resolve([]); return; }
                            const frame = document.createElement('iframe');
                            frame.setAttribute('title', 'مصدر صور المنتدى');
                            frame.setAttribute('aria-hidden', 'true');
                            frame.style.cssText = 'position:fixed;left:-10000px;top:-10000px;width:2px;height:2px;border:0;visibility:hidden;pointer-events:none';
                            let finished = false;
                            let observer = null;
                            let poll = 0;
                            let timeout = 0;
                            const finish = items => {
                                if (finished) return;
                                finished = true;
                                if (observer) observer.disconnect();
                                if (poll) clearInterval(poll);
                                if (timeout) clearTimeout(timeout);
                                frame.remove();
                                resolve(items || []);
                            };
                            const scan = () => {
                                try {
                                    const doc = frame.contentDocument;
                                    if (!doc || !doc.body) return;
                                    const items = collectRecentForumImages(doc, doc.documentElement?.innerHTML || '');
                                    if (items.length) finish(items);
                                    else if (!observer && doc.body) {
                                        observer = new MutationObserver(scan);
                                        observer.observe(doc.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src','data-src','style'] });
                                    }
                                } catch (_) { finish([]); }
                            };
                            frame.addEventListener('load', () => {
                                scan();
                                poll = setInterval(scan, 650);
                            }, { once: true });
                            frame.addEventListener('error', () => finish([]), { once: true });
                            timeout = setTimeout(() => finish([]), 12000);
                            frame.src = albumPageUrl;
                            document.body.appendChild(frame);
                        });
                    }

                    async function loadForumRecentImages(silent = false) {
                        if (!deckContainer || !infoContainer) return;
                        if (!silent && albumSourceStatus) albumSourceStatus.textContent = 'جارٍ تحميل أحدث الصور من المنتدى...';
                        if (albumLatestToggle) albumLatestToggle.disabled = true;
                        try {
                            const pageApi = window.NWForumPageApi;
                            if (!pageApi || typeof pageApi.fetchHtml !== 'function') throw new Error('محرك جلب صفحات المنتدى غير جاهز بعد.');
                            const html = await Promise.race([
                                pageApi.fetchHtml(albumPageUrl),
                                new Promise((_, reject) => setTimeout(() => reject(new Error('انتهت مهلة جلب ألبوم الصور.')), 26000))
                            ]);
                            const doc = new DOMParser().parseFromString(html, 'text/html');
                            let freshImages = collectRecentForumImages(doc, html);
                            if (!freshImages.length) freshImages = await readForumImagesFromLiveFrame();
                            if (!freshImages.length) throw new Error('لم يعرض المنتدى صورًا عامة قابلة للقراءة. قد تكون الصور مخفية بصلاحيات المنتدى أو لم تكتمل تهيئتها بعد.');
                            const signature = freshImages.map(item => item.src).join('|');
                            // Reuse the last successful recent-photo set when it has not changed.
                            latestImagesCache = freshImages.slice();
                            albumSignature = signature;
                            images = latestImagesCache.slice();
                            usingRecentImages = true;
                            if (albumLatestToggle) { albumLatestToggle.disabled = false; albumLatestToggle.setAttribute('aria-pressed','true'); albumLatestToggle.innerHTML = '<i class=\"fa-solid fa-images\"></i><span>الصور الأصلية</span>'; albumLatestToggle.title = 'العودة إلى صور الألبوم الأصلية'; }
                            if (albumSourceStatus) albumSourceStatus.textContent = 'أحدث الصور المشتركة في المنتدى';
                            currentIndex = 0;
                            if (btnNext) btnNext.disabled = images.length < 2;
                            if (btnPrev) btnPrev.disabled = images.length < 2;
                            initSolitaire();
                        } catch (error) {
                            if (albumLatestToggle) albumLatestToggle.disabled = false;
                            if (latestImagesCache.length) {
                                images = latestImagesCache.slice();
                                usingRecentImages = true;
                                currentIndex = 0;
                                if (albumLatestToggle) { albumLatestToggle.setAttribute('aria-pressed','true'); albumLatestToggle.innerHTML = '<i class=\"fa-solid fa-images\"></i><span>الصور الأصلية</span>'; }
                                initSolitaire();
                                if (albumSourceStatus) albumSourceStatus.textContent = 'تعذر تحديث الصور؛ نعرض آخر مجموعة تم تحميلها بنجاح.';
                                return;
                            }
                            if (albumSourceStatus) albumSourceStatus.textContent = 'تعذر جلب الصور الحديثة الآن؛ ما زال الألبوم الأصلي معروضًا. ' + (error?.message || '');
                            if (!images.length) showAlbumMessage(error?.message || 'تعذر جلب صور المنتدى الآن.', true);
                        }
                    }

                    function initSolitaire() {
                        if (!deckContainer || !infoContainer) return;
                        clearInterval(autoPlayInterval);
                        deckContainer.innerHTML = '';
                        infoContainer.innerHTML = '';
                        if (!images.length) { showAlbumMessage('لا توجد صور حديثة للعرض حاليًا.', true); return; }

                        // Add 3D Arrow Element Implementation
                        // Remove if exists to avoid duplication on re-runs
                        const existingArrow = document.getElementById('animArrow3D');
                        if (existingArrow) existingArrow.remove();

                        const arrowEl = document.createElement('i');
                        arrowEl.className = 'fa-solid fa-arrow-left connecting-arrow-3d';
                        arrowEl.id = 'animArrow3D';
                        deckContainer.parentElement.appendChild(arrowEl);

                        images.forEach((img, i) => {
                            // Create Card
                            const card = document.createElement('div');
                            card.className = 'solitaire-card';

                            const rot = (Math.random() * 4) - 2;
                            const offsetX = (Math.random() * 2) - 1;
                            const offsetY = (Math.random() * 2) - 1;

                            card.style.transform = `rotate(${rot}deg) translate(${offsetX}px, ${offsetY}px)`;
                            card.style.zIndex = images.length - i;

                            if (i === 0) card.classList.add('top-card');

                            // Card Content - Dual Image Structure for Blurred BG Effect
                            const safeSrc = albumEscape(img.src);
                            const safeTitle = albumEscape(img.title);
                            const safeIcon = /^fa-[a-z0-9-]+$/.test(img.icon || '') ? img.icon : 'fa-image';
                            card.innerHTML = `
                                <div class="solitaire-card-inner">
                                    <img src="${safeSrc}" class="solitaire-card-bg" alt="" loading="lazy" decoding="async">
                                    <img src="${safeSrc}" class="solitaire-card-img-main" alt="${safeTitle}" loading="lazy" decoding="async">
                                    <div class="card-icon-overlay"><i class="fa-solid ${safeIcon}"></i></div>
                                    <div class="card-hover-info">
                                        <i class="fa-solid ${safeIcon} hover-icon-large"></i>
                                        <div class="card-hover-title">${safeTitle}</div>
                                        <p><i class="fa-solid fa-arrow-pointer"></i> اضغط للتفاصيل</p>
                                    </div>
                                </div>
                            `;

                            // REMOVED: 3D Tilt Effect on Hover (Requested to remove frame movement)
                            // Only reset on leave if needed, but since we don't tilt, we just keep initial random pos.

                            card.addEventListener('click', () => {
                                window.open(albumTopicUrl(img.link, img.src), '_blank', 'noopener,noreferrer');
                            });

                            deckContainer.appendChild(card);

                            // Create Info Item
                            const info = document.createElement('div');
                            info.className = `info-item ${i === 0 ? 'active' : ''}`;
                            info.innerHTML = `
                                <h3 class="info-title"><i class="fa-solid ${safeIcon}" style="margin-left:10px; font-size:0.8em;"></i>${safeTitle}</h3>
                                <p class="info-desc">${albumEscape(img.desc || img.title)}</p>
                                <a href="${albumEscape(albumTopicUrl(img.link, img.src))}" target="_blank" rel="noopener noreferrer" class="btn-3d-creative">
                                    <span>مشاهدة الصورة أو موضوعها</span>
                                    <i class="fa-solid fa-up-right-from-square"></i>
                                </a>
                            `;
                            infoContainer.appendChild(info);
                        });

                        startAutoPlay();
                    }

                    function nextCard() {
                        if (!deckContainer || images.length < 2) return;
                        const cards = Array.from(deckContainer.children);
                        if (cards.length === 0) return;

                        const topCard = cards[currentIndex];
                        const currentInfo = infoContainer.children[currentIndex];
                        const arrow3D = document.getElementById('animArrow3D');

                        // Hand Animation - Trigger
                        if (handIcon) {
                            handIcon.classList.remove('animate');
                            void handIcon.offsetWidth;
                            handIcon.classList.add('animate');
                        }

                        // Arrow Animation - Trigger
                        if (arrow3D) {
                            arrow3D.classList.remove('animate');
                            void arrow3D.offsetWidth;
                            setTimeout(() => arrow3D.classList.add('animate'), 200);
                        }

                        // Fly Out Animation (Card being dealt)
                        setTimeout(() => {
                            topCard.classList.add('fly-out');
                            topCard.classList.remove('top-card');
                            currentInfo.classList.remove('active');
                        }, 400);

                        let nextIndex = (currentIndex + 1) % images.length;
                        const nextInfo = infoContainer.children[nextIndex];
                        const nextCardEl = cards[nextIndex];

                        // Show Next Info & Card Focus
                        setTimeout(() => {
                            if (nextInfo) nextInfo.classList.add('active');
                            if (nextCardEl) nextCardEl.classList.add('top-card');
                        }, 700);

                        // Reset position (Send to back of stack)
                        setTimeout(() => {
                            topCard.style.zIndex = -1; // Temporary lowest
                            topCard.classList.remove('fly-out');
                            topCard.classList.add('reset-pos');

                            // Re-sort Z-indices
                            cards.forEach((card, i) => {
                                let dist = (i - nextIndex + images.length) % images.length;
                                card.style.zIndex = images.length - dist;

                                if (i === currentIndex) {
                                    setTimeout(() => card.classList.remove('reset-pos'), 50);
                                }
                            });

                            currentIndex = nextIndex;
                        }, 1000);
                    }

                    function startAutoPlay() {
                        clearInterval(autoPlayInterval);
                        if (images.length > 1 && !document.hidden) autoPlayInterval = setInterval(nextCard, 6500);
                    }

                    function stopAutoPlay() {
                        clearInterval(autoPlayInterval);
                    }

                    // Restore the previous curated Nawasa photo album and its original deck experience.
                    // The original six photos, titles, icons and topic links remain unchanged.
                    initSolitaire();
                    document.addEventListener('visibilitychange', () => {
                        if (document.hidden) stopAutoPlay();
                        else startAutoPlay();
                    });

                    // Events
                    if (btnNext) btnNext.addEventListener('click', () => {
                        stopAutoPlay();
                        nextCard();
                        startAutoPlay();
                    });

                    if (btnPrev) btnPrev.addEventListener('click', () => {
                        stopAutoPlay();
                        nextCard(); // Simple cycle
                        startAutoPlay();
                    });

                    // Latest images button is a direct link to the official forum image gallery.
                    // It does not replace the current six-photo album.

                    // Hover pauses
                    deckContainer?.addEventListener('mouseenter', stopAutoPlay);
                    deckContainer?.addEventListener('mouseleave', startAutoPlay);
                });
    
})();

/* ===== Original script 2: cinema slider ===== */
;(() => {
/* Cinema slider: single timer, guarded transitions, pause when hidden or hovered. */
document.addEventListener('DOMContentLoaded', () => {
  const screen = document.getElementById('cinemaScreen');
  const dotsContainer = document.getElementById('cinemaDots');
  if (!screen || !dotsContainer) return;
  const movies = [
                        { title: 'الظلال في الجانب الآخر', desc: 'فيلم درامي كلاسيكي - بطولة نجلاء فتحي', link: 'https://nawasa-elbahr.yoo7.com/t10197-topic', img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=800', icon: 'fa-masks-theater' },
                        { title: 'الثعلب والحرباء', desc: 'إثارة وتشويق - ناهد شريف', link: 'https://nawasa-elbahr.yoo7.com/t10623-topic', img: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=800', icon: 'fa-paw' },
                        { title: 'رحلة عذاب', desc: 'دراما إنسانية مؤثرة', link: 'https://nawasa-elbahr.yoo7.com/t10622-topic', img: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&q=80&w=800', icon: 'fa-person-walking-luggage' },
                        { title: 'الجاكوار السوداء', desc: 'أكشن ومغامرات لا تنسى', link: 'https://nawasa-elbahr.yoo7.com/t10504-topic', img: 'https://images.unsplash.com/photo-1517604931442-710c8ef5ad25?auto=format&fit=crop&q=80&w=800', icon: 'fa-cat' },
                        { title: 'سمارة', desc: 'كلاسيكيات السينما المصرية', link: 'https://nawasa-elbahr.yoo7.com/t13250-topic', img: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&q=80&w=800', icon: 'fa-star' }
                    ];
  if (!movies.length) return;
  let currentIndex = 0;
  let timer = 0;
  let transitionToken = 0;
  const slides = [];
  const dots = [];
  screen.replaceChildren(); dotsContainer.replaceChildren();
  movies.forEach((movie, i) => {
    const slide = document.createElement('article');
    slide.className = 'film-slide' + (i === 0 ? ' active' : '');
    const img = document.createElement('img'); img.className = 'film-poster'; img.src = movie.img; img.alt = movie.title; img.loading = i === 0 ? 'eager' : 'lazy';
    const info = document.createElement('div'); info.className = 'film-info';
    const icon = document.createElement('i'); icon.className = 'fa-solid ' + movie.icon + ' film-icon-3d';
    const title = document.createElement('h3'); title.className = 'film-title'; title.textContent = movie.title;
    const desc = document.createElement('p'); desc.className = 'film-desc'; desc.textContent = movie.desc;
    const link = document.createElement('a'); link.className = 'btn-film'; link.href = movie.link; link.target = '_blank'; link.rel = 'noopener noreferrer';
    link.innerHTML = '<i class="fa-solid fa-ticket" aria-hidden="true"></i> مشاهدة الفيلم';
    info.append(icon, title, desc, link); slide.append(img, info); screen.appendChild(slide); slides.push(slide);
    const dot = document.createElement('button'); dot.type = 'button'; dot.className = 'cinema-dot' + (i === 0 ? ' active' : '');
    dot.dataset.index = String(i); dot.setAttribute('aria-label', 'عرض الفيلم ' + (i + 1)); dot.setAttribute('aria-pressed', String(i === 0));
    dot.addEventListener('click', () => { goToSlide(i); restart(); });
    dotsContainer.appendChild(dot); dots.push(dot);
  });
  function goToSlide(index) {
    const next = ((index % slides.length) + slides.length) % slides.length;
    if (next === currentIndex || !slides.length) return;
    const token = ++transitionToken;
    const previous = currentIndex;
    const reelLeft = document.getElementById('reelLeft');
    const reelRight = document.getElementById('reelRight');
    const filmStrip = document.getElementById('filmStrip');
    const curtainLeft = document.getElementById('curtainLeft');
    const curtainRight = document.getElementById('curtainRight');
    [[reelLeft,'spinning'],[reelRight,'spinning'],[filmStrip,'moving'],[curtainLeft,'opening'],[curtainRight,'opening']].forEach(([el, cls]) => {
      if (!el) return; el.classList.add(cls); window.setTimeout(() => el.classList.remove(cls), 1400);
    });
    slides[previous].classList.remove('active'); slides[previous].classList.add('exit');
    dots[previous].classList.remove('active'); dots[previous].setAttribute('aria-pressed','false');
    slides[next].classList.add('active'); dots[next].classList.add('active'); dots[next].setAttribute('aria-pressed','true');
    window.setTimeout(() => { if (token === transitionToken) slides[previous].classList.remove('exit'); }, 180);
    currentIndex = next;
  }
  const stop = () => { if (timer) window.clearInterval(timer); timer = 0; };
  const start = () => {
    stop();
    if (slides.length > 1 && !document.hidden && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      timer = window.setInterval(() => goToSlide(currentIndex + 1), 7000);
    }
  };
  const restart = () => start();
  const theater = screen.closest('.cinema-theater');
  theater?.addEventListener('mouseenter', stop); theater?.addEventListener('mouseleave', start);
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  start();
});
})();

/* ===== Original script 3: clinic slider ===== */
;(() => {
/* Clinic slider: one autoplay controller with hover, visibility, and reduced-motion guards. */
document.addEventListener('DOMContentLoaded', () => {
  const slideshow = document.getElementById('clinicSlideshow');
  const dotsContainer = document.getElementById('clinicDots');
  const prevBtn = document.getElementById('clinicPrev');
  const nextBtn = document.getElementById('clinicNext');
  if (!slideshow || !dotsContainer) return;
  const medicalTopics = [
                        {
                            title: 'يعمدون إلى تعقيد الأمور على المريض حتّى فى قراءة الروشتة',
                            desc: 'موضوع مهم عن صعوبات قراءة الوصفات الطبية',
                            link: 'https://nawasa-elbahr.yoo7.com/t13372-topic',
                            icon: 'fa-prescription',
                            img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400'
                        },
                        {
                            title: 'علاج البواسير بدون تدخل جراحى',
                            desc: 'طرق طبيعية وفعالة للعلاج',
                            link: 'https://nawasa-elbahr.yoo7.com/t13370-topic',
                            icon: 'fa-hand-holding-medical',
                            img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=400'
                        },
                        {
                            title: 'الفرق بين الفيروس والميكروب',
                            desc: 'معلومات طبية هامة للتفريق بينهما',
                            link: 'https://nawasa-elbahr.yoo7.com/t13015-topic',
                            icon: 'fa-virus',
                            img: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&q=80&w=400'
                        },
                        {
                            title: 'طريقة علاج تسلخات الاطفال بوصفة سحرية',
                            desc: 'وصفة طبيعية بدون كريمات وأدوية',
                            link: 'https://nawasa-elbahr.yoo7.com/t12662-topic',
                            icon: 'fa-baby',
                            img: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&q=80&w=400'
                        },
                        {
                            title: 'الجرجير أقوى من الفياجرا',
                            desc: 'فوائد صحية مذهلة للجرجير',
                            link: 'https://nawasa-elbahr.yoo7.com/t12312-topic',
                            icon: 'fa-leaf',
                            img: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=400'
                        },
                        {
                            title: 'الرياضة تنقذ حياتك من أزمات العمر',
                            desc: 'أهمية الرياضة للصحة العامة',
                            link: 'https://nawasa-elbahr.yoo7.com/t11587-topic',
                            icon: 'fa-person-running',
                            img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=400'
                        },
                        {
                            title: 'قلة السوائل سبب رئيسى فى الإصابة بحصوات الجهاز البولى',
                            desc: 'نصائح للوقاية من حصوات الكلى',
                            link: 'https://nawasa-elbahr.yoo7.com/t11586-topic',
                            icon: 'fa-droplet',
                            img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400'
                        },
                        {
                            title: 'علاج طبيعى لضعف النظر وتمارين لتقوية البصر',
                            desc: 'تمارين للاستغناء عن النظارة',
                            link: 'https://nawasa-elbahr.yoo7.com/t11514-topic',
                            icon: 'fa-eye',
                            img: 'https://images.unsplash.com/photo-1494869042583-f6c911f04b4c?auto=format&fit=crop&q=80&w=400'
                        },
                        {
                            title: 'دورة الاسعافات الأولية للحالات الطارئة',
                            desc: 'دورة كاملة صوتية mp3',
                            link: 'https://nawasa-elbahr.yoo7.com/t11420-topic',
                            icon: 'fa-kit-medical',
                            img: 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&q=80&w=400'
                        },
                        {
                            title: 'طريقة تنظيف الكبد بطرق طبيعية',
                            desc: 'كيف تنظف كبدك وتحافظ على صحته',
                            link: 'https://nawasa-elbahr.yoo7.com/t11338-topic',
                            icon: 'fa-heart',
                            img: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&q=80&w=400'
                        },
                        {
                            title: 'أسباب ضعف الذاكرة وطرق تقويتها',
                            desc: 'علاج ضعف الذاكرة بطرق فعالة',
                            link: 'https://nawasa-elbahr.yoo7.com/t11245-topic',
                            icon: 'fa-brain',
                            img: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&q=80&w=400'
                        },
                        {
                            title: 'أسباب نزيف الأنف وطريقة علاجه',
                            desc: 'معلومات طبية عن الرعاف وعلاجه',
                            link: 'https://nawasa-elbahr.yoo7.com/t11206-topic',
                            icon: 'fa-face-grimace',
                            img: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=400'
                        }
                    ];
  if (!medicalTopics.length) return;
  let currentSlide = 0;
  let autoPlayInterval = 0;
  const slides = []; const dots = [];
  slideshow.replaceChildren(); dotsContainer.replaceChildren();
  medicalTopics.forEach((topic, i) => {
    const slide = document.createElement('article'); slide.className = 'clinic-slide' + (i === 0 ? ' active' : '');
    const img = document.createElement('img'); img.src = topic.img; img.alt = topic.title; img.className = 'slide-topic-image'; img.loading = i === 0 ? 'eager' : 'lazy';
    const content = document.createElement('div'); content.className = 'slide-topic-content';
    const iconBox = document.createElement('div'); iconBox.className = 'slide-topic-icon';
    const icon = document.createElement('i'); icon.className = 'fa-solid ' + topic.icon; iconBox.appendChild(icon);
    const titleLink = document.createElement('a'); titleLink.href = topic.link; titleLink.target = '_blank'; titleLink.rel = 'noopener noreferrer'; titleLink.className = 'slide-topic-title-link';
    const title = document.createElement('h3'); title.className = 'slide-topic-title'; title.textContent = topic.title; titleLink.appendChild(title);
    const desc = document.createElement('p'); desc.className = 'slide-topic-desc'; desc.textContent = topic.desc;
    const more = document.createElement('a'); more.href = topic.link; more.target = '_blank'; more.rel = 'noopener noreferrer'; more.className = 'slide-topic-btn';
    more.innerHTML = '<i class="fa-solid fa-book-medical" aria-hidden="true"></i> اقرأ المزيد';
    content.append(iconBox, titleLink, desc, more); slide.append(img, content); slideshow.appendChild(slide); slides.push(slide);
    const dot = document.createElement('button'); dot.type = 'button'; dot.className = 'clinic-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'عرض الموضوع الطبي ' + (i + 1)); dot.setAttribute('aria-pressed', String(i === 0));
    dot.addEventListener('click', () => { goToClinicSlide(i); startAutoPlay(); });
    dotsContainer.appendChild(dot); dots.push(dot);
  });
  function goToClinicSlide(index) {
    if (!slides.length) return;
    const next = ((index % slides.length) + slides.length) % slides.length;
    slides[currentSlide].classList.remove('active'); dots[currentSlide].classList.remove('active'); dots[currentSlide].setAttribute('aria-pressed','false');
    currentSlide = next;
    slides[currentSlide].classList.add('active'); dots[currentSlide].classList.add('active'); dots[currentSlide].setAttribute('aria-pressed','true');
  }
  function stopAutoPlay() { if (autoPlayInterval) window.clearInterval(autoPlayInterval); autoPlayInterval = 0; }
  function startAutoPlay() {
    stopAutoPlay();
    if (slides.length > 1 && !document.hidden && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      autoPlayInterval = window.setInterval(() => goToClinicSlide(currentSlide + 1), 5500);
    }
  }
  prevBtn?.addEventListener('click', () => { goToClinicSlide(currentSlide - 1); startAutoPlay(); });
  nextBtn?.addEventListener('click', () => { goToClinicSlide(currentSlide + 1); startAutoPlay(); });
  const theater = slideshow.closest('.clinic-room-3d');
  theater?.addEventListener('mouseenter', stopAutoPlay); theater?.addEventListener('mouseleave', startAutoPlay);
  document.addEventListener('visibilitychange', () => document.hidden ? stopAutoPlay() : startAutoPlay());
  startAutoPlay();
});
})();

/* ===== Original script 4: theme and page interactions ===== */
;(() => {

 /* 
           Nawasa El Bahr Script
           Functionality: Theme Toggle, Custom Cursor, Scroll Animation, Hero 3D Card
        */

        document.addEventListener("DOMContentLoaded", () => {

            // --- Theme Toggle Logic ---
            const themeToggleBtn = document.querySelector(".theme-toggle");
            const body = document.body;

            // Check saved theme
            let savedTheme = null;
            try { savedTheme = localStorage.getItem("theme"); } catch (_) {}
            if (savedTheme === "light") {
                body.classList.add("light-mode");
                body.classList.remove("dark-mode");
            }

            if (themeToggleBtn) themeToggleBtn.addEventListener("click", () => {
                body.classList.toggle("light-mode");
                body.classList.toggle("dark-mode");
                const currentTheme = body.classList.contains("light-mode") ? "light" : "dark";
                try { localStorage.setItem("theme", currentTheme); } catch (_) {}
            });

            // --- Mobile Menu Toggle ---
            const menuBtn = document.querySelector(".mobile-menu-btn");
            const navbar = document.querySelector(".navbar");
            const navLinks = document.querySelectorAll(".nav-link");

            if (menuBtn && navbar) menuBtn.addEventListener("click", () => {
                navbar.classList.toggle("active");
                const icon = menuBtn.querySelector("i");
                if (icon) {
                    icon.classList.toggle("fa-xmark", navbar.classList.contains("active"));
                    icon.classList.toggle("fa-bars", !navbar.classList.contains("active"));
                }
            });

            // Close menu when clicking link
            navLinks.forEach(link => {
                link.addEventListener("click", () => {
                    navbar?.classList.remove("active");
                    const icon = menuBtn?.querySelector("i");
                    if (icon) { icon.classList.add("fa-bars"); icon.classList.remove("fa-xmark"); }
                });
            });

            // --- Professional Slideshow Controls ---
            let currentSlideIndex = 0;
            const slides = document.querySelectorAll('.slide');
            const indicators = document.querySelectorAll('.indicator');
            let autoSlideInterval;

            function showSlide(index) {
                if (!slides.length || !indicators.length) return;
                slides.forEach(slide => slide.classList.remove('active'));
                indicators.forEach(ind => ind.classList.remove('active'));
                const total = Math.min(slides.length, indicators.length);
                currentSlideIndex = ((index % total) + total) % total;
                slides[currentSlideIndex].classList.add('active');
                indicators[currentSlideIndex].classList.add('active');
            }

            window.changeSlide = function (direction) {
                showSlide(currentSlideIndex + direction);
                resetAutoSlide();
            }

            window.currentSlide = function (index) {
                showSlide(index);
                resetAutoSlide();
            }

            function autoSlide() {
                currentSlideIndex++;
                showSlide(currentSlideIndex);
            }

            function resetAutoSlide() {
                clearInterval(autoSlideInterval);
                if (!document.hidden && slides.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                    autoSlideInterval = setInterval(autoSlide, 5000);
                }
            }
            if (slides.length > 1) resetAutoSlide();
            document.addEventListener('visibilitychange', () => {
                if (document.hidden) clearInterval(autoSlideInterval); else resetAutoSlide();
            });

            // --- Lightweight custom cursor: coalesce pointer updates to one paint frame. ---
            const cursorDot = document.querySelector('[data-cursor-dot]');
            const cursorOutline = document.querySelector('[data-cursor-outline]');
            if (cursorDot && cursorOutline && window.matchMedia('(pointer:fine)').matches) {
                let cursorFrame = 0, cursorX = 0, cursorY = 0;
                window.addEventListener('pointermove', (e) => {
                    if (document.body.classList.contains('nw-search-modal-open') || document.body.classList.contains('nw-modal-lock')) return;
                    cursorX = e.clientX; cursorY = e.clientY;
                    if (cursorFrame) return;
                    cursorFrame = requestAnimationFrame(() => {
                        cursorFrame = 0;
                        cursorDot.style.left = cursorX + 'px'; cursorDot.style.top = cursorY + 'px';
                        cursorOutline.style.left = cursorX + 'px'; cursorOutline.style.top = cursorY + 'px';
                    });
                }, { passive: true });
                document.addEventListener('pointerover', (e) => {
                    if (e.target.closest('a,button,input,select,textarea,[role="button"]')) cursorOutline.classList.add('is-interactive');
                }, { passive: true });
                document.addEventListener('pointerout', (e) => {
                    if (e.target.closest('a,button,input,select,textarea,[role="button"]')) cursorOutline.classList.remove('is-interactive');
                }, { passive: true });
            }

            // --- RSS Feed Logic ---
            const rssFeedUrl = 'https://api.rss2json.com/v1/api.json?rss_url=https://nawasa-elbahr.yoo7.com/rss';
            const rssTrack = document.getElementById('rssTrack');
            const rssSection = document.getElementById('rssFeed');

            if (rssTrack && rssSection) {
                // Fetch Data
                fetch(rssFeedUrl)
                    .then(response => response.json())
                    .then(data => {
                        if (data.status === 'ok' && data.items.length > 0) {
                            renderRssItems(data.items);
                        } else {
                            rssTrack.innerHTML = '<p style="color:var(--text-secondary); padding:2rem;">لا توجد أخبار حالياً</p>';
                        }
                    })
                    .catch(error => {
                        console.error('Error fetching RSS:', error);
                        rssTrack.innerHTML = '<p style="color:var(--text-secondary); padding:2rem;">فشل تحميل الأخبار. يرجى المحاولة لاحقاً.</p>';
                    });

                function renderRssItems(items) {
                    rssTrack.innerHTML = '';
                    items.forEach(item => {
                        // Extract image from description or use placeholder
                        let imgUrl = 'https://i.servimg.com/u/f65/13/97/93/74/aaoco_10.png'; // Fallback
                        const imgMatch = item.description.match(/src="([^"]+)"/);
                        if (imgMatch) {
                            imgUrl = imgMatch[1];
                        }

                        const card = document.createElement('div');
                        card.className = 'rss-card';
                        card.innerHTML = `
                    <img src="${imgUrl}" alt="${item.title}" loading="lazy">
                    <h4>${item.title}</h4>
                    <a href="${item.link}" target="_blank" class="rss-link">اقرأ المزيد <i class="fa-solid fa-arrow-left"></i></a>
                `;
                        rssTrack.appendChild(card);
                    });

                    // Clone items for infinite loop feel (optional, but good for sliding)
                    // For now, simple sliding based on mouse position relative to container
                }


            }

            // --- Timeline (Announcements) Logic ---
            const timelineTrack = document.getElementById('timelineTrack');

            if (timelineTrack) {
                // Reuse the same RSS URL as requested
                // https://nawasa-elbahr.yoo7.com/rss
                const timelineFeedUrl = 'https://api.rss2json.com/v1/api.json?rss_url=https://nawasa-elbahr.yoo7.com/rss';

                fetch(timelineFeedUrl)
                    .then(res => res.json())
                    .then(data => {
                        if (data.status === 'ok' && data.items.length > 0) {
                            renderTimeline(data.items);
                        } else {
                            timelineTrack.innerHTML = '<p style="text-align:center;">لا توجد إعلانات حالياً</p>';
                        }
                    })
                    .catch(err => {
                        console.error('Timeline Error:', err);
                        timelineTrack.innerHTML = '<p style="text-align:center;">تعذر تحميل الإعلانات.</p>';
                    });

                function renderTimeline(items) {
                    timelineTrack.innerHTML = '';
                    items.forEach((item, index) => {
                        const div = document.createElement('div');
                        div.className = `timeline-item fade-in`;

                        // Extract icon or use random for floating background
                        const icons = ['fa-star', 'fa-bell', 'fa-lightbulb', 'fa-bullhorn'];
                        const randIcon = icons[Math.floor(Math.random() * icons.length)];

                        // Icon for title (interactive)
                        const titleIcon = 'fa-circle-check';

                        // Icon on the timeline axis
                        const timelineIcon = 'fa-calendar-check';

                        div.innerHTML = `
                                <!-- Node on the line -->
                                <div class="timeline-node">
                                    <i class="fa-solid ${randIcon}"></i>
                                </div>
                                <div class="timeline-date-badge">${item.pubDate.split(' ')[0]}</div>

                                <div class="timeline-content" style="text-align: right; direction: rtl;">
                                    <i class="fa-solid ${randIcon} timeline-icon-floating"></i>
                                    <h3 class="timeline-title">
                                        <i class="fa-solid ${titleIcon} title-icon-anim"></i>
                                        ${item.title}
                                    </h3>
                                    <a href="${item.link}" target="_blank" class="timeline-link">التكامل <i class="fa-solid fa-arrow-left"></i></a>
                                </div>
                            `;
                        timelineTrack.appendChild(div);

                        // Fix: Observe element for animation
                        if (typeof observer !== 'undefined') {
                            observer.observe(div);
                        } else {
                            div.style.opacity = 1;
                            div.style.transform = 'translateY(0)';
                        }
                    });
                }
            }


            // --- Hero 3D Card Effect ---
            const heroSection = document.querySelector(".hero");
            const heroCard = document.querySelector("#heroCard");

            // Check if hero elements exist to avoid errors on pages without them
            if (heroSection && heroCard) {
                heroSection.addEventListener("mousemove", (e) => {
                    // Calculate position relative to container
                    let xAxis = (window.innerWidth / 2 - e.pageX) / 20;
                    let yAxis = (window.innerHeight / 2 - e.pageY) / 20;

                    // Limit the rotation
                    heroCard.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
                });

                // Snap back on leave
                heroSection.addEventListener("mouseleave", () => {
                    heroCard.style.transform = `rotateY(0deg) rotateX(0deg)`;
                    heroCard.style.transition = "transform 0.5s ease";
                });

                heroSection.addEventListener("mouseenter", () => {
                    heroCard.style.transition = "none";
                });
            }

            // --- Scroll Animations (Intersection Observer) ---
            const observerOptions = {
                threshold: 0.1,
                rootMargin: "0px 0px -50px 0px"
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                    }
                });
            }, observerOptions);

            const fadeElements = document.querySelectorAll(".fade-in");
            fadeElements.forEach(el => observer.observe(el));


            // --- Slider Button Controls ---

            // Helper function to scroll tracks
            function scrollTrack(trackId, direction) {
                const track = document.getElementById(trackId);
                if (trackId === 'postsTrack' && window.NWLatestPostsCarousel) {
                    window.NWLatestPostsCarousel.move(direction === 'left' ? 1 : -1);
                    return;
                }
                if (track) {
                    const scrollAmount = 350;
                    track.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
                }
            }

            // Latest Posts Controls
            document.getElementById('postsPrev')?.addEventListener('click', () => {
                scrollTrack('postsTrack', 'right'); // Left button moves track right (shows previous)
            });

            document.getElementById('postsNext')?.addEventListener('click', () => {
                scrollTrack('postsTrack', 'left'); // Right button moves track left (shows next)
            });

            // RSS Controls (Hybrid approach)
            // Since RSS uses custom transform logic, we can also add manual offsets
            let rssManualOffset = 0;
            const rssTrackEl = document.getElementById('rssTrack');

            document.getElementById('rssPrev')?.addEventListener('click', () => {
                // In RTL, Prev (Right Arrow) moves track LEFT to show previous (right) items
                if (!rssTrackEl) return;
                const currentTransform = new WebKitCSSMatrix(window.getComputedStyle(rssTrackEl).transform);
                const currentX = currentTransform.m41;
                rssTrackEl.style.transform = `translateX(${currentX - 320}px)`;
            });

            document.getElementById('rssNext')?.addEventListener('click', () => {
                // In RTL, Next (Left Arrow) moves track RIGHT to show next (left) items
                if (!rssTrackEl) return;
                const currentTransform = new WebKitCSSMatrix(window.getComputedStyle(rssTrackEl).transform);
                const currentX = currentTransform.m41;
                rssTrackEl.style.transform = `translateX(${currentX + 320}px)`;
            });

            // --- Creative Gallery Logic (Manual Buttons Only) ---
            const gallerySection = document.querySelector('.gallery-section');
            const galleryTrack = document.getElementById('galleryTrack');
            const btnPrevGallery = document.getElementById('galleryPrev');
            const btnNextGallery = document.getElementById('galleryNext');


            // Search is handled by the unified forum search module only.
            // Keep the legacy topic-preview entry point as an adapter to the same reader.
            window.showTopicFrame = function (url) {
                if (typeof window.openForumTopic === 'function') {
                    window.openForumTopic(url, 'معاينة الموضوع', null, { source: 'blogs' });
                } else if (url) {
                    window.open(url, '_blank', 'noopener,noreferrer');
                }
            };

            if (galleryTrack && btnPrevGallery && btnNextGallery) {
                let currentIndex = 0;

                const updateGallery = (smooth = true) => {
                    const trackWidth = galleryTrack.parentElement.offsetWidth;
                    const item = galleryTrack.querySelector('.gallery-item');
                    if (!item) return;

                    const itemWidth = item.offsetWidth;
                    const gap = parseFloat(getComputedStyle(galleryTrack).gap) || 30;
                    const slideWidth = itemWidth + gap;

                    const itemsPerView = Math.max(1, Math.floor((trackWidth + gap) / slideWidth));
                    const itemsCount = galleryTrack.children.length;
                    const maxIndex = Math.max(0, itemsCount - itemsPerView);

                    if (currentIndex > maxIndex) currentIndex = maxIndex;
                    if (currentIndex < 0) currentIndex = 0;

                    // Positive for RTL: moving track right shows items to the left
                    const offset = currentIndex * slideWidth;
                    galleryTrack.style.transition = smooth ? 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)' : 'none';
                    galleryTrack.style.transform = `translateX(${offset}px)`;
                };

                btnNextGallery.addEventListener('click', () => {
                    const trackWidth = galleryTrack.parentElement.offsetWidth;
                    const item = galleryTrack.querySelector('.gallery-item');
                    const gap = parseFloat(getComputedStyle(galleryTrack).gap) || 30;
                    const slideWidth = item.offsetWidth + gap;
                    const itemsPerView = Math.max(1, Math.floor((trackWidth + gap) / slideWidth));
                    const itemsCount = galleryTrack.children.length;

                    if (currentIndex < itemsCount - itemsPerView) {
                        currentIndex++;
                    } else {
                        currentIndex = 0;
                    }
                    updateGallery();
                });

                btnPrevGallery.addEventListener('click', () => {
                    const trackWidth = galleryTrack.parentElement.offsetWidth;
                    const item = galleryTrack.querySelector('.gallery-item');
                    const gap = parseFloat(getComputedStyle(galleryTrack).gap) || 30;
                    const slideWidth = item.offsetWidth + gap;
                    const itemsPerView = Math.max(1, Math.floor((trackWidth + gap) / slideWidth));
                    const itemsCount = galleryTrack.children.length;

                    if (currentIndex > 0) {
                        currentIndex--;
                    } else {
                        currentIndex = Math.max(0, itemsCount - itemsPerView);
                    }
                    updateGallery();
                });

                // Initialize
                setTimeout(() => updateGallery(false), 100);
                window.addEventListener('resize', () => updateGallery(false));
            }

            // --- Directory Slider Logic ---
            const dirTrack = document.getElementById('dirTrack');
            const btnPrevDir = document.getElementById('dirPrev');
            const btnNextDir = document.getElementById('dirNext');

            if (dirTrack && btnPrevDir && btnNextDir) {
                let dirPosition = 0;
                const cardWidth = 244;

                const updateDirMaxScroll = () => {
                    return dirTrack.scrollWidth - dirTrack.parentElement.offsetWidth;
                };

                btnNextDir.addEventListener('click', () => {
                    const maxScroll = updateDirMaxScroll();
                    dirPosition += cardWidth;
                    if (dirPosition > maxScroll) dirPosition = maxScroll;
                    dirTrack.style.transform = `translateX(${dirPosition}px)`;
                });

                btnPrevDir.addEventListener('click', () => {
                    dirPosition -= cardWidth;
                    if (dirPosition < 0) dirPosition = 0;
                    dirTrack.style.transform = `translateX(${dirPosition}px)`;
                });
            }

        });
    
})();

/* ===== Original script 5: tools and visual components ===== */
;(() => {

        /* --- Consolidated Application Logic --- */
        let orbitTimer;
        let weatherFetched = false;
        let prayerFetched = false;

        // Toggle Orbit Menu (Now purely for manual/JS control if needed, hover is CSS-based)
        window.toggleOrbitMenu = function () {
            const menu = document.getElementById('floatingUtils');
            if (menu) menu.classList.toggle('active');
        };

        // Satellite Tooltips
        document.querySelectorAll('.satellite').forEach(btn => {
            btn.addEventListener('mouseenter', (e) => {
                const name = e.currentTarget.getAttribute('data-name');
                const desc = e.currentTarget.getAttribute('data-desc');
                const titleEl = document.getElementById('ot-title');
                const descEl = document.getElementById('ot-desc');
                const display = document.getElementById('orbit-tooltip-display');

                if (titleEl && descEl && display) {
                    titleEl.textContent = name;
                    descEl.textContent = desc;
                    display.classList.add('visible');
                }
            });

            btn.addEventListener('mouseleave', () => {
                const display = document.getElementById('orbit-tooltip-display');
                if (display) display.classList.remove('visible');
            });
        });

        // --- Modal Logic ---
        window.openTool = function (toolId) {
            if (typeof window.closeSearchOverlay === 'function') window.closeSearchOverlay();
            if (typeof window.closeForumReader === 'function') window.closeForumReader();
            const modal = document.getElementById('utilities-modal');
            const mainGrid = document.getElementById('main-tool-grid');
            const views = document.querySelectorAll('.tool-view');

            if (!modal) return;

            modal.classList.add('active');
            document.body.classList.add('nw-modal-lock');
            modal.setAttribute('aria-hidden', 'false');
            document.getElementById('utilities-btn-top')?.setAttribute('aria-expanded', 'true');

            views.forEach(v => v.style.display = 'none');
            mainGrid.style.display = 'none';

            if (toolId && toolId !== 'grid') {
                const targetView = document.getElementById('tool-view-' + toolId);
                if (targetView) {
                    targetView.style.display = 'block';
                    initTool(toolId);
                } else {
                    mainGrid.style.display = 'grid';
                }
            } else {
                mainGrid.style.display = 'grid';
            }
        };

        window.closeModal = function () {
            const modal = document.getElementById('utilities-modal');
            if (modal) { modal.classList.remove('active'); modal.setAttribute('aria-hidden', 'true'); }
            document.getElementById('utilities-btn-top')?.setAttribute('aria-expanded', 'false');
            const anotherOpen = document.querySelector('.nw-forum-modal.is-open, #searchModal.nw-search-open');
            document.body.classList.toggle('nw-modal-lock', !!anotherOpen);
        };

        window.showMainGrid = function () {
            const mainGrid = document.getElementById('main-tool-grid');
            const views = document.querySelectorAll('.tool-view');
            views.forEach(v => v.style.display = 'none');
            if (mainGrid) {
                mainGrid.style.display = 'grid';
                mainGrid.style.animation = 'fadeInDown 0.4s ease';
            }
        };

        // --- Tool Inits ---
        function initTool(toolId) {
            if (toolId === 'date') updateTime();
            if (toolId === 'world') updateWorldClock();
            if (toolId === 'weather') getWeather();
            if (toolId === 'prayer') getPrayerTimes();
            if (toolId === 'hijri') displayCurrentHijriDate();
            if (toolId === 'currency') calcExchange();
            if (toolId === 'calc') clearCalc();
            if (toolId === 'dict') {
                document.getElementById('dict-result').innerHTML = '<p style="color:var(--text-secondary); text-align:center;">نتائج البحث ستظهر هنا</p>';
                document.getElementById('dict-search-input').value = '';
            }
            if (toolId === 'consult') {
                document.getElementById('medical-search-q').value = '';
            }
        }

        // Medical Quick Search Function
        window.medicalQuickSearch = function () {
            const query = document.getElementById('medical-search-q').value.trim();
            const resultsArea = document.getElementById('medical-results-area');
            const tipsArea = document.getElementById('medical-static-tips');
            const iframe = document.getElementById('medicalSearchIframe');

            if (!query) {
                alert('يرجى كتابة موضوع البحث');
                return;
            }

            // Show results area and hide tips
            if (resultsArea) resultsArea.style.display = 'block';
            if (tipsArea) tipsArea.style.display = 'none';

            // Load search results directly in the iframe
            const searchUrl = `https://nawasa-elbahr.yoo7.com/search?search_keywords=${encodeURIComponent(query)}`;
            if (iframe) iframe.src = searchUrl;
        };

        window.closeMedicalSearch = function () {
            const resultsArea = document.getElementById('medical-results-area');
            const tipsArea = document.getElementById('medical-static-tips');
            const iframe = document.getElementById('medicalSearchIframe');

            if (resultsArea) resultsArea.style.display = 'none';
            if (tipsArea) tipsArea.style.display = 'grid';
            if (iframe) iframe.src = 'about:blank';
        };

        // 1. Date & Time
        function updateTime() {
            const now = new Date();
            const timeStr = now.toLocaleTimeString('ar-EG');
            const dateStr = now.toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

            const timeEl = document.getElementById('live-time');
            const dateEl = document.getElementById('live-date');
            if (timeEl) timeEl.textContent = timeStr;
            if (dateEl) dateEl.textContent = dateStr;

            const dateView = document.getElementById('tool-view-date');
            if (dateView && dateView.style.display === 'block' && !document.hidden) {
                setTimeout(updateTime, 1000);
            }
        }

        // 2. World Clock
        function updateWorldClock() {
            const cities = {
                'cairo': 'Africa/Cairo',
                'mecca': 'Asia/Riyadh',
                'london': 'Europe/London',
                'ny': 'America/New_York',
                'tokyo': 'Asia/Tokyo',
                'dubai': 'Asia/Dubai'
            };

            for (let id in cities) {
                const el = document.getElementById('wc-' + id);
                if (el) {
                    const time = new Date().toLocaleTimeString('en-US', { timeZone: cities[id], hour: '2-digit', minute: '2-digit', hour12: false });
                    el.textContent = time;
                }
            }

            const worldView = document.getElementById('tool-view-world');
            if (worldView && worldView.style.display === 'block' && !document.hidden) {
                setTimeout(updateWorldClock, 1000);
            }
        }

        // 3. Weather
        async function getWeather() {
            if (weatherFetched) return;
            const tempEl = document.getElementById('w-temp');
            const descEl = document.getElementById('w-desc');

            try {
                const lat = 30.04;
                const lon = 31.23;
                const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

                const res = await fetch(url);
                const data = await res.json();

                if (data.current_weather) {
                    tempEl.textContent = data.current_weather.temperature + "°C";
                    const code = data.current_weather.weathercode;
                    let desc = "مشمس";
                    if (code > 3) desc = "غائم";
                    if (code > 40) desc = "ضباب";
                    if (code > 50) desc = "ممطر";
                    if (code > 90) desc = "عاصف";

                    descEl.textContent = desc + " (القاهرة)";
                    weatherFetched = true;
                }
            } catch (e) {
                descEl.textContent = "حدث خطأ في جلب الطقس";
            }
        }

        // 4. Prayer Times
        async function getPrayerTimes() {
            if (prayerFetched) return;
            const list = document.getElementById('prayer-times-list');

            try {
                const res = await fetch('https://api.aladhan.com/v1/timingsByCity?city=Cairo&country=Egypt&method=5');
                const data = await res.json();
                const timings = data.data.timings;

                let html = '';
                const prayers = {
                    "Fajr": "الفجر",
                    "Dhuhr": "الظهر",
                    "Asr": "العصر",
                    "Maghrib": "المغرب",
                    "Isha": "العشاء"
                };

                for (let key in prayers) {
                    html += `
                    <div class="prayer-time-row">
                        <span>${prayers[key]}</span>
                        <span style="font-weight:bold; color:var(--primary);">${timings[key]}</span>
                    </div>`;
                }
                list.innerHTML = html;
                prayerFetched = true;
            } catch (e) {
                list.innerHTML = "فشل التحميل";
            }
        }

        // 5. Hijri Calendar & Converter
        window.convertDate = function (toHijri) {
            const input = document.getElementById('date-convert-input').value;
            const resEl = document.getElementById('convert-result');
            if (!input) {
                resEl.innerHTML = '<span style="color:var(--text-secondary);">يرجى اختيار تاريخ</span>';
                return;
            }

            const date = new Date(input);
            if (isNaN(date.getTime())) {
                resEl.innerHTML = '<span style="color:var(--danger);">تاريخ غير صحيح</span>';
                return;
            }

            if (toHijri) {
                const hijri = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                    numberingSystem: 'arab'
                }).format(date);
                resEl.innerHTML = `<i class="ri-calendar-check-fill" style="color:var(--primary);"></i> التاريخ الهجري: <b style="color:var(--primary)">${hijri}</b>`;
            } else {
                const gregorian = date.toLocaleDateString('ar-EG', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                });
                resEl.innerHTML = `<i class="ri-calendar-line" style="color:var(--accent);"></i> التاريخ الميلادي: <b style="color:var(--accent)">${gregorian}</b>`;
            }
        };

        // Set today's date in the input
        window.setTodayDate = function () {
            const today = new Date();
            const year = today.getFullYear();
            const month = String(today.getMonth() + 1).padStart(2, '0');
            const day = String(today.getDate()).padStart(2, '0');
            const dateInput = document.getElementById('date-convert-input');
            if (dateInput) {
                dateInput.value = `${year}-${month}-${day}`;
                convertDate(true); // Auto convert to show result
            }
        };

        // Display current Hijri date
        window.displayCurrentHijriDate = function () {
            const today = new Date();
            const hijriDate = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric',
                numberingSystem: 'arab'
            }).format(today);

            const hijriEl = document.getElementById('current-hijri-date');
            if (hijriEl) {
                hijriEl.textContent = hijriDate;
            }
        };

        // 6. Currency Exchange Logic (UPDATED)
        let exchangeDir = 0; // 0: EGP to Target, 1: Target to EGP

        window.toggleExchangeDir = function () {
            exchangeDir = exchangeDir === 0 ? 1 : 0;
            const icon = document.getElementById('dir-icon');
            const labelFrom = document.getElementById('label-from');
            const labelTo = document.getElementById('label-to');

            if (exchangeDir === 0) {
                icon.className = 'ri-arrow-left-right-line';
                labelFrom.textContent = 'من (جنيه مصري)';
                labelTo.textContent = 'إلى عملة';
            } else {
                icon.className = 'ri-arrow-right-left-line';
                labelFrom.textContent = 'من العملة المختارة';
                labelTo.textContent = 'إلى (جنيه مصري)';
            }
            calcExchange();
        };

        window.calcExchange = function () {
            const amount = parseFloat(document.getElementById('curr-amount').value) || 0;
            const target = document.getElementById('curr-target').value;
            const resultEl = document.getElementById('curr-result');

            // Current Market Rates (1 EGP = ...)
            const rates = {
                'USD': 0.0198, // ~50.4 EGP/USD
                'SAR': 0.0744, // ~13.44 EGP/SAR
                'EUR': 0.0184, // ~54.2 EGP/EUR
                'KWD': 0.0061  // ~164.1 EGP/KWD
            };

            let converted = 0;
            const symbols = { 'USD': '$', 'SAR': 'ر.س', 'EUR': '€', 'KWD': 'د.ك' };

            if (exchangeDir === 0) {
                converted = (amount * rates[target]).toFixed(2);
                if (resultEl) resultEl.innerHTML = `${converted} <span style="font-size:1rem; opacity:0.8;">${symbols[target]}</span>`;
            } else {
                converted = (amount / rates[target]).toFixed(2);
                if (resultEl) resultEl.innerHTML = `${converted} <span style="font-size:1rem; opacity:0.8;">ج.م</span>`;
            }

            if (resultEl) {
                resultEl.style.transform = 'scale(1.1)';
                setTimeout(() => resultEl.style.transform = 'scale(1)', 100);
            }
        };

        // Zodiac
        window.calcZodiac = function () {
            const day = parseInt(document.getElementById('z-day').value);
            const month = parseInt(document.getElementById('z-month').value);
            const nameEl = document.getElementById('z-sign-name');
            const traitsEl = document.getElementById('z-sign-traits');

            if (!day || !month) {
                nameEl.textContent = "يرجى إدخال التاريخ";
                traitsEl.textContent = "";
                return;
            }

            const zodiacs = [
                { name: "الجدي", start: [1, 1], end: [1, 19], traits: "عملي، حكيم، طموح، منضبط، صبور، حذر." },
                { name: "الدلو", start: [1, 20], end: [2, 18], traits: "ودود، إنساني، صادق، وفي، مبتكر، مستقل." },
                { name: "الحوت", start: [2, 19], end: [3, 20], traits: "خيالي، حساس، عطوف، طيب القلب، غير أناني." },
                { name: "الحمل", start: [3, 21], end: [4, 19], traits: "مقدام، نشيط، شجاع، متحمس، واثق بنفسه." },
                { name: "الثور", start: [4, 20], end: [5, 20], traits: "يعتمد عليه، صبور، موسيقي، عملي." },
                { name: "الجوزاء", start: [5, 21], end: [6, 20], traits: "فضولي، قابل للتكيف، قادر على تبادل الأفكار." },
                { name: "السرطان", start: [6, 21], end: [7, 22], traits: "عاطفي، محب، حدسي، خيالي، حذر." },
                { name: "الأسد", start: [7, 23], end: [8, 22], traits: "كريم، دافئ، مبدع، متحمس، واسع الأفق." },
                { name: "العذراء", start: [8, 23], end: [9, 22], traits: "متواضع، خجول، دقيق، يعتمد عليه، عملي." },
                { name: "الميزان", start: [9, 23], end: [10, 22], traits: "دبلوماسي، رومانسي، ساحر، سهل الإنقياد." },
                { name: "العقرب", start: [10, 23], end: [11, 21], traits: "عاطفي، قوي الإرادة، حدسي، جذاب." },
                { name: "القوس", start: [11, 22], end: [12, 21], traits: "متفائل، محب للحرية، مرح، صادق." },
                { name: "الجدي", start: [12, 22], end: [12, 31], traits: "عملي، حكيم، طموح، منضبط، صبور." }
            ];

            let sign = null;
            for (let z of zodiacs) {
                if (
                    (month === z.start[0] && day >= z.start[1]) ||
                    (month === z.end[0] && day <= z.end[1])
                ) {
                    sign = z;
                    break;
                }
            }

            if (sign) {
                nameEl.textContent = "برج: " + sign.name;
                traitsEl.textContent = "صفاته: " + sign.traits;
            } else {
                nameEl.textContent = "تاريخ غير صحيح";
            }
        };

        // 6. Luck Today
        window.getLuckNow = function () {
            const msgs = [
                "يوم ممتاز للبدء في مشاريع جديدة.",
                "عليك الحذر من المصاريف الزائدة اليوم.",
                "فرصة رائعة للقاء أصدقاء قدامى.",
                "النجاح حليفك في العمل اليوم.",
                "خذ قسطاً من الراحة، أنت بحاجة إليها.",
                "أخبار سارة في الطريق إليك.",
                "تجنب الانفعال وحافظ على هدوئك.",
                "الحظ يبتسم لك في الأمور العاطفية."
            ];
            const loading = document.getElementById('luck-loading');
            const content = document.getElementById('luck-content');

            loading.style.display = 'block';
            content.style.display = 'none';

            setTimeout(() => {
                loading.style.display = 'none';
                content.style.display = 'block';
                const rand = Math.floor(Math.random() * msgs.length);
                content.innerHTML = `<h3 style='color:var(--primary); marginBottom:10px'>${msgs[rand]}</h3>`;
            }, 1000);
        }

        // 7. Scientific Calculator
        let calcVal = "";
        window.appCalc = function (char) {
            if (char === 'sin(' || char === 'cos(' || char === 'tan(' || char === 'sqrt(' || char === 'exp(') {
                calcVal += "Math." + char;
            } else if (char === 'log(') {
                calcVal += "Math.log10(";
            } else if (char === 'ln(') {
                calcVal += "Math.log(";
            } else if (char === 'pow(') {
                calcVal += "**";
            } else if (char === 'PI') {
                calcVal += "Math.PI";
            } else {
                calcVal += char;
            }

            updateCalcDisplay();
        };

        function updateCalcDisplay() {
            // Precise replacement to avoid function name overlap
            let displayVal = calcVal
                .replace(/Math\.log10\(/g, "log(")
                .replace(/Math\.log\(/g, "ln(")
                .replace(/Math\.sin\(/g, "sin(")
                .replace(/Math\.cos\(/g, "cos(")
                .replace(/Math\.tan\(/g, "tan(")
                .replace(/Math\.sqrt\(/g, "sqrt(")
                .replace(/Math\.exp\(/g, "exp(")
                .replace(/Math\.PI/g, "π")
                .replace(/\*\*/g, "^");

            document.getElementById('calc-display').value = displayVal || "0";
            document.getElementById('calc-expression').textContent = displayVal;
        }

        window.execCalc = function () {
            try {
                // Handle basic eval for normal expressions
                let res = eval(calcVal);
                if (typeof res === 'number') {
                    if (!Number.isFinite(res)) res = "Infinity";
                    else if (!Number.isInteger(res)) res = res.toFixed(6);
                }
                document.getElementById('calc-display').value = res;
                calcVal = res.toString();
            } catch (e) {
                document.getElementById('calc-display').value = "Error";
                calcVal = "";
            }
        };

        window.backspaceCalc = function () {
            calcVal = calcVal.slice(0, -1);
            updateCalcDisplay();
        };

        window.clearCalc = function () {
            calcVal = "";
            updateCalcDisplay();
        };

        window.geoCalc = function (type) {
            let val = parseFloat(document.getElementById('calc-display').value) || 0;
            let res = 0;
            let label = "";

            if (type === 'areaCircle') {
                res = Math.PI * val * val;
                label = "مساحة الدائرة (نق=" + val + ")";
            } else if (type === 'periCircle') {
                res = 2 * Math.PI * val;
                label = "محيط الدائرة (نق=" + val + ")";
            } else if (type === 'areaRect') {
                let w = prompt("أدخل العرض:");
                if (w) res = val * parseFloat(w);
                label = "مساحة المستطيل";
            } else if (type === 'areaTri') {
                let h = prompt("أدخل الارتفاع:");
                if (h) res = 0.5 * val * parseFloat(h);
                label = "مساحة المثلث";
            }

            document.getElementById('calc-expression').textContent = label;
            document.getElementById('calc-display').value = res.toFixed(6);
            calcVal = res.toString();
        };

        window.solveEq = function (degree) {
            if (degree === 2) {
                let a = prompt("أدخل معامل س² (a):", "1");
                let b = prompt("أدخل معامل س (b):", "0");
                let c = prompt("أدخل الحد الثابت (c):", "0");
                if (a && b && c) {
                    a = parseFloat(a); b = parseFloat(b); c = parseFloat(c);
                    let d = b * b - 4 * a * c;
                    if (d > 0) {
                        let x1 = (-b + Math.sqrt(d)) / (2 * a);
                        let x2 = (-b - Math.sqrt(d)) / (2 * a);
                        document.getElementById('calc-expression').innerText = `جذور المعادلة: ${a}x² + ${b}x + ${c} = 0`;
                        document.getElementById('calc-display').value = `x1=${x1.toFixed(4)}, x2=${x2.toFixed(4)}`;
                    } else if (d === 0) {
                        let x = -b / (2 * a);
                        document.getElementById('calc-display').value = `x=${x.toFixed(4)}`;
                    } else {
                        document.getElementById('calc-display').value = "لا توجد جذور حقيقية";
                    }
                }
            } else if (degree === 3) {
                // Simplified Cubic for a=1, or just generic solver prompt
                let a = parseFloat(prompt("أدخل a (معامل س³):", "1") || 1);
                let b = parseFloat(prompt("أدخل b (معامل س²):", "0") || 0);
                let c = parseFloat(prompt("أدخل c (معامل س):", "0") || 0);
                let d = parseFloat(prompt("أدخل d (الحد الثابت):", "0") || 0);

                // Using a basic numeric or Cardano approach isn't fit for a quick prompt, 
                // but let's provide a basic roots display for a simple case or a message.
                document.getElementById('calc-expression').innerText = `${a}x³ + ${b}x² + ${c}x + ${d} = 0`;
                document.getElementById('calc-display').value = "جاري الحل... (ميزة متقدمة)";

                // Add actual cubic logic if needed, but for now, quadratic is primary.
                // Let's implement a basic cubic root solver (Newton's method or similar)
                function f(x) { return a * x * x * x + b * x * x + c * x + d; }
                function df(x) { return 3 * a * x * x + 2 * b * x + c; }
                let x0 = 0;
                for (let i = 0; i < 20; i++) {
                    x0 = x0 - f(x0) / df(x0);
                }
                document.getElementById('calc-display').value = `جذر حقيقي تقريبي: x≈${x0.toFixed(4)}`;
            }
        };

        // 8. Health Enhanced
        window.switchHealthTab = function (tab) {
            document.querySelectorAll('.health-tabs .tool-btn').forEach(b => b.classList.remove('active-tab'));
            document.getElementById('ht-' + tab).classList.add('active-tab');

            document.getElementById('h-sec-bmi').style.display = 'none';
            document.getElementById('h-sec-preg').style.display = 'none';
            document.getElementById('h-sec-period').style.display = 'none';

            document.getElementById('h-sec-' + tab).style.display = 'block';
        };

        window.calcBMI = function () {
            const w = parseFloat(document.getElementById('h-weight').value);
            const h = parseFloat(document.getElementById('h-height').value);
            const resEl = document.getElementById('bmi-result');

            if (!w || !h) {
                resEl.textContent = "أدخل البيانات";
                return;
            }

            const bmi = w / ((h / 100) * (h / 100));
            let status = "";
            if (bmi < 18.5) status = "نحافة";
            else if (bmi < 25) status = "وزن مثالي";
            else if (bmi < 30) status = "زيادة وزن";
            else status = "سمنة";

            resEl.innerHTML = `مؤشر كتلة الجسم: ${bmi.toFixed(1)} <br> الحالة: <span style="color:var(--primary)">${status}</span>`;
        };

        window.calcPregnancy = function () {
            const date = document.getElementById('preg-date').value;
            const resEl = document.getElementById('preg-result');
            if (!date) { resEl.textContent = "أدخلي التاريخ"; return; }

            const lmp = new Date(date);
            const dueDate = new Date(lmp);
            dueDate.setDate(lmp.getDate() + 280);

            resEl.innerHTML = `موعد الولادة المتوقع: <span style='color:var(--primary)'>${dueDate.toLocaleDateString('ar-EG')}</span>`;
        }

        window.calcPeriod = function () {
            const date = document.getElementById('period-date').value;
            const cycle = parseInt(document.getElementById('period-cycle').value) || 28;
            const resEl = document.getElementById('period-result');

            if (!date) { resEl.textContent = "أدخلي التاريخ"; return; }

            const last = new Date(date);
            const next = new Date(last);
            next.setDate(last.getDate() + cycle);
            const fertileStart = new Date(next);
            fertileStart.setDate(next.getDate() - 14 - 5);

            resEl.innerHTML = `الدورة القادمة: <span style='color:var(--primary)'>${next.toLocaleDateString('ar-EG')}</span><br>التبويض يبدأ تقريباً: ${fertileStart.toLocaleDateString('ar-EG')}`;
        }

        // 9. Dictionary Logic
        window.searchDictionary = async function () {
            const query = document.getElementById('dict-search-input').value.trim();
            const resEl = document.getElementById('dict-result');
            if (!query) return;

            resEl.innerHTML = '<p style="text-align:center;"><i class="fa-solid fa-spinner fa-spin"></i> جاري البحث...</p>';

            try {
                // Using free dictionary API
                const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${query}`);
                const data = await response.json();

                if (Array.isArray(data)) {
                    let html = `<h4 style="color:var(--primary); margin-bottom:10px;">${data[0].word}</h4>`;
                    data[0].meanings.forEach(m => {
                        html += `<p><b>[${m.partOfSpeech}]</b> ${m.definitions[0].definition}</p>`;
                        if (m.definitions[0].example) {
                            html += `<p style="font-style:italic; font-size:0.85rem; color:var(--text-secondary);">Example: ${m.definitions[0].example}</p>`;
                        }
                    });
                    resEl.innerHTML = html;
                } else {
                    resEl.innerHTML = '<p style="text-align:center; color:var(--danger);">عذراً، لم يتم العثور على الكلمة (يدعم الإنجليزية حالياً).</p>';
                }
            } catch (e) {
                resEl.innerHTML = '<p style="text-align:center; color:var(--danger);">تعذر الاتصال بالقاموس.</p>';
            }
        };

        // Initialize display for hijri on load if needed
        document.addEventListener('DOMContentLoaded', () => {
            if (typeof displayCurrentHijriDate === 'function') displayCurrentHijriDate();
        });

        /* --- Elite Professional 3D Ads --- */
        const adData = [
            {
                img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiTUwkH3GjQ1-IuB5PYGxcALeGFqWdwgqfWEwvxqHxcBbgKxx6V45bpxiKYQe-QgV_jP1OGoo9_au1RXu_eJ0cgz5ciUvNNjBffEkhefpdY3ocaiFzOtKYhh36ZA_-zzne0PNPvbhHCYl9BkCGDIsJWZ8G1omuckiW9pRBYDJAcQyIBk8qqXUqg2PB3z6M/s1600/Untitled.png',
                title: 'مشد البنطلون بكبش',
                desc: 'يشد البطن ويضبط القوام بشكل احترافي وأنيق.',
                link: 'https://www.facebook.com/SlimingCorset.eg',
                icon: 'ri-t-shirt-air-line'
            },
            {
                img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEitCBFIpEREQUbrCiqlbuQfcMYfUsbh5EiaiWbmdkfb1bqgUJlvaQ4DjTjtXgfdqavUGsMII5Hbj9WJGVUxqw30QUwWE91OnIWml-Xelu86m842ui3rUn2_qS-Dc98IqfdAOQ-pRznTnSM6-JRZzTDLDPwQ8nH39KaMwWiab4ZLQFNCJa0b4cNMsAsGNiMT/s1600/428518484_385413271097688_8975573111447866434_n.jpg',
                title: 'قوام مثالي متناسق',
                desc: 'تصميم مبتكر يمنحك القوام الذي تحلمين به.',
                link: 'https://www.facebook.com/SlimingCorset.eg',
                icon: 'ri-magic-line'
            },
            {
                img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi5GxvQnGkN0XSApRIZ2UIMgrj6PRFbfbclQmM9VI8TJWJi7vY1zf0XESb-9lgxZRWKk0SST4YvHTQet8b8Q-N_kFPAQ8nODOx3FHuOdaOhr1W8afN0r775PN_GhN6-Rlx2gJqPVN2ZodzPzn3SgwQla0rci10g4heoBEs99NUtytjqc-4YYRbfZSby0_Q/s1600/241621226_6010565925684767_575147.jpg',
                title: 'مشد الشورت الساحر',
                desc: 'بكبش أمامي وفتحة تهوية لراحة تدوم طوال اليوم.',
                link: 'https://www.facebook.com/SlimingCorset.eg',
                icon: 'ri-windy-line'
            },
            {
                img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjdT2WwdFRFCGHKDdL9gzhUmrHUoJYcmvKJfv8lAqJHOsSjVv1TP1gzQmUCkS5DWULZYTOzbjs88JM7pWm5V0w6NXpH34PMD0w4YqqKMdaGRRiCTsiVYDO4pzhPwf6t76oVn0JrSLFbyuSobrh3wAzJx5IsOAW8fKFvyMWfmW3rrLVW080jLtVBR6M9ZHcC/s1600/406579250_328392290133120_948543427712471834_n.jpg',
                title: 'أناقة لا مثيل لها',
                desc: 'احصل على المظهر المثالي الذي تستحقه مع مجموعتنا.',
                link: 'https://www.facebook.com/SlimingCorset.eg',
                icon: 'ri-vip-diamond-line'
            },
            {
                img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhZIKjhC4fbDQUxCz_QE6pShqySByldgX8qTOzk4WDvWdLUNCFb1IYXVILcs2u9HULw5p8b0JscG6BXFXISRTJadjhMYHD0i_iF-nb9KY8xYf7o-nLfJ9YiWafIzQ6agsML683SnLLFZd77UOIBqHDJCyUVnW98a9-igD0spKWH8Q-7h3RXRvYY3dPkJig/s1600/524386621_1258100932527799_620507836735161442_n.jpg',
                title: 'الجودة والتميز',
                desc: 'نحن نضمن لك أفضل الخامات وأدق التفاصيل.',
                link: 'https://www.facebook.com/SlimingCorset.eg',
                icon: 'ri-shield-star-line'
            },
            {
                img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj1dPPCW4Gwo5G_riXug3PBjxz6HmPVbbNzDRthXbftgLoLOfnAatxLsCMwVJLEx73QeMM7Ee9NrMNgMxOMcTarTBlnc-hz97PzHzLKia05kNMcgMqJ4P9m9D_rj9cnGsirEIu7NIbTOXdQ-Ub9zdygztt2uotwCcyaZwT7d58fOUWjbIRtDukxnZuTXw/s1600/293847845_373555021570843_111223332151484409_n.jpg',
                title: 'تغيير شامل',
                desc: 'مشد البنطلون الأسود الأنيق - تصميم عصري.',
                link: 'https://www.facebook.com/SlimingCorset.eg',
                icon: 'ri-star-smile-line'
            },
            {
                img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjj3djLTBr1FnemuOsRBKWvneznf6rphBXnTmQPmLrDpvYPr5d_BudSHF6TioKmzxCjH3vr0NmP054pBJ3yAAX4-Priif3sNJV-hU0uWFVTBlw4V3Q_hE-L8ySqofN_DhFyFxwKkmRR_fwoo7OjeBq4hUWzXOv2tjTYH9VQvRI-c2f7fHLCNgGTGDbsRNs/s1600/530814646_1443252683674096_4213277333422278049_n.jpg',
                title: 'ثقة بلا حدود',
                desc: 'مشد الأكمام الطويلة - تصميم مبتكر للأناقة.',
                link: 'https://www.facebook.com/SlimingCorset.eg',
                icon: 'ri-heart-pulse-line'
            },
            {
                img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj1Lg9IcbS_eias63DToACoof3gd42ye8Du7rTJomrAaqbRBQr4DLyp9GWb7ZZ6IUrZC6H-4OSYkw07mVonbeBsP4Thw6N8L6gYJLveovRt5o3IUUkuDzdUzfDHGDMt-mb6XoDO4onyXg1HUGfeXixQBoFRR2p4HgFz6iYnzvKSCE-Urhwb-e1bS-cs/s1600/%D9%85%D8%B4%D8%AF%20%D8%A7%D9%84%D8%B4%D9%88%D8%B1%D8%AA%20%D8%A8%D9%83%D8%A8%D8%B4%D8%A9%20%D9%88%D9%81%D8%AA%D8%AD%D8%A9%20%D8%AA%D9%87%D9%88%D9%8A%D8%A9.jpg',
                title: 'عروض خاصة',
                desc: 'تشكيلة متنوعة من المشدات الاحترافية.',
                link: 'https://www.facebook.com/SlimingCorset.eg',
                icon: 'ri-gift-line'
            }
        ];

        let currAdIdx = 0;

        function initAdsSlideshow() {
            const slider = document.getElementById('cinematic-slider');
            if (!slider) return;
            slider.innerHTML = '';

            adData.forEach((ad, i) => {
                const slide = document.createElement('div');
                slide.className = 'ad-slide';
                slide.setAttribute('data-index', i);

                slide.onclick = (e) => handleSlideClick(i, ad.link, e);

                slide.innerHTML = `
                    <div class="scale-wrapper">
                        <img src="${ad.img}" alt="${ad.title}">
                        
                        <!-- 3D Overlay -->
                        <div class="ad-overlay-info">
                            <i class="${ad.icon} sl-icon"></i>
                            <h4 style="font-size: 1.2rem; margin-bottom: 5px;">${ad.title}</h4>
                            <p style="font-size: 0.9rem; opacity: 0.9;">${ad.desc}</p>
                        </div>

                        <!-- WhatsApp Action -->
                        <a href="https://wa.me/201094044300" target="_blank" class="whatsapp-act" title="تواصل عبر واتساب">
                            <i class="ri-whatsapp-line"></i>
                        </a>
                    </div>
                `;
                slider.appendChild(slide);
            });

            // Nav Buttons
            const btnPrev = document.getElementById('ads-prev');
            const btnNext = document.getElementById('ads-next');
            if (btnPrev) {
                btnPrev.onclick = () => {
                    currAdIdx--;
                    updateAdsCarousel();
                };
            }
            if (btnNext) {
                btnNext.onclick = () => {
                    currAdIdx++;
                    updateAdsCarousel();
                };
            }

            // Auto-Play Feature
            let adAutoInterval = setInterval(() => {
                currAdIdx++;
                updateAdsCarousel();
            }, 5000); // Swap every 5 seconds

            // Pause on hover
            const sliderWrapper = document.querySelector('.cinematic-slider-wrapper-art');
            if (sliderWrapper) {
                sliderWrapper.onmouseenter = () => clearInterval(adAutoInterval);
                sliderWrapper.onmouseleave = () => {
                    adAutoInterval = setInterval(() => {
                        currAdIdx++;
                        updateAdsCarousel();
                    }, 5000);
                };
            }

            updateAdsCarousel();
        }

        function handleSlideClick(index, link, e) {
            const total = adData.length;
            let dist = Math.abs(index - currAdIdx);
            if (dist > total / 2) dist = total - dist;

            if (dist === 0) {
                if (!e.target.closest('.whatsapp-act')) {
                    window.open(link, '_blank');
                }
            } else {
                currAdIdx = index;
                updateAdsCarousel();
            }
        }

        function updateAdsCarousel() {
            const slides = document.querySelectorAll('.ad-slide');
            const total = slides.length;
            if (total === 0) return;

            const radius = 300;
            const angleStep = (2 * Math.PI) / total;

            while (currAdIdx < 0) currAdIdx += total;
            currAdIdx = currAdIdx % total;

            slides.forEach((slide, i) => {
                let diff = i - currAdIdx;
                if (diff > total / 2) diff -= total;
                if (diff < -total / 2) diff += total;

                const theta = diff * angleStep;

                const x = Math.sin(theta) * (radius * 1.5);
                const z = (Math.cos(theta) * radius) - radius;
                const rotateY = theta * (180 / Math.PI);

                let scale = 0.8;
                let opacity = 0.5;
                let zIndex = 10;
                let filter = 'brightness(0.5) blur(3px) grayscale(0.8)';
                let pointerEvents = 'auto';

                if (Math.abs(diff) < 0.1) {
                    zIndex = 100;
                    scale = 1.1;
                    filter = 'brightness(1) blur(0px) grayscale(0)';
                    opacity = 1;
                    slide.classList.add('active');
                    pointerEvents = 'auto';
                } else {
                    slide.classList.remove('active');
                }

                if (Math.abs(diff) > 0.1 && Math.abs(diff) < 1.5) {
                    zIndex = 50;
                    opacity = 0.85;
                    scale = 0.9;
                    filter = 'brightness(0.7) blur(1px) grayscale(0.2)';
                }

                if (Math.abs(theta) > Math.PI / 1.8) {
                    opacity = 0;
                    pointerEvents = 'none';
                }

                slide.style.transform = `translateX(${x}px) translateZ(${z}px) rotateY(${rotateY}deg) scale(${scale})`;
                slide.style.zIndex = zIndex;
                slide.style.opacity = opacity;
                slide.style.filter = filter;
                slide.style.pointerEvents = pointerEvents;
            });
        }

        function initTagSphere() {
            const wrapper = document.getElementById('tagSphereWrapper');
            const sphere = document.getElementById('tagSphere');
            const tags = document.querySelectorAll('.tag-item');
            if (!wrapper || !sphere || tags.length === 0) return;

            const total = tags.length;
            const radius = 120;
            let angleX = 0;
            let angleY = 0;
            let speedX = 0.002;
            let speedY = 0.002;
            let isHovered = false;

            // Distribution on sphere (Fibonacci Lattice for perfect distribution)
            tags.forEach((tag, i) => {
                const phi = Math.acos(-1 + (2 * (i + 0.5)) / total);
                const theta = Math.sqrt(total * Math.PI) * phi;

                const x = radius * Math.cos(theta) * Math.sin(phi);
                const y = radius * Math.sin(theta) * Math.sin(phi);
                const z = radius * Math.cos(phi);

                tag.dataset.x = x;
                tag.dataset.y = y;
                tag.dataset.z = z;
            });

            // Interaction
            wrapper.addEventListener('mousemove', (e) => {
                const rect = wrapper.getBoundingClientRect();
                const mouseX = e.clientX - rect.left - rect.width / 2;
                const mouseY = e.clientY - rect.top - rect.height / 2;

                // Adjust rotation speed based on mouse position
                speedY = mouseX * 0.0001;
                speedX = -mouseY * 0.0001;
            });

            wrapper.addEventListener('mouseenter', () => isHovered = true);
            wrapper.addEventListener('mouseleave', () => {
                isHovered = false;
                // Return to auto-rotation speed
                speedX = 0.002;
                speedY = 0.002;
            });

            let sphereFrame = 0;
            let sphereVisible = false;
            const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            function update() {
                sphereFrame = 0;
                if (!sphereVisible || document.hidden || reducedMotion) return;
                if (!isHovered) {
                    angleX += speedX;
                    angleY += speedY;
                } else {
                    angleX += speedX * 0.5; // Slower during hover
                    angleY += speedY * 0.5;
                }

                const cosX = Math.cos(angleX);
                const sinX = Math.sin(angleX);
                const cosY = Math.cos(angleY);
                const sinY = Math.sin(angleY);

                tags.forEach(tag => {
                    if (tag.matches(':hover')) return; // Don't move hovered tag for clarity

                    let x = parseFloat(tag.dataset.x);
                    let y = parseFloat(tag.dataset.y);
                    let z = parseFloat(tag.dataset.z);

                    // Rotate X
                    let y1 = y * cosX - z * sinX;
                    let z1 = y * sinX + z * cosX;

                    // Rotate Y
                    let x2 = x * cosY + z1 * sinY;
                    let z2 = -x * sinY + z1 * cosY;

                    // Perspective calculation
                    const depth = radius * 2;
                    const scale = (depth + z2) / (depth * 1.2);
                    const opacity = (depth + z2) / (depth * 1.5);
                    const blur = Math.max(0, (radius - z2) / 40);

                    tag.style.transform = `translate3d(${x2}px, ${y1}px, ${z2}px) scale(${scale})`;
                    tag.style.opacity = Math.max(0.2, opacity);
                    tag.style.zIndex = Math.round(z2 + radius);
                    tag.style.filter = `blur(${blur}px)`;
                });

                sphereFrame = requestAnimationFrame(update);
            }
            const startSphere = () => {
                if (!sphereFrame && sphereVisible && !document.hidden && !reducedMotion) sphereFrame = requestAnimationFrame(update);
            };
            const stopSphere = () => {
                if (sphereFrame) cancelAnimationFrame(sphereFrame);
                sphereFrame = 0;
            };
            if ('IntersectionObserver' in window) {
                const sphereObserver = new IntersectionObserver((entries) => {
                    sphereVisible = entries.some(entry => entry.isIntersecting);
                    if (sphereVisible) startSphere(); else stopSphere();
                }, { threshold: 0.05 });
                sphereObserver.observe(wrapper);
            } else { sphereVisible = true; startSphere(); }
            document.addEventListener('visibilitychange', () => document.hidden ? stopSphere() : startSphere());
        }

        // Initialize
        document.addEventListener('DOMContentLoaded', () => {
            initAdsSlideshow();
            initTagSphere();
            // Keep the orbit menu closed on first load; the user opens it deliberately.
            document.querySelectorAll('.sat-wrapper').forEach(w => {
                w.classList.add('is-orbiting');
            });

            // --- Snap Preview Implementation ---
            initSnapPreview();
        });

        function initSnapPreview() {
            if (document.querySelector('.snap-preview')) return;

            const preview = document.createElement('aside');
            preview.className = 'snap-preview';
            preview.setAttribute('aria-hidden', 'true');
            preview.innerHTML = `
                <div class="snap-preview-browser">
                    <div class="snap-preview-topbar">
                        <span class="snap-preview-window-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                        <span class="snap-preview-address"><i class="fa-solid fa-lock"></i><span>معاينة الرابط</span></span>
                    </div>
                    <div class="snap-preview-img-container">
                        <div class="snap-preview-fallback"><i class="fa-solid fa-globe"></i><b>معاينة مباشرة للصفحة</b><span>يتم فتح الرابط داخل نافذة العرض المصغرة</span></div>
                        <iframe class="snap-preview-frame" title="معاينة مباشرة لصفحة الرابط" src="about:blank" loading="eager" referrerpolicy="no-referrer" tabindex="-1" aria-hidden="true"></iframe>
                        <span class="snap-preview-sheen" aria-hidden="true"></span>
                    </div>
                </div>
                <div class="snap-preview-info">
                    <span class="snap-preview-title">معاينة الموضوع</span>
                    <p class="snap-preview-excerpt" aria-live="polite">مقتطف من محتوى الموضوع يظهر هنا</p>
                </div>`;
            document.body.appendChild(preview);

            const previewFrame = preview.querySelector('.snap-preview-frame');
            const titleNode = preview.querySelector('.snap-preview-title');
            const addressNode = preview.querySelector('.snap-preview-address span');
            const excerptNode = preview.querySelector('.snap-preview-excerpt');
            const fallback = preview.querySelector('.snap-preview-fallback');
            let activeLink = null;
            let positionFrame = 0;
            let pointerX = 0;
            let pointerY = 0;
            let requestKey = '';
            let excerptRequestKey = '';
            let excerptRequestToken = 0;
            let excerptController = null;
            const excerptCache = new Map();

            function getPreviewLink(target) {
                const direct = target?.closest?.('.blogs-section .article-title a');
                if (direct) return direct;
                // The card description can visually sit close to the title; delegate its hover to the same title link.
                const content = target?.closest?.('.blogs-section .article-content');
                return content?.querySelector('.article-title a') || null;
            }

            function resolveBlogUrl(link) {
                // Prefer the actual topic URL stored on the anchor; fall back to legacy onclick URLs.
                let raw = link.getAttribute('data-topic-url') || link.getAttribute('data-url') || link.getAttribute('href') || '';
                const inline = link.getAttribute('onclick') || '';
                const inlineMatch = inline.match(/showTopicFrame\s*\(\s*['"]([^'"]+)['"]\s*\)/i);
                if ((!raw || /^javascript:/i.test(raw) || raw === '#') && inlineMatch) raw = inlineMatch[1];
                try {
                    const fallbackBase = document.querySelector('link[rel="canonical"]')?.href || 'https://nawasa-elbahr.yoo7.com/';
                    const url = new URL(raw, /^https?:/i.test(window.location.href) ? window.location.href : fallbackBase);
                    if (!/^https?:$/.test(url.protocol)) return '';
                    url.hash = '';
                    return url.href;
                } catch (_) { return ''; }
            }

            function cleanExcerptText(value, limit = 260) {
                const text = String(value || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;|&#160;/gi, ' ')
                    .replace(/&amp;/gi, '&').replace(/&quot;/gi, '"').replace(/&#39;|&apos;/gi, "'")
                    .replace(/\s+/g, ' ').trim();
                if (!text) return '';
                if (text.length <= limit) return text;
                const cut = text.slice(0, limit);
                const lastSpace = cut.lastIndexOf(' ');
                return (lastSpace > limit * 0.72 ? cut.slice(0, lastSpace) : cut).trim() + '…';
            }

            function extractTopicExcerpt(rawHtml) {
                const doc = new DOMParser().parseFromString(rawHtml, 'text/html');
                const selectors = [
                    '#main-content .postbody', '#pun-main .postbody', '#main .postbody',
                    '#main-content .post-content', '#pun-main .post-content', '.entry-content',
                    '.blog-content', '.message-body', '.message-content', '.post-entry',
                    'article.post', '.postbody', '.post-content', '.post'
                ];
                for (const selector of selectors) {
                    const nodes = Array.from(doc.querySelectorAll(selector));
                    for (const node of nodes) {
                        const clone = node.cloneNode(true);
                        clone.querySelectorAll('script,style,nav,header,footer,aside,form,button,.postprofile,.profile-details,.signature,.post-options,.post-report,.share,.pagination,.breadcrumb,.breadcrumbs,.postfoot,.post-footer').forEach(el => el.remove());
                        const text = cleanExcerptText(clone.textContent || '', 260);
                        if (text.length >= 45) return text;
                    }
                }
                const meta = doc.querySelector('meta[property="og:description"],meta[name="description"]')?.content || '';
                return cleanExcerptText(meta, 260);
            }

            function getCardExcerpt(link) {
                const card = link.closest('.article-card, .post-card, .blog-card');
                const text = card?.querySelector('.article-desc, .post-excerpt, .post-content p, .article-content p')?.textContent || '';
                return cleanExcerptText(text, 260) || 'افتح الموضوع لقراءة محتواه الكامل.';
            }

            async function loadTopicExcerpt(url, fallbackText) {
                if (excerptCache.has(url)) {
                    excerptNode.textContent = excerptCache.get(url);
                    return;
                }
                excerptNode.textContent = fallbackText || 'جارٍ تحميل مقتطف الموضوع…';
                if (excerptRequestKey === url) return;
                excerptRequestKey = url;
                const token = ++excerptRequestToken;
                if (excerptController) excerptController.abort();
                excerptController = new AbortController();
                try {
                    // Hover previews never call screenshot/proxy services: read only the page
                    // directly when the browser permits it, otherwise keep the card excerpt.
                    const response = await fetch(url, {
                        mode: 'cors', credentials: 'omit', cache: 'force-cache',
                        signal: excerptController.signal
                    });
                    if (!response.ok) throw new Error('HTTP ' + response.status);
                    const html = await response.text();
                    if (token !== excerptRequestToken) return;
                    const excerpt = extractTopicExcerpt(html) || fallbackText || 'افتح الموضوع لقراءة محتواه الكامل.';
                    excerptCache.set(url, excerpt);
                    if (activeLink && resolveBlogUrl(activeLink) === url) excerptNode.textContent = excerpt;
                } catch (error) {
                    if (error?.name === 'AbortError' || token !== excerptRequestToken) return;
                    const excerpt = fallbackText || 'افتح الموضوع لقراءة محتواه الكامل.';
                    excerptCache.set(url, excerpt);
                    if (activeLink && resolveBlogUrl(activeLink) === url) excerptNode.textContent = excerpt;
                } finally {
                    if (excerptRequestKey === url && token === excerptRequestToken) excerptController = null;
                }
            }

            function schedulePosition() {
                if (positionFrame) return;
                positionFrame = requestAnimationFrame(() => {
                    positionFrame = 0;
                    const gap = 18;
                    const width = preview.offsetWidth || 370;
                    const height = preview.offsetHeight || 315;
                    let x = pointerX + gap;
                    let y = pointerY + gap;
                    if (x + width > window.innerWidth - 8) x = pointerX - width - gap;
                    if (y + height > window.innerHeight - 8) y = pointerY - height - gap;
                    x = Math.max(8, Math.min(x, window.innerWidth - width - 8));
                    y = Math.max(8, Math.min(y, window.innerHeight - height - 8));
                    preview.style.left = x + 'px';
                    preview.style.top = y + 'px';
                });
            }

            function showPreview(link, event) {
                const url = resolveBlogUrl(link);
                if (!url) return;
                activeLink = link;
                pointerX = event.clientX;
                pointerY = event.clientY;
                const label = (link.textContent || '').replace(/\s+/g, ' ').trim() || 'معاينة الموضوع';
                titleNode.textContent = label;
                // Show the complete, resolved topic URL in the browser address field.
                addressNode.textContent = url;
                loadTopicExcerpt(url, getCardExcerpt(link));
                preview.classList.add('active', 'is-loading');
                preview.classList.remove('is-error', 'is-frame-ready');
                preview.setAttribute('aria-hidden', 'false');
                fallback.innerHTML = '<i class="fa-solid fa-globe"></i><b>جارٍ فتح معاينة الصفحة</b><span>عرض مباشر للرابط مع حركة رأسية سينمائية</span>';

                if (requestKey !== url || previewFrame.dataset.failedUrl === url) {
                    requestKey = url;
                    previewFrame.dataset.failedUrl = '';
                    const requestUrl = url;
                    previewFrame.onload = () => {
                        if (requestKey !== requestUrl) return;
                        preview.classList.remove('is-loading', 'is-error');
                        preview.classList.add('is-frame-ready');
                        previewFrame.dataset.loadedUrl = requestUrl;
                    };
                    previewFrame.onerror = () => {
                        if (requestKey !== requestUrl) return;
                        previewFrame.dataset.failedUrl = requestUrl;
                        preview.classList.remove('is-loading');
                        preview.classList.add('is-error');
                        fallback.innerHTML = '<i class="fa-solid fa-link"></i><b>تعذرت معاينة الصفحة داخل إطار</b><span>قد يمنع الموقع تضمينه؛ يظل العنوان والمقتطف متاحين</span>';
                    };
                    // A normal browser iframe displays the page itself; no screenshot API or remote capture service is used.
                    previewFrame.src = url;
                } else if (previewFrame.dataset.loadedUrl === url) {
                    preview.classList.remove('is-loading', 'is-error');
                    preview.classList.add('is-frame-ready');
                }
                schedulePosition();
            }

            function hidePreview() {
                activeLink = null;
                excerptRequestToken++;
                excerptRequestKey = '';
                if (excerptController) excerptController.abort();
                excerptController = null;
                preview.classList.remove('active', 'is-loading');
                preview.setAttribute('aria-hidden', 'true');
            }

            // Delegated pointer listeners also cover the cards created later by renderEditorialSection().
            document.addEventListener('pointerover', (event) => {
                if (event.pointerType && event.pointerType !== 'mouse') return;
                const link = getPreviewLink(event.target);
                if (!link || getPreviewLink(event.relatedTarget) === link) return;
                showPreview(link, event);
            }, true);
            // Mouse-event fallback covers browsers or embedded forum skins with partial PointerEvent support.
            document.addEventListener('mouseover', (event) => {
                const link = getPreviewLink(event.target);
                if (!link || getPreviewLink(event.relatedTarget) === link || link === activeLink) return;
                showPreview(link, event);
            }, true);

            document.addEventListener('pointermove', (event) => {
                if (!activeLink || (event.pointerType && event.pointerType !== 'mouse')) return;
                pointerX = event.clientX;
                pointerY = event.clientY;
                schedulePosition();
            }, { passive: true, capture: true });
            document.addEventListener('mousemove', (event) => {
                if (!activeLink) return;
                pointerX = event.clientX;
                pointerY = event.clientY;
                schedulePosition();
            }, { passive: true, capture: true });

            document.addEventListener('pointerout', (event) => {
                if (!activeLink) return;
                const fromLink = getPreviewLink(event.target);
                if (fromLink !== activeLink) return;
                if (getPreviewLink(event.relatedTarget) === activeLink) return;
                hidePreview();
            }, true);
            document.addEventListener('mouseout', (event) => {
                if (!activeLink) return;
                const fromLink = getPreviewLink(event.target);
                if (fromLink !== activeLink) return;
                if (getPreviewLink(event.relatedTarget) === activeLink) return;
                hidePreview();
            }, true);

            document.addEventListener('click', (event) => {
                const link = event.target.closest?.('.blogs-section .article-title a');
                if (!link) return;
                const url = resolveBlogUrl(link);
                if (!url || typeof window.showTopicFrame !== 'function') return;
                event.preventDefault();
                window.showTopicFrame(url);
            }, true);

            window.addEventListener('scroll', hidePreview, { passive: true });
            window.addEventListener('resize', hidePreview, { passive: true });
        }

        function updatePreviewPosition(e, el) {
            if (!e || !el) return;
            const gap = 18;
            let x = e.clientX + gap;
            let y = e.clientY + gap;
            const width = el.offsetWidth || 370;
            const height = el.offsetHeight || 315;
            if (x + width > window.innerWidth - 8) x = e.clientX - width - gap;
            if (y + height > window.innerHeight - 8) y = e.clientY - height - gap;
            el.style.left = Math.max(8, x) + 'px';
            el.style.top = Math.max(8, y) + 'px';
        }

})();

/* ===== Original script 6: scroll controls ===== */
;(() => {

        window.scrollBottom = function scrollBottom() {
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        };
    
})();

/* ===== Original script 7: forum categories/search/feed/modal ===== */
;(() => {

    (function () {
        'use strict';
        const FORUM_ORIGIN = 'https://nawasa-elbahr.yoo7.com';
        const ROOT_FEED_PAGE = FORUM_ORIGIN + '/forum';
        const categoryGrid = document.querySelector('.grid-categories-expanded');
        const categoryButtons = document.getElementById('nwFeedCategoryList');
        const postsTrack = document.getElementById('postsTrack');
        const feedCurrent = document.getElementById('nwFeedCurrent');
        const modal = document.getElementById('nwForumModal');
        const modalTitle = document.getElementById('nwForumModalTitle');
        const modalSub = document.getElementById('nwForumModalSub');
        const modalStatus = document.getElementById('nwForumModalStatus');
        const topicList = document.getElementById('nwForumTopicList');
        const frameWrap = document.getElementById('nwForumFrameWrap');
        const forumFrame = document.getElementById('nwForumFrame');
        const externalBtn = document.getElementById('nwForumExternal');
        const backBtn = document.getElementById('nwForumBack');
        const modalContextIcon = document.getElementById('nwForumContextIcon');
        const shareBar = document.getElementById('nwForumShareBar');
        const shareCopyButton = document.getElementById('nwBlogCopyLink');
        const shareCopyStatus = document.getElementById('nwBlogCopyStatus');
        let activeBlogShareUrl = '';
        let activeBlogShareTitle = '';
        if (!postsTrack || !modal || !categoryButtons) return;

        let activeForumId = 'all';
        let activeForumName = 'كل منتديات نوسا البحر';
        let activeFeedFormat = 'atom';
        let modalBackState = null;
        let modalRequestToken = 0;
        let modalFrameDepth = 0;
        let modalFrameBackPending = false;
        let modalFrameToken = 0;
        let modalPageHistory = [];
        let modalCurrentPage = null;

        function updateModalNavigationControls() {
            const canGoBack = modalPageHistory.length > 0 || modalFrameDepth > 1 || Boolean(modalBackState && modalBackState.id);
            backBtn.hidden = !canGoBack;
            if (modalContextIcon) modalContextIcon.hidden = canGoBack;
        }
        forumFrame.addEventListener('load', () => {
            if (!modal.classList.contains('is-open') || frameWrap.hidden || modalFrameToken !== modalRequestToken) return;
            const currentSrc = forumFrame.getAttribute('src') || '';
            // Count the first cleaned srcdoc as depth 1, then every later iframe document
            // (including external links) as a navigable step inside this reader.
            if (!forumFrame.srcdoc && (!currentSrc || /about:blank(?:$|#)/i.test(currentSrc))) return;
            if (modalFrameBackPending) {
                modalFrameBackPending = false;
                modalFrameDepth = Math.max(1, modalFrameDepth - 1);
            } else {
                modalFrameDepth = Math.max(1, modalFrameDepth + 1);
            }
            updateModalNavigationControls();
        });

        const iconForName = (name) => {
            const t = (name || '').toLowerCase();
            if (/اسلام|الصلاة|دين/.test(t)) return 'fa-mosque';
            if (/مكتبة|كتاب|قراءة/.test(t)) return 'fa-book-open';
            if (/علم|طب|طبي/.test(t)) return 'fa-flask';
            if (/سينما|فيلم|أفلام/.test(t)) return 'fa-film';
            if (/كمبيوتر|برمج|تقنية|جوال/.test(t)) return 'fa-laptop-code';
            if (/موسيقى|أغان/.test(t)) return 'fa-music';
            if (/طبخ|طهي/.test(t)) return 'fa-utensils';
            if (/عام|قهوة|فضفض/.test(t)) return 'fa-comments';
            if (/تعليم/.test(t)) return 'fa-graduation-cap';
            if (/إبداع|ثقافة|أدب/.test(t)) return 'fa-palette';
            return 'fa-comments';
        };

        function getForumCategories() {
            if (!categoryGrid) return [];
            const seen = new Set();
            return Array.from(categoryGrid.querySelectorAll('a.cat-card-creative')).map((a) => {
                const href = a.getAttribute('href') || '';
                const match = href.match(/\/f(\d+)(?:-|\/|\?|$)/i) || (a.dataset.forumId ? [null, a.dataset.forumId] : null);
                if (!match) return null;
                const id = String(match[1]);
                if (seen.has(id)) return null;
                seen.add(id);
                const name = (a.querySelector('h3')?.textContent || 'قسم المنتدى').trim();
                return { id, name, href: new URL(href, FORUM_ORIGIN).href, icon: a.querySelector('.cat-icon i')?.className || ('fa-solid ' + iconForName(name)) };
            }).filter(Boolean);
        }
        const forumCategories = getForumCategories();

        // The category cards and the feed filters share the same source list.
        forumCategories.forEach((cat, categoryIndex) => {
            const b = document.createElement('button');
            b.dataset.nwPlanetOrder = String(categoryIndex + 1);
            b.type = 'button';
            b.className = 'nw-feed-category-btn';
            b.dataset.forumId = cat.id;
            b.setAttribute('aria-pressed', 'false');
            const icon = document.createElement('i');
            icon.className = cat.icon;
            const label = document.createElement('span');
            label.textContent = cat.name;
            b.append(icon, label);
            categoryButtons.appendChild(b);
        });

        function safeForumUrl(raw) {
            try {
                const u = new URL(raw, FORUM_ORIGIN);
                if (!/^https?:$/.test(u.protocol) || u.hostname !== 'nawasa-elbahr.yoo7.com') return null;
                // Forumotion may emit legacy absolute HTTP links in search results.
                // Normalize trusted forum links to HTTPS before rendering or opening them.
                u.protocol = 'https:';
                return u.href;
            } catch (_) { return null; }
        }
        function makeFeedCandidates(id, format) {
            const f = id === 'all' ? '' : String(id);
            if (format === 'rss') {
                return f
                    ? [FORUM_ORIGIN + '/feed/?f=' + encodeURIComponent(f), FORUM_ORIGIN + '/rss?f=' + encodeURIComponent(f)]
                    : [FORUM_ORIGIN + '/rss', FORUM_ORIGIN + '/feed/'];
            }
            return f
                ? [FORUM_ORIGIN + '/feed/?f=' + encodeURIComponent(f) + '&type=atom', FORUM_ORIGIN + '/feed/?type=atom&f=' + encodeURIComponent(f)]
                : [FORUM_ORIGIN + '/feed/?type=atom', FORUM_ORIGIN + '/feed/'];
        }
        function setTrackMessage(message, error) {
            window.NWLatestPostsCarousel?.clear();
            postsTrack.innerHTML = '';
            const box = document.createElement('div');
            box.className = error ? 'nw-feed-error' : 'nw-feed-loading';
            const icon = document.createElement('i');
            icon.className = error ? 'fa-solid fa-triangle-exclamation' : 'fa-solid fa-circle-notch fa-spin';
            const span = document.createElement('span');
            span.textContent = message;
            box.append(icon, span);
            if (error) {
                const retry = document.createElement('button');
                retry.type = 'button';
                retry.textContent = 'إعادة المحاولة';
                retry.addEventListener('click', loadLatestFeed);
                box.appendChild(retry);
            }
            postsTrack.appendChild(box);
        }
        function normalizeDate(value) {
            if (!value) return '';
            const d = new Date(value);
            if (Number.isNaN(d.getTime())) return String(value).slice(0, 32);
            try { return new Intl.DateTimeFormat('ar-EG', { dateStyle: 'medium', timeStyle: 'short' }).format(d); }
            catch (_) { return d.toLocaleString(); }
        }
        function htmlToText(value) {
            if (!value) return '';
            const d = new DOMParser().parseFromString(String(value), 'text/html');
            return (d.body.textContent || '').replace(/\s+/g, ' ').trim();
        }
        function getTagText(node, names) {
            for (const n of names) {
                const e = node.getElementsByTagName(n)[0] || node.getElementsByTagNameNS('*', n)[0];
                if (e) return (e.textContent || '').trim();
            }
            return '';
        }
        function parseFeedXml(xmlText) {
            const xml = new DOMParser().parseFromString(xmlText, 'text/xml');
            if (xml.querySelector('parsererror')) throw new Error('صيغة الخلاصة غير مفهومة');
            let nodes = Array.from(xml.getElementsByTagName('item'));
            if (!nodes.length) nodes = Array.from(xml.getElementsByTagNameNS('*', 'entry'));
            return nodes.map((node) => {
                const title = getTagText(node, ['title']) || 'موضوع بدون عنوان';
                let link = getTagText(node, ['link']);
                if (!link) {
                    const links = Array.from(node.getElementsByTagNameNS('*', 'link'));
                    const preferred = links.find((x) => !x.getAttribute('rel') || x.getAttribute('rel') === 'alternate') || links[0];
                    link = preferred?.getAttribute('href') || '';
                }
                const content = getTagText(node, ['encoded', 'content', 'summary', 'description']);
                const author = getTagText(node, ['creator', 'author', 'name']);
                const date = getTagText(node, ['pubDate', 'updated', 'published', 'date']);
                const categories = Array.from(node.getElementsByTagNameNS('*', 'category'))
                    .map((entry) => (entry.getAttribute('term') || entry.getAttribute('label') || entry.textContent || '').trim())
                    .filter(Boolean);
                return { title, link: safeForumUrl(link), excerpt: htmlToText(content), author, date, categories };
            }).filter((x) => x.link);
        }
        function parseRss2Json(data) {
            if (!data || !Array.isArray(data.items)) return [];
            return data.items.map((x) => ({
                title: x.title || 'موضوع بدون عنوان', link: safeForumUrl(x.link || x.guid),
                excerpt: htmlToText(x.content || x.description || x.contentSnippet || ''),
                author: x.author || '', date: x.pubDate || x.isoDate || '',
                categories: Array.isArray(x.categories) ? x.categories.map(v => String(v || '').trim()).filter(Boolean) : []
            })).filter((x) => x.link);
        }
        async function fetchWithProxy(url) {
            const attempts = [
                url,
                'https://api.allorigins.win/raw?url=' + encodeURIComponent(url),
                'https://corsproxy.io/?url=' + encodeURIComponent(url)
            ];
            let lastError;
            for (const candidate of attempts) {
                try {
                    const controller = new AbortController();
                    const timeoutId = setTimeout(() => controller.abort(), 9500);
                    let response;
                    try {
                        response = await fetch(candidate, { method: 'GET', mode: 'cors', credentials: 'omit', cache: 'no-store', signal: controller.signal });
                    } finally { clearTimeout(timeoutId); }
                    if (!response.ok) throw new Error('HTTP ' + response.status);
                    const text = await response.text();
                    if (text && text.length > 30) return text;
                    throw new Error('الاستجابة فارغة');
                } catch (err) { lastError = err; }
            }
            // Last fallback: RSS2JSON can convert a Forumotion RSS/Atom source to JSON.
            try {
                const api = 'https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(url);
                const res = await fetch(api, { mode: 'cors', credentials: 'omit', cache: 'no-store' });
                if (res.ok) {
                    const json = await res.json();
                    const items = parseRss2Json(json);
                    if (items.length) return JSON.stringify({ __nwRssJson: items });
                }
            } catch (err) { lastError = err; }
            throw lastError || new Error('تعذر الوصول إلى الخلاصة');
        }
        async function getFeedItems(id, format) {
            const candidates = makeFeedCandidates(id, format);
            let lastError;
            for (const url of candidates) {
                try {
                    const payload = await fetchWithProxy(url);
                    if (payload.startsWith('{')) {
                        const json = JSON.parse(payload);
                        if (json.__nwRssJson) return json.__nwRssJson;
                    }
                    const items = parseFeedXml(payload);
                    if (items.length) return items;
                } catch (err) { lastError = err; }
            }
            throw lastError || new Error('لم يعثر على موضوعات في هذه الخلاصة');
        }
        function initLatestPostsCarousel() {
            if (!postsTrack || window.NWLatestPostsCarousel) return;
            const slider = postsTrack.closest('.slider-container-posts');
            let dotsHost = slider?.querySelector('.nw-feed-pagination');
            if (slider && !dotsHost) {
                dotsHost = document.createElement('div');
                dotsHost.className = 'nw-feed-pagination';
                dotsHost.setAttribute('role', 'group');
                dotsHost.setAttribute('aria-label', 'التنقل بين موضوعات أحدث الإضافات');
                postsTrack.insertAdjacentElement('afterend', dotsHost);
            }
            let cards = [];
            let dots = [];
            let activeIndex = 0;
            const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            function render() {
                cards.forEach((card, index) => {
                    let diff = index - activeIndex;
                    if (diff > cards.length / 2) diff -= cards.length;
                    if (diff < -cards.length / 2) diff += cards.length;
                    const abs = Math.abs(diff);
                    const width = slider?.clientWidth || window.innerWidth || 420;
                    const mobile = width < 560;
                    const tablet = width >= 560 && width < 900;
                    // Eleven cards are visible together on desktop, seven on tablets and three on phones.
                    const visibleRadius = mobile ? 1 : tablet ? 3 : 4;
                    const usableWidth = Math.max(280, width - (mobile ? 24 : tablet ? 96 : 116));
                    const step = mobile
                        ? Math.min(88, usableWidth * .245)
                        : tablet
                            ? Math.min(116, usableWidth / 7.7)
                            // Nine desktop cards keep a little gap inside the full track width.
                            : Math.min(128, usableWidth / 8.9);
                    const cardWidth = mobile
                        ? Math.min(180, Math.max(148, usableWidth * .49))
                        : tablet
                            ? Math.min(166, step * 1.34)
                            // Slightly wider cards than before, scaled to the exact available width.
                            : Math.min(148, step * 1.12);
                    const visible = abs <= visibleRadius;
                    const scale = mobile
                        ? (abs === 0 ? 1 : .82)
                        : tablet
                            ? (abs === 0 ? 1 : abs === 1 ? .91 : abs === 2 ? .82 : .73)
                            : (abs === 0 ? 1 : abs === 1 ? .95 : abs === 2 ? .89 : abs === 3 ? .83 : abs === 4 ? .77 : .71);
                    const z = mobile
                        ? (abs === 0 ? 78 : -8)
                        : tablet
                            ? (abs === 0 ? 84 : abs === 1 ? 28 : abs === 2 ? -22 : -72)
                            : (abs === 0 ? 92 : abs === 1 ? 66 : abs === 2 ? 40 : abs === 3 ? 15 : abs === 4 ? -12 : -38);
                    const rotate = diff * (mobile ? 13 : tablet ? 12 : 8);
                    card.style.setProperty('width', cardWidth.toFixed(1) + 'px', 'important');
                    card.style.setProperty('max-width', cardWidth.toFixed(1) + 'px', 'important');
                    card.style.left = '50%';
                    card.style.top = '50%';
                    card.style.transform = `translate(-50%,-50%) translateX(${-diff * step}px) translateZ(${z}px) rotateY(${rotate}deg) scale(${scale})`;
                    card.style.opacity = visible ? (abs === 0 ? '1' : abs === 1 ? '.94' : '.58') : '0';
                    card.style.visibility = visible ? 'visible' : 'hidden';
                    card.style.pointerEvents = visible ? 'auto' : 'none';
                    card.style.zIndex = String(30 - abs);
                    card.setAttribute('aria-hidden', String(!visible));
                    card.classList.toggle('is-center', abs === 0);
                    card.classList.toggle('is-side', abs > 0 && visible);
                    card.style.transitionDuration = reducedMotion() ? '0ms' : '560ms';
                });
                dots.forEach((dot, i) => {
                    const active = i === activeIndex;
                    dot.classList.toggle('is-active', active);
                    dot.setAttribute('aria-current', active ? 'true' : 'false');
                });
            }
            function refresh() {
                cards = Array.from(postsTrack.querySelectorAll('.nw-feed-post'));
                activeIndex = 0;
                if (!cards.length) { clear(); return; }
                postsTrack.classList.add('nw-feed-carousel-ready');
                if (dotsHost) {
                    dotsHost.replaceChildren();
                    dots = cards.map((card, index) => {
                        const dot = document.createElement('button');
                        dot.type = 'button';
                        dot.className = 'nw-feed-dot';
                        dot.setAttribute('aria-label', 'عرض الموضوع ' + (index + 1));
                        dot.addEventListener('click', () => { activeIndex = index; render(); });
                        dotsHost.appendChild(dot);
                        return dot;
                    });
                } else dots = [];
                render();
            }
            function clear() {
                cards = []; dots = []; activeIndex = 0;
                postsTrack.classList.remove('nw-feed-carousel-ready');
                postsTrack.querySelectorAll('.nw-feed-post').forEach(card => {
                    card.style.removeProperty('left'); card.style.removeProperty('top');
                    card.style.removeProperty('transform'); card.style.removeProperty('opacity');
                    card.style.removeProperty('visibility'); card.style.removeProperty('z-index');
                    card.style.removeProperty('pointer-events');
                    card.classList.remove('is-center','is-side');
                });
                if (dotsHost) dotsHost.replaceChildren();
            }
            function move(step) {
                if (!cards.length) refresh();
                if (!cards.length) return;
                activeIndex = (activeIndex + step + cards.length) % cards.length;
                render();
            }
            window.addEventListener('resize', () => { if (cards.length) render(); }, { passive: true });
            // Drag the carousel horizontally with a mouse or touch gesture without hijacking clicks.
            if (postsTrack.dataset.nwCarouselDragBound !== '1') {
                postsTrack.dataset.nwCarouselDragBound = '1';
                postsTrack.style.touchAction = 'pan-y';
                let drag = null;
                let suppressClickUntil = 0;
                postsTrack.addEventListener('pointerdown', event => {
                    if (event.pointerType === 'mouse' && event.button !== 0) return;
                    drag = { id:event.pointerId, x:event.clientX, y:event.clientY, lastX:event.clientX, axis:'', moved:false };
                }, {passive:true});
                window.addEventListener('pointermove', event => {
                    if (!drag || event.pointerId !== drag.id) return;
                    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
                    if (!drag.axis && Math.hypot(dx,dy) > 7) drag.axis = Math.abs(dx) > Math.abs(dy) * 1.15 ? 'x' : 'y';
                    if (drag.axis !== 'x') return;
                    drag.moved = true;
                    postsTrack.classList.add('is-dragging');
                    event.preventDefault();
                }, {passive:false});
                const finishDrag = event => {
                    if (!drag || (event && event.pointerId !== drag.id)) return;
                    if (drag.moved) {
                        const delta = (event?.clientX ?? drag.lastX) - drag.x;
                        suppressClickUntil = Date.now() + 330;
                        if (Math.abs(delta) > 28) move(delta < 0 ? 1 : -1);
                    }
                    drag = null;
                    postsTrack.classList.remove('is-dragging');
                };
                window.addEventListener('pointerup', finishDrag, {passive:true});
                window.addEventListener('pointercancel', finishDrag, {passive:true});
                postsTrack.addEventListener('click', event => {
                    if (Date.now() < suppressClickUntil) { event.preventDefault(); event.stopImmediatePropagation(); }
                }, true);
                window.addEventListener('blur', () => { drag = null; postsTrack.classList.remove('is-dragging'); });
            }
            window.NWLatestPostsCarousel = { refresh, clear, move, getActiveIndex: () => activeIndex, getCount: () => cards.length };
        }
        initLatestPostsCarousel();

        function createPostCard(item, categoryName) {
            const article = document.createElement('article');
            article.className = 'post-card text-only visible nw-feed-post';
            const iconBox = document.createElement('div');
            iconBox.className = 'post-icon-box';
            const icon = document.createElement('i');
            icon.className = 'fa-solid ' + iconForName(categoryName || activeForumName);
            iconBox.appendChild(icon);
            const content = document.createElement('div');
            content.className = 'post-content';
            const tag = document.createElement('div');
            tag.className = 'post-tag'; tag.textContent = categoryName || activeForumName;
            const heading = document.createElement('h3');
            const titleLink = document.createElement('a');
            titleLink.href = item.link;
            titleLink.dataset.forumTopicLink = '1';
            titleLink.dataset.topicUrl = item.link;
            titleLink.textContent = item.title;
            heading.appendChild(titleLink);
            const meta = document.createElement('div');
            meta.className = 'nw-feed-meta';
            if (item.author) {
                const author = document.createElement('span');
                const ai = document.createElement('i'); ai.className = 'fa-regular fa-user';
                author.append(ai, document.createTextNode(' ' + item.author)); meta.appendChild(author);
            }
            if (item.date) {
                const date = document.createElement('span');
                const di = document.createElement('i'); di.className = 'fa-regular fa-clock';
                date.append(di, document.createTextNode(' ' + normalizeDate(item.date))); meta.appendChild(date);
            }
            const excerpt = document.createElement('p');
            excerpt.textContent = item.excerpt ? item.excerpt.slice(0, 190) + (item.excerpt.length > 190 ? '…' : '') : 'اضغط لقراءة محتوى الموضوع من المنتدى.';
            const more = document.createElement('a');
            more.className = 'read-more'; more.href = item.link; more.dataset.forumTopicLink = '1'; more.dataset.topicUrl = item.link; more.textContent = 'اقرأ الموضوع';
            content.append(tag, heading, meta, excerpt, more);
            article.append(iconBox, content);
            return article;
        }
        async function loadLatestFeed() {
            const token = Date.now() + Math.random();
            loadLatestFeed.token = token;
            const name = activeForumName;
            setTrackMessage('جارٍ تحديث ' + name + ' من ' + (activeFeedFormat === 'rss' ? 'RSS' : 'Atom Feed') + '...', false);
            if (feedCurrent) feedCurrent.innerHTML = '<i class="fa-solid fa-satellite-dish"></i><span>' + escapeHtml(name) + '</span>';

            let items = [];
            let feedError = null;
            try {
                items = await getFeedItems(activeForumId, activeFeedFormat);
            } catch (err) {
                feedError = err;
            }
            if (loadLatestFeed.token !== token) return;

            // Forumotion feed endpoints are not equally available on all skins/hosts.
            // If RSS/Atom is empty or blocked, extract actual topic links from forum pages.
            if (!items.length) {
                const fallbackUrls = [];
                if (activeForumId === 'all') {
                    fallbackUrls.push(FORUM_ORIGIN + '/', ROOT_FEED_PAGE);
                } else {
                    const selected = forumCategories.find((cat) => cat.id === activeForumId);
                    fallbackUrls.push(selected?.href || (FORUM_ORIGIN + '/f' + encodeURIComponent(activeForumId)));
                }
                for (const url of fallbackUrls) {
                    try {
                        const pageItems = await fetchCategoryTopicsFromHtml(url);
                        if (pageItems.length) { items = pageItems; break; }
                    } catch (_) { /* Try the next known forum page. */ }
                    if (loadLatestFeed.token !== token) return;
                }

                // Last resort for the all-forums view: collect a small, bounded set of category pages.
                if (!items.length && activeForumId === 'all' && forumCategories.length) {
                    const sample = forumCategories.slice(0, 5);
                    const results = await Promise.allSettled(sample.map((cat) => fetchCategoryTopicsFromHtml(cat.href)));
                    if (loadLatestFeed.token !== token) return;
                    const merged = new Map();
                    results.forEach((result) => {
                        if (result.status !== 'fulfilled') return;
                        result.value.forEach((item) => {
                            if (item?.link && item?.title && !merged.has(item.link)) merged.set(item.link, item);
                        });
                    });
                    items = Array.from(merged.values()).slice(0, 24);
                }
            }

            if (loadLatestFeed.token !== token) return;
            postsTrack.replaceChildren();
            if (!items.length) {
                setTrackMessage(
                    feedError
                        ? 'تعذر جلب الموضوعات من الخلاصة أو صفحات المنتدى. اضغط إعادة المحاولة أو اختر قسمًا آخر.'
                        : 'لم يعثر المنتدى على موضوعات قابلة للعرض في هذا القسم حاليًا.',
                    true
                );
                return;
            }
            items.slice(0, 20).forEach((item) => postsTrack.appendChild(createPostCard(item, activeForumId === 'all' ? 'أحدث موضوعات المنتدى' : activeForumName)));
            // Cards are already visible; the first observer was created before these dynamic nodes.
            postsTrack.querySelectorAll('.nw-feed-post').forEach((card) => {
                card.classList.add('visible');
                card.style.opacity = '1';
                card.style.transform = 'none';
            });
            window.NWLatestPostsCarousel?.refresh();
            postsTrack.dispatchEvent(new Event('nwFeedUpdated', { bubbles: true }));
            const slider = document.querySelector('.slider-container-posts');
            if (slider) slider.scrollTo({ left: 0, behavior: 'smooth' });
        }
        function escapeHtml(value) {
            return String(value).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
        }
        function updateFeedOrbitTokens() {
            const tokens = Array.from(document.querySelectorAll('.nw-feed-orbit-token'));
            if (!tokens.length) return;
            const chosen = activeForumId === 'all' ? 'كل الأقسام' : activeForumName;
            const icon = iconForName(activeForumName);
            const words = [
                { text: chosen, icon },
                { text: 'أحدث الموضوعات', icon: 'fa-newspaper' },
                { text: 'نقاشات القسم', icon: 'fa-comments' },
                { text: 'المعرفة', icon: 'fa-book-open' },
                { text: 'إبداع نوسا', icon: 'fa-wand-magic-sparkles' },
                { text: 'اكتشف المزيد', icon: 'fa-compass' }
            ];
            tokens.forEach((token, index) => {
                const item = words[index % words.length];
                const ico = document.createElement('i');
                ico.className = 'fa-solid ' + item.icon;
                const label = document.createElement('b');
                label.textContent = item.text;
                token.replaceChildren(ico, label);
                token.setAttribute('aria-label', item.text);
            });
        }
        function setActiveFeedButtons() {
            categoryButtons.querySelectorAll('[data-forum-id]').forEach((b) => {
                const active = String(b.dataset.forumId) === activeForumId;
                b.classList.toggle('is-active', active); b.setAttribute('aria-pressed', String(active));
            });
            document.querySelectorAll('.nw-feed-format-btn').forEach((b) => {
                const active = b.dataset.feedFormat === activeFeedFormat;
                b.classList.toggle('is-active', active); b.setAttribute('aria-pressed', String(active));
            });
            updateFeedOrbitTokens();
        }
        categoryButtons.addEventListener('click', (event) => {
            const b = event.target.closest('[data-forum-id]');
            if (!b) return;
            activeForumId = String(b.dataset.forumId || 'all');
            const cat = forumCategories.find((x) => x.id === activeForumId);
            activeForumName = cat ? cat.name : 'كل منتديات نوسا البحر';
            setActiveFeedButtons(); loadLatestFeed();
        });
        document.querySelectorAll('.nw-feed-format-btn').forEach((b) => b.addEventListener('click', () => {
            activeFeedFormat = b.dataset.feedFormat === 'rss' ? 'rss' : 'atom';
            setActiveFeedButtons(); loadLatestFeed();
        }));

        // Safe category-rail interaction: native touch scrolling plus mouse drag only
        // after a clearly horizontal gesture. No pointer capture and no floating drag badge.
        (function initFeedToolbarMotion() {
            if (!categoryButtons) return;
            let pointerId = null;
            let startX = 0;
            let startY = 0;
            let lastX = 0;
            let lastTime = 0;
            let startScroll = 0;
            let velocity = 0;
            let axis = '';
            let moved = false;
            let inertiaFrame = 0;
            let suppressClickUntil = 0;

            const isRtl = () => getComputedStyle(categoryButtons).direction === 'rtl';
            const stopInertia = () => {
                if (inertiaFrame) cancelAnimationFrame(inertiaFrame);
                inertiaFrame = 0;
            };
            const inertia = () => {
                if (Math.abs(velocity) < .35) { inertiaFrame = 0; return; }
                categoryButtons.scrollLeft += isRtl() ? velocity : -velocity;
                velocity *= .90;
                inertiaFrame = requestAnimationFrame(inertia);
            };
            const onDown = (event) => {
                if (event.pointerType !== 'mouse' || event.button !== 0) return;
                // Start tracking on the button too; a plain click remains a click unless it moves.
                stopInertia();
                pointerId = event.pointerId;
                startX = lastX = event.clientX;
                startY = event.clientY;
                startScroll = categoryButtons.scrollLeft;
                lastTime = performance.now();
                velocity = 0;
                axis = '';
                moved = false;
            };
            const onMove = (event) => {
                if (pointerId === null || event.pointerId !== pointerId) return;
                const dx = event.clientX - startX;
                const dy = event.clientY - startY;
                if (!axis && Math.hypot(dx, dy) > 5) axis = Math.abs(dx) > Math.abs(dy) * 1.2 ? 'x' : 'y';
                if (axis === 'y') { moved = true; return; }
                if (axis !== 'x') return;
                moved = true;
                event.preventDefault();
                categoryButtons.classList.add('is-dragging');
                categoryButtons.scrollLeft = startScroll + (isRtl() ? dx : -dx);
                const now = performance.now();
                const elapsed = Math.max(1, now - lastTime);
                velocity = ((event.clientX - lastX) / elapsed) * 15;
                lastX = event.clientX;
                lastTime = now;
            };
            const onUp = (event) => {
                if (pointerId === null || (event && event.pointerId !== pointerId)) return;
                if (moved) {
                    suppressClickUntil = Date.now() + 260;
                    if (axis === 'x') inertia();
                }
                pointerId = null;
                axis = '';
                categoryButtons.classList.remove('is-dragging');
            };
            categoryButtons.addEventListener('pointerdown', onDown);
            window.addEventListener('pointermove', onMove, { passive: false });
            window.addEventListener('pointerup', onUp, { passive: true });
            window.addEventListener('pointercancel', onUp, { passive: true });
            categoryButtons.addEventListener('click', (event) => {
                if (Date.now() < suppressClickUntil) {
                    event.preventDefault();
                    event.stopImmediatePropagation();
                }
            }, true);
            categoryButtons.addEventListener('wheel', stopInertia, { passive: true });
            window.addEventListener('blur', () => {
                pointerId = null;
                axis = '';
                categoryButtons.classList.remove('is-dragging');
                stopInertia();
            });
        })();

        function updateBlogShareBar(show, url, title) {
            if (!shareBar) return;
            shareBar.hidden = !show;
            activeBlogShareUrl = show ? (safeForumUrl(url) || '') : '';
            activeBlogShareTitle = String(title || 'موضوع من مدونات نوسا البحر');
            if (!show || !activeBlogShareUrl) return;
            const u = encodeURIComponent(activeBlogShareUrl);
            const t = encodeURIComponent(activeBlogShareTitle);
            const links = {
                facebook: 'https://www.facebook.com/sharer/sharer.php?u=' + u,
                x: 'https://twitter.com/intent/tweet?url=' + u + '&text=' + t,
                whatsapp: 'https://wa.me/?text=' + encodeURIComponent(activeBlogShareTitle + ' ' + activeBlogShareUrl),
                telegram: 'https://t.me/share/url?url=' + u + '&text=' + t
            };
            shareBar.querySelectorAll('[data-blog-share]').forEach((a) => {
                const network = a.dataset.blogShare;
                a.href = links[network] || '#';
            });
            if (shareCopyStatus) shareCopyStatus.textContent = '';
        }
        async function copyBlogShareLink() {
            if (!activeBlogShareUrl) return;
            let copied = false;
            try {
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(activeBlogShareUrl);
                    copied = true;
                } else {
                    const field = document.createElement('textarea');
                    field.value = activeBlogShareUrl;
                    field.setAttribute('readonly', '');
                    field.style.cssText = 'position:fixed;opacity:0;inset:auto auto 0 0';
                    document.body.appendChild(field); field.select();
                    copied = document.execCommand('copy'); field.remove();
                }
            } catch (_) { copied = false; }
            if (shareCopyStatus) shareCopyStatus.textContent = copied ? 'تم نسخ رابط الموضوع' : 'تعذر النسخ؛ استخدم زر المشاركة';
        }
        shareCopyButton?.addEventListener('click', copyBlogShareLink);

        function showModal(title, subtitle, external, variant, contextIcon) {
            modal.classList.remove('is-blog-reader', 'is-form-reader');
            if (variant === 'blog') modal.classList.add('is-blog-reader');
            if (variant === 'form') modal.classList.add('is-form-reader');
            if (typeof closeSearchOverlay === 'function') closeSearchOverlay();
            const utilityModal = document.getElementById('utilities-modal');
            if (utilityModal?.classList.contains('active') && typeof window.closeModal === 'function') window.closeModal();
            modalFrameDepth = 0;
            modalFrameBackPending = false;
            modalPageHistory = [];
            modalCurrentPage = null;
            modalFrameToken = modalRequestToken;
            backBtn.hidden = true;
            if (modalContextIcon) {
                let icon = contextIcon || (variant === 'blog' ? 'fa-newspaper' : 'fa-file-lines');
                if (variant === 'form') icon = /تواصل|اتصل/.test(String(title || '')) ? 'fa-envelope' : 'fa-user-plus';
                if (/موضوعات|القسم/.test(String(subtitle || ''))) icon = 'fa-folder-open';
                if (/منتدى/.test(String(title || '')) && !variant) icon = 'fa-comments';
                modalContextIcon.innerHTML = '<i class="fa-solid ' + icon + '"></i>';
                modalContextIcon.hidden = false;
            }
            modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false');
            document.body.classList.add('nw-modal-lock');
            modalTitle.textContent = title || 'منتدى نوسا البحر';
            modalSub.textContent = subtitle || 'محتوى المنتدى داخل نافذة مستقلة';
            externalBtn.href = safeForumUrl(external || ROOT_FEED_PAGE) || ROOT_FEED_PAGE;
            updateBlogShareBar(false, '', '');
            modalStatus.hidden = false; modalStatus.classList.remove('is-error');
            modalStatus.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i><span>جارٍ التحميل...</span>';
            topicList.hidden = true; topicList.innerHTML = '';
            frameWrap.hidden = true;
            forumFrame.onload = null;
            forumFrame.onerror = null;
            forumFrame.removeAttribute('srcdoc');
            forumFrame.src = 'about:blank';
        }
        function hideStatus() { modalStatus.hidden = true; }
        function setModalError(message, url) {
            modalStatus.hidden = false; modalStatus.classList.add('is-error');
            modalStatus.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i><span></span>';
            modalStatus.querySelector('span').textContent = message;
            if (url) {
                const a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'فتح الصفحة في تبويب مستقل';
                a.style.cssText = 'color:var(--accent);text-decoration:underline;margin-top:8px'; modalStatus.appendChild(a);
            }
        }
        function closeModal() {
            modalRequestToken++;
            modal.classList.remove('is-open', 'is-blog-reader', 'is-form-reader'); modal.setAttribute('aria-hidden', 'true');
            const anotherOpen = document.querySelector('.utilities-modal.active, #searchModal.nw-search-open');
            document.body.classList.toggle('nw-modal-lock', !!anotherOpen);
            forumFrame.onload = null;
            forumFrame.onerror = null;
            forumFrame.removeAttribute('srcdoc');
            forumFrame.src = 'about:blank';
            modalBackState = null;
            modalFrameDepth = 0;
            modalFrameBackPending = false;
            modalPageHistory = [];
            modalCurrentPage = null;
            backBtn.hidden = true;
            if (modalContextIcon) modalContextIcon.hidden = false;
            updateBlogShareBar(false, '', '');
        }
        window.closeForumReader = closeModal;
        document.querySelectorAll('[data-nw-close]').forEach((b) => b.addEventListener('click', closeModal));
        document.getElementById('nwForumModalCloseBottom')?.addEventListener('click', closeModal);
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal(); });

        async function fetchForumHtml(url) {
            const safe = safeForumUrl(url);
            if (!safe) throw new Error('رابط المنتدى غير مسموح');
            const candidates = [
                { url: safe, name: 'الموقع' },
                { url: 'https://api.allorigins.win/raw?url=' + encodeURIComponent(safe), name: 'AllOrigins' },
                { url: 'https://corsproxy.io/?url=' + encodeURIComponent(safe), name: 'CorsProxy' },
                { url: 'https://api.codetabs.com/v1/proxy?quest=' + encodeURIComponent(safe), name: 'CodeTabs' }
            ];
            let lastError = null;
            for (const item of candidates) {
                const controller = new AbortController();
                const timer = setTimeout(() => controller.abort(), item.name === 'الموقع' ? 4500 : 7500);
                try {
                    const res = await fetch(item.url, {
                        mode: 'cors', credentials: item.name === 'الموقع' ? 'include' : 'omit', cache: 'no-store',
                        headers: { 'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8' },
                        signal: controller.signal
                    });
                    if (!res.ok) throw new Error(item.name + ': HTTP ' + res.status);
                    let text = await res.text();
                    // Some gateways wrap the fetched document in a JSON {contents:"..."} envelope.
                    if (text && text[0] === '{') {
                        try { const payload = JSON.parse(text); if (typeof payload.contents === 'string') text = payload.contents; } catch (_) {}
                    }
                    if (text && /<html[\s>]|<body[\s>]|<form[\s>]|<!doctype/i.test(text)) return text;
                    throw new Error(item.name + ': استجابة غير صالحة');
                } catch (err) {
                    lastError = err;
                } finally {
                    clearTimeout(timer);
                }
            }
            throw lastError || new Error('تعذر جلب صفحة المنتدى');
        }
        window.NWForumPageApi = window.NWForumPageApi || {};
        window.NWForumPageApi.fetchHtml = fetchForumHtml;
        function getStylesFromDocument(doc, baseUrl) {
            const links = Array.from(doc.querySelectorAll('link[rel="stylesheet"]')).slice(0, 14).map((link) => {
                const href = link.getAttribute('href') || link.href;
                if (!href) return '';
                let absolute;
                try { absolute = new URL(href, baseUrl || FORUM_ORIGIN).href; } catch (_) { return ''; }
                return '<link rel="stylesheet" href="' + escapeHtml(absolute) + '">';
            }).join('');
            const inline = Array.from(doc.querySelectorAll('style')).slice(0, 6).map((s) => s.textContent || '').join('\n');
            return links + '<style>' + inline.replace(/<\/style/gi, '<\\/style') + '</style>';
        }
        function cleanFrameThemeCss(kind) {
            return `
                :root{color-scheme:dark;--nw-bg:#06172d;--nw-bg2:#081e39;--nw-panel:#0b2543;--nw-panel2:#103356;--nw-border:rgba(105,174,237,.24);--nw-text:#eaf4ff;--nw-muted:#a9bfd8;--nw-accent:#62b5ff;--nw-accent2:#287dca}
                *{box-sizing:border-box}
                html,body{margin:0!important;padding:0!important;min-height:100%!important;width:100%!important;background:radial-gradient(ellipse at 15% 0%,rgba(33,105,172,.20),transparent 42%),linear-gradient(145deg,var(--nw-bg),#071c35 60%,#061329)!important;color:var(--nw-text)!important;font:15px/1.9 Tahoma,Arial,sans-serif!important;direction:rtl!important;overflow-x:hidden!important}
                body{min-height:100vh!important;padding:clamp(10px,2vw,20px)!important}
                #nwCleanCanvas{width:min(1120px,100%);margin:0 auto;color:var(--nw-text)!important}
                #nwCleanCanvas,#nwCleanCanvas *{font-family:Tahoma,Arial,sans-serif}
                #nwCleanCanvas h1,#nwCleanCanvas h2,#nwCleanCanvas h3,#nwCleanCanvas h4,#nwCleanCanvas h5{color:#f2f8ff!important;line-height:1.55!important}
                #nwCleanCanvas p,#nwCleanCanvas li,#nwCleanCanvas dd,#nwCleanCanvas dt,#nwCleanCanvas label,#nwCleanCanvas legend,#nwCleanCanvas td,#nwCleanCanvas th{color:#d9eaff!important}
                #nwCleanCanvas a{color:#83c7ff!important;text-decoration:none!important;overflow-wrap:anywhere}
                #nwCleanCanvas a:hover{color:#c2e5ff!important;text-decoration:underline!important}
                #nwCleanCanvas img,#nwCleanCanvas video,#nwCleanCanvas iframe{max-width:100%!important}
                #nwCleanCanvas img{height:auto;object-fit:contain}
                #nwCleanCanvas .post,#nwCleanCanvas .postbody,#nwCleanCanvas .post-entry,#nwCleanCanvas .post-wrap,#nwCleanCanvas .panel,#nwCleanCanvas .inner,#nwCleanCanvas .content,#nwCleanCanvas .box-content,#nwCleanCanvas .forumline,#nwCleanCanvas .main-content,#nwCleanCanvas .module,#nwCleanCanvas fieldset,#nwCleanCanvas .row,#nwCleanCanvas .topic,#nwCleanCanvas .search-result,#nwCleanCanvas .postrow{max-width:100%!important;min-width:0!important;color:var(--nw-text)!important;background:linear-gradient(145deg,rgba(12,39,68,.97),rgba(7,27,50,.98))!important;border:1px solid var(--nw-border)!important;border-radius:14px!important;box-shadow:0 10px 26px rgba(0,0,0,.20),inset 0 1px 0 rgba(255,255,255,.035)!important}
                #nwCleanCanvas .post,#nwCleanCanvas .postbody,#nwCleanCanvas .post-entry,#nwCleanCanvas .panel,#nwCleanCanvas .inner,#nwCleanCanvas .content{padding:clamp(12px,2vw,20px)!important;margin:0 0 13px!important}
                #nwCleanCanvas .postbody,#nwCleanCanvas .content,#nwCleanCanvas .postbody-content,#nwCleanCanvas .post-entry{color:#e0edfc!important;line-height:2!important;background:transparent!important;box-shadow:none!important}
                #nwCleanCanvas .posthead,#nwCleanCanvas .post-header,#nwCleanCanvas .post-title,#nwCleanCanvas .main-head,#nwCleanCanvas .secondarytitle,#nwCleanCanvas .title{color:#eaf5ff!important;background:linear-gradient(90deg,rgba(39,122,193,.22),rgba(7,29,54,.1))!important;border-color:var(--nw-border)!important}
                #nwCleanCanvas table{width:auto;max-width:100%!important;border-collapse:collapse!important;color:var(--nw-text)!important;background:rgba(8,29,53,.78)!important}
                #nwCleanCanvas th,#nwCleanCanvas td{border:1px solid var(--nw-border)!important;background:rgba(9,34,61,.72)!important;padding:8px!important}
                #nwCleanCanvas blockquote{margin:12px 0!important;padding:12px 16px!important;border-right:3px solid var(--nw-accent)!important;border-radius:10px!important;background:rgba(42,119,183,.12)!important;color:#dcecff!important}
                #nwCleanCanvas hr{border:0!important;border-top:1px solid var(--nw-border)!important}
                #nwCleanCanvas pre,#nwCleanCanvas code{max-width:100%!important;white-space:pre-wrap!important;overflow-wrap:anywhere!important;background:#041327!important;color:#bfe2ff!important;border-radius:8px;padding:2px 5px}
                #nwCleanCanvas .nw-contact-extracted,#nwCleanCanvas .nw-search-extracted,#nwCleanCanvas .nw-registration-extracted{max-width:1000px!important;margin:0 auto!important;padding:clamp(14px,3vw,28px)!important;border:1px solid rgba(100,177,241,.32)!important;border-radius:18px!important;background:linear-gradient(145deg,rgba(12,39,69,.98),rgba(6,23,43,.99))!important;color:var(--nw-text)!important;box-shadow:0 18px 42px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.06)!important}
                #nwCleanCanvas .nw-contact-extracted h2,#nwCleanCanvas .nw-search-extracted h2,#nwCleanCanvas .nw-registration-extracted h2{font-size:1.18rem!important;color:#b9ddff!important;margin:0 0 14px!important;border-bottom:1px solid var(--nw-border)!important;padding-bottom:11px!important}
                #nwCleanCanvas .nw-contact-extracted p{color:var(--nw-muted)!important}
                #nwCleanCanvas.nw-clean-topic>.nw-post-reading{max-width:980px;margin:0 auto;padding:clamp(14px,2.3vw,28px)!important;border:1px solid rgba(105,174,237,.26)!important;border-radius:20px!important;background:linear-gradient(145deg,rgba(13,47,79,.97),rgba(6,24,45,.98))!important;box-shadow:0 18px 42px rgba(0,0,0,.26),inset 0 1px 0 rgba(255,255,255,.055)!important;color:var(--nw-text)!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading h1,#nwCleanCanvas.nw-clean-topic .nw-post-reading h2{color:#c3e4ff!important;padding-bottom:10px!important;border-bottom:1px solid var(--nw-border)!important}
                #nwCleanCanvas.nw-clean-topic{max-width:1080px!important;padding:clamp(8px,1.4vw,18px)!important}
                #nwCleanCanvas.nw-clean-topic,#nwCleanCanvas.nw-clean-topic *{font-family:"Segoe UI",Tahoma,Arial,sans-serif!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading{font-size:clamp(17px,1.08rem,20px)!important;line-height:2.12!important;color:#edf6ff!important;letter-spacing:.01em!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading p{color:#edf6ff!important;font-size:clamp(17px,1.08rem,20px)!important;line-height:2.12!important;margin:0 0 1.15em!important;text-align:start!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading li,#nwCleanCanvas.nw-clean-topic .nw-post-reading dd,#nwCleanCanvas.nw-clean-topic .nw-post-reading td{color:#e5f1ff!important;font-size:clamp(16px,1.02rem,19px)!important;line-height:2!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading h1{font-size:clamp(1.55rem,3vw,2rem)!important;color:#f5fbff!important;margin:0 0 1rem!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading h2{font-size:clamp(1.35rem,2.5vw,1.7rem)!important;color:#bfe3ff!important;margin:1.35em 0 .7em!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading h3,#nwCleanCanvas.nw-clean-topic .nw-post-reading h4{font-size:clamp(1.15rem,2vw,1.4rem)!important;color:#a9d8ff!important;margin:1.2em 0 .6em!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading a{color:#8ed0ff!important;text-decoration:underline!important;text-decoration-color:rgba(142,208,255,.4)!important;text-underline-offset:3px!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading strong,#nwCleanCanvas.nw-clean-topic .nw-post-reading b{color:#fff!important;font-weight:800!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading img{max-width:100%!important;height:auto!important;border-radius:13px!important;box-shadow:0 9px 22px rgba(0,0,0,.24)!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading table{font-size:.95em!important}
                @media(max-width:600px){#nwCleanCanvas.nw-clean-topic .nw-post-reading{font-size:17px!important;line-height:2.05!important}#nwCleanCanvas.nw-clean-topic .nw-post-reading p{font-size:17px!important;line-height:2.05!important}}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading blockquote{margin:16px 0!important;padding:12px 16px!important;border-right:3px solid #58aaf2!important;border-radius:10px!important;background:rgba(49,129,194,.12)!important;color:#dcecff!important}
                #nwCleanCanvas form{max-width:820px!important;margin:0 auto!important;padding:clamp(12px,2vw,22px)!important;border:1px solid var(--nw-border)!important;border-radius:15px!important;background:linear-gradient(145deg,rgba(7,28,52,.95),rgba(12,42,73,.92))!important;box-shadow:0 12px 28px rgba(0,0,0,.18)!important}
                #nwCleanCanvas input:not([type=checkbox]):not([type=radio]):not([type=hidden]),#nwCleanCanvas select,#nwCleanCanvas textarea{display:block;max-width:100%!important;width:100%;min-height:42px;box-sizing:border-box!important;border:1px solid rgba(111,178,235,.35)!important;border-radius:10px!important;padding:10px 12px!important;background:#061a31!important;color:#eef7ff!important;font:inherit!important;outline:none!important}
                #nwCleanCanvas input:focus,#nwCleanCanvas select:focus,#nwCleanCanvas textarea:focus{border-color:#68b9ff!important;box-shadow:0 0 0 3px rgba(65,155,230,.16)!important}
                #nwCleanCanvas textarea{min-height:132px!important;resize:vertical}
                #nwCleanCanvas input[type=checkbox],#nwCleanCanvas input[type=radio]{accent-color:#43a5f3}
                #nwCleanCanvas label{display:block;margin:8px 0 5px!important;color:#dcedff!important;font-weight:700!important}
                #nwCleanCanvas button,#nwCleanCanvas input[type=submit],#nwCleanCanvas input[type=button],#nwCleanCanvas input[type=reset]{cursor:pointer!important;border:1px solid rgba(130,198,255,.4)!important;border-radius:11px!important;padding:10px 19px!important;background:linear-gradient(145deg,#237bc2,#0d3c6d)!important;color:#fff!important;font:700 .9rem Tahoma,Arial,sans-serif!important;box-shadow:0 4px 0 #04162c,0 8px 16px rgba(0,0,0,.2)!important}
                #nwCleanCanvas button:hover,#nwCleanCanvas input[type=submit]:hover,#nwCleanCanvas input[type=button]:hover{filter:brightness(1.12);transform:translateY(-1px)}
                #nwCleanCanvas .button,#nwCleanCanvas .submit-buttons{background:transparent!important}
                #nwCleanCanvas [style*="background:#fff"],#nwCleanCanvas [style*="background: #fff"],#nwCleanCanvas [style*="background-color:#fff"],#nwCleanCanvas [style*="background-color: #fff"],#nwCleanCanvas [style*="background: rgb(255, 255, 255)"],#nwCleanCanvas [style*="background-color: rgb(255, 255, 255)"]{background-color:#0b2543!important;color:var(--nw-text)!important}
                #nwCleanCanvas [style*="color:#000"],#nwCleanCanvas [style*="color: #000"],#nwCleanCanvas [style*="color: black"]{color:#eaf4ff!important}
                .nw-clean-empty{max-width:760px;margin:9vh auto;padding:24px;border:1px solid var(--nw-border);border-radius:18px;background:linear-gradient(145deg,#0c2b4c,#06172d);color:var(--nw-text);text-align:center;font:600 15px/1.9 Tahoma,Arial,sans-serif}
                .nw-clean-empty a{display:inline-flex;margin-top:12px;padding:9px 16px;border-radius:10px;background:linear-gradient(145deg,#237bc2,#0d3c6d);color:#fff;text-decoration:none}
                @media(max-width:600px){body{padding:9px!important}#nwCleanCanvas .post,#nwCleanCanvas .postbody,#nwCleanCanvas .panel,#nwCleanCanvas .content{padding:11px!important}#nwCleanCanvas form{padding:11px!important}}

                /* Calm, paper-like reading surface used only by the Latest Blogs reader. */
                body.nw-reader-body{
                    color-scheme:light!important;
                    background:#f2f5f8!important;
                    background-image:radial-gradient(ellipse at 12% 0%,rgba(216,231,244,.72),transparent 42%),linear-gradient(145deg,#f7f8fa,#eef2f6)!important;
                    color:#29394b!important;
                    padding:clamp(12px,2.2vw,28px)!important;
                }
                body.nw-reader-body #nwCleanCanvas.nw-clean-topic{
                    width:100%!important;max-width:1040px!important;margin:0 auto!important;
                    padding:0!important;background:transparent!important;color:#29394b!important;
                }
                #nwCleanCanvas.nw-clean-topic .nw-post-reading{
                    width:100%!important;max-width:100%!important;margin:0 auto!important;
                    padding:clamp(20px,3.1vw,44px)!important;
                    border:1px solid #dce5ed!important;border-radius:20px!important;
                    background:linear-gradient(180deg,#fffefa 0%,#fbfcff 100%)!important;
                    box-shadow:0 16px 42px rgba(43,63,84,.10),inset 0 1px 0 rgba(255,255,255,.95)!important;
                    color:#29394b!important;font-family:Tahoma,"Segoe UI",Arial,sans-serif!important;
                    font-size:clamp(18px,1.12rem,20px)!important;line-height:2.08!important;
                    letter-spacing:0!important;text-align:right!important;overflow-wrap:anywhere!important;
                }
                #nwCleanCanvas.nw-clean-topic .nw-post-reading *{font-family:Tahoma,"Segoe UI",Arial,sans-serif!important;letter-spacing:0!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading p,
                #nwCleanCanvas.nw-clean-topic .nw-post-reading li,
                #nwCleanCanvas.nw-clean-topic .nw-post-reading dd,
                #nwCleanCanvas.nw-clean-topic .nw-post-reading dt,
                #nwCleanCanvas.nw-clean-topic .nw-post-reading td,
                #nwCleanCanvas.nw-clean-topic .nw-post-reading th,
                #nwCleanCanvas.nw-clean-topic .nw-post-reading span,
                #nwCleanCanvas.nw-clean-topic .nw-post-reading div:not([class*="icon"]){
                    color:#344256!important;font-size:inherit!important;line-height:2.02!important;
                }
                #nwCleanCanvas.nw-clean-topic .nw-post-reading p{font-size:clamp(18px,1.12rem,20px)!important;margin:0 0 1.18em!important;text-align:start!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading h1,
                #nwCleanCanvas.nw-clean-topic .nw-post-reading h2,
                #nwCleanCanvas.nw-clean-topic .nw-post-reading h3,
                #nwCleanCanvas.nw-clean-topic .nw-post-reading h4,
                #nwCleanCanvas.nw-clean-topic .nw-post-reading h5{
                    color:#183b5b!important;font-weight:800!important;line-height:1.55!important;
                    text-align:start!important;text-shadow:none!important;
                }
                #nwCleanCanvas.nw-clean-topic .nw-post-reading h1{font-size:clamp(1.65rem,3vw,2.15rem)!important;margin:0 0 1.05em!important;padding:0 0 .55em!important;border-bottom:2px solid #dce8f1!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading h2{font-size:clamp(1.4rem,2.5vw,1.75rem)!important;margin:1.5em 0 .7em!important;padding-bottom:.35em!important;border-bottom:1px solid #e2eaf1!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading h3,#nwCleanCanvas.nw-clean-topic .nw-post-reading h4{font-size:clamp(1.18rem,2vw,1.4rem)!important;margin:1.25em 0 .6em!important;color:#28577d!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading a{color:#1769a6!important;text-decoration:underline!important;text-decoration-color:rgba(23,105,166,.35)!important;text-underline-offset:3px!important;font-weight:650!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading a:hover{color:#0b4f87!important;text-decoration-color:currentColor!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading a span,
                #nwCleanCanvas.nw-clean-topic .nw-post-reading a i{color:inherit!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading strong,#nwCleanCanvas.nw-clean-topic .nw-post-reading b{color:#203b56!important;font-weight:800!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading ul,#nwCleanCanvas.nw-clean-topic .nw-post-reading ol{padding-right:1.55em!important;margin:0 0 1.2em!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading li{margin:.28em 0!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading blockquote{margin:1.35em 0!important;padding:15px 19px!important;border-right:4px solid #76a9cf!important;border-radius:12px!important;background:#edf5fb!important;color:#344b61!important;box-shadow:inset 0 1px 0 #fff!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading table{width:100%!important;max-width:100%!important;border-collapse:separate!important;border-spacing:0!important;overflow:hidden!important;border:1px solid #dce5ed!important;border-radius:12px!important;background:#fff!important;color:#344256!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading th{background:#eaf2f8!important;color:#1c4567!important;font-weight:800!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading td,#nwCleanCanvas.nw-clean-topic .nw-post-reading th{padding:10px 12px!important;border:1px solid #e2e9ef!important;color:#344256!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading hr{border:0!important;border-top:1px solid #dce5ed!important;margin:1.6em 0!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading img,
                #nwCleanCanvas.nw-clean-topic .nw-post-reading video{max-width:100%!important;height:auto!important;border-radius:13px!important;box-shadow:0 8px 22px rgba(37,57,78,.12)!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading pre,
                #nwCleanCanvas.nw-clean-topic .nw-post-reading code{max-width:100%!important;white-space:pre-wrap!important;overflow-wrap:anywhere!important;background:#eef3f7!important;color:#263b50!important;border:1px solid #dce5ed!important;border-radius:8px!important;padding:3px 7px!important}
                #nwCleanCanvas.nw-clean-topic .nw-post-reading [style*="color: white"],
                #nwCleanCanvas.nw-clean-topic .nw-post-reading [style*="color:#fff"],
                #nwCleanCanvas.nw-clean-topic .nw-post-reading [style*="color: #fff"],
                #nwCleanCanvas.nw-clean-topic .nw-post-reading [style*="color: rgb(255"]{color:#344256!important}
                @media(max-width:600px){
                    body.nw-reader-body{padding:9px!important}
                    #nwCleanCanvas.nw-clean-topic .nw-post-reading{padding:18px 15px!important;border-radius:15px!important;font-size:17px!important;line-height:2!important}
                    #nwCleanCanvas.nw-clean-topic .nw-post-reading p{font-size:17px!important;line-height:2!important}
                    #nwCleanCanvas.nw-clean-topic .nw-post-reading h1{font-size:1.5rem!important}
                }
            `;
        }
        function buildCleanFrameDoc(doc, bodyHTML, baseUrl, kind) {
            const css = cleanFrameThemeCss(kind);
            const modalLinkScript = '<script>(function(){document.addEventListener("click",function(event){var link=event.target&&event.target.closest?event.target.closest("a[href]"):null;if(!link||link.hasAttribute("download"))return;try{var target=new URL(link.href,document.baseURI),base=document.querySelector("base"),sourceOrigin=base?new URL(base.href).origin:location.origin;if(target.origin===sourceOrigin){var current=new URL(document.baseURI);if(target.pathname===current.pathname&&target.search===current.search&&target.hash)return;event.preventDefault();parent.postMessage({type:"nw-modal-navigate",url:target.href,title:(link.textContent||link.getAttribute("aria-label")||"").replace(/\s+/g," ").trim()},location.origin);}}catch(_){}} ,true);})();<\/script>';
            const bodyClass = kind === 'topic' ? ' class="nw-reader-body"' : '';
            return '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><base href="' + escapeHtml(baseUrl) + '">' + getStylesFromDocument(doc, baseUrl) + '<style>' + css + '</style></head><body' + bodyClass + '><div id="nwCleanCanvas" class="nw-clean-canvas nw-clean-' + escapeHtml(kind || 'content') + '">' + bodyHTML + '</div>' + modalLinkScript + '</body></html>';
        }
        function extractTopicBody(doc, originalUrl) {
            const postPathMatch = String(originalUrl || '').match(/\/p(\d+)(?:[-/]|$)/i);
            const targetPostId = postPathMatch ? postPathMatch[1] : '';
            const cleanPostClone = (node) => {
                if (!node) return '';
                const clone = node.cloneNode(true);
                clone.querySelectorAll('script,style,header,nav,footer,aside,form,.post-options,.profile-icons,.post-report,.quickmod,.post-buttons,.postprofile,.profile-details,.poster-profile,.signature,.postfoot,.post-footer,.vote,.report,.like,.moderation,.sidebar,.module,#fa_toolbar,#fa_ticker_block,.breadcrumb,.breadcrumbs,.pagination,.navbar,.mainmenu,.linklist').forEach((n) => n.remove());
                clone.querySelectorAll('a[href^="#"]:empty,span:empty').forEach((n) => n.remove());
                return clone.outerHTML;
            };

            // On Forumotion /p<ID> permalinks the permalink ID can be an anchor inside its message.
            if (targetPostId) {
                const anchors = [
                    doc.getElementById('p' + targetPostId),
                    doc.getElementById('post' + targetPostId),
                    doc.getElementById('post_' + targetPostId),
                    doc.getElementById('post-' + targetPostId),
                    doc.querySelector('[data-post-id="' + targetPostId + '"]'),
                    doc.querySelector('[name="p' + targetPostId + '"]')
                ].filter(Boolean);
                for (const anchor of anchors) {
                    const post = anchor.closest('.post,article.post,.post-row,.postrow,dl.post,article') || anchor;
                    const html = cleanPostClone(post);
                    if (html && html.replace(/<[^>]+>/g, '').trim().length > 80) return html;
                }
            }

            // Newer Forumotion publishing pages use article/entry wrappers instead of .post.
            const contentSelectors = [
                '#main-content .entry-content', '#pun-main .entry-content', '#main .entry-content',
                '#main-content .post-content', '#pun-main .post-content', '#main .post-content',
                '#main-content .postbody', '#pun-main .postbody', '#main .postbody',
                '#main-content .blog-content', '#main .blog-content',
                '#main-content article', '#pun-main article', '#main article', 'main article',
                '.entry-content', '.blog-content', '.post-content', '.post-body', '.postbody',
                '.message-body', '.message-content', '.post-entry', '#post-content', '[class*="post-content"]',
                '#main-content .post', '#pun-main .post', '#main .post', 'article.post', '.post'
            ];
            const tried = new Set();
            for (const selector of contentSelectors) {
                const nodes = Array.from(doc.querySelectorAll(selector));
                if (!nodes.length) continue;
                const topLevel = nodes.filter((node) => !nodes.some((other) => other !== node && other.contains(node)));
                const matches = targetPostId ? topLevel.filter((node) => {
                    const ids = [node.id, node.getAttribute('data-post-id'), node.querySelector('[id]')?.id || '', node.querySelector('[name]')?.getAttribute('name') || ''].join(' ');
                    return ids.includes(targetPostId);
                }) : [];
                const ordered = matches.length ? matches : topLevel;
                for (const node of ordered) {
                    if (tried.has(node)) continue;
                    tried.add(node);
                    const html = cleanPostClone(node);
                    const textLength = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().length;
                    if (textLength > 80) return html;
                }
            }

            // Last fallback: isolate the central content column, then remove its forum chrome and side modules.
            const roots = ['#main-content', '#pun-main', '#main', '#content', 'main', '.main-content'];
            for (const selector of roots) {
                const root = doc.querySelector(selector);
                if (!root) continue;
                const clone = root.cloneNode(true);
                clone.querySelectorAll('script,style,header,nav,footer,aside,form,#page-header,#page-footer,#pun-head,#pun-foot,#pun-navlinks,#pun-about,#fa_toolbar,#fa_ticker_block,.headerbar,.navbar,.navlinks,.mainmenu,.linklist,.breadcrumb,.breadcrumbs,.pagination,.sidebar,#left,#right,#leftside,#rightside,#sidebar,.module,.forum-header,.forum-footer,.toolbar,.quick-nav,.forum-info,.forum-statistics,.online-list,.postprofile,.profile-details,.poster-profile,.search-box,.searchbar,.search-form,.share').forEach((n) => n.remove());
                const content = clone.querySelector('.entry-content,.blog-content,.post-content,.post-body,.postbody,.message-body,.message-content,.post-entry') || clone;
                const html = content === clone ? clone.innerHTML : content.outerHTML;
                const textLength = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().length;
                if (textLength > 100) return '<article class="nw-post-reading">' + html + '</article>';
            }
            return '';
        }
        // Share the same full-topic extractor used by the original forum reading window
        // with the comprehensive library's book reader. It also resolves /p<ID> permalinks.
        window.NWForumPageApi = window.NWForumPageApi || {};
        window.NWForumPageApi.extractTopicBody = function (html, url) {
            const doc = html && html.nodeType === 9 ? html : new DOMParser().parseFromString(String(html || ''), 'text/html');
            return extractTopicBody(doc, url);
        };
        function extractForumHomeBody(doc) {
            const selectors = ['#main-content .forumline', '#pun-main .forumline', '#main-content .forum', '#pun-main .forum', '#main-content', '#pun-main', '#main', '#content'];
            for (const selector of selectors) {
                const root = doc.querySelector(selector);
                if (!root) continue;
                const clone = root.cloneNode(true);
                clone.querySelectorAll('script,style,header,nav,footer,aside,#page-header,#page-footer,#pun-head,#pun-foot,#pun-navlinks,#pun-about,#fa_toolbar,#fa_ticker_block,.headerbar,.navbar,.navlinks,.mainmenu,.linklist,.breadcrumb,.breadcrumbs,.sidebar,#left,#right,#leftside,#rightside,#sidebar,.module,.forum-header,.forum-footer,.toolbar,.quick-nav').forEach((n) => n.remove());
                if (clone.querySelector('a[href*="/f"],a[href*="/t"],.forumline,.topiclist,dl')) {
                    return '<section class="nw-forum-home-extracted"><h2>منتديات نوسا البحر</h2>' + clone.innerHTML + '</section>';
                }
            }
            return '';
        }
        function extractRegistrationBody(doc, originalUrl) {
            let form = doc.querySelector('form[action*="register"], form#register, form[id*="register"]');
            if (!form) form = doc.querySelector('#main-content form, #pun-main form, #main form, form');
            if (!form) return '';
            const clone = form.cloneNode(true);
            clone.querySelectorAll('script').forEach((n) => n.remove());
            const formAction = new URL(clone.getAttribute('action') || originalUrl, FORUM_ORIGIN);
            if (!formAction.search) formAction.search = new URL(originalUrl).search;
            clone.setAttribute('action', formAction.href);
            if (!clone.getAttribute('method')) clone.setAttribute('method', 'post');
            return '<div class="nw-registration-extracted"><h2>إنشاء حساب جديد</h2>' + clone.outerHTML + '</div>';
        }
        function findContactForm(doc) {
            const forms = Array.from(doc.querySelectorAll('form'));
            if (!forms.length) return null;
            const exact = forms.find((form) => {
                const action = (form.getAttribute('action') || '').toLowerCase();
                const id = (form.id || '').toLowerCase();
                const name = (form.getAttribute('name') || '').toLowerCase();
                return /contact|contactus|contact_form|formulaire_contact/.test(action + ' ' + id + ' ' + name);
            });
            if (exact) return exact;
            let best = null, bestScore = -1;
            forms.forEach((form) => {
                const text = (form.textContent || '').toLowerCase();
                const fields = Array.from(form.querySelectorAll('input,textarea,select')).map((el) => ((el.name || '') + ' ' + (el.id || '') + ' ' + (el.placeholder || '')).toLowerCase()).join(' ');
                let score = 0;
                if (/موضوع الرسالة|نص الرسالة|عنوان البريد|email|message|subject/.test(text + ' ' + fields)) score += 5;
                if (form.querySelector('textarea')) score += 3;
                if (/email|mail/.test(fields)) score += 2;
                if (/subject|objet/.test(fields)) score += 2;
                if (score > bestScore) { best = form; bestScore = score; }
            });
            return bestScore >= 5 ? best : null;
        }
        function extractContactBody(doc, originalUrl) {
            const form = findContactForm(doc);
            if (!form) return '';
            const clone = form.cloneNode(true);
            clone.querySelectorAll('script, .captcha-refresh, .form-buttons .cancel').forEach((n) => n.remove());
            const action = new URL(clone.getAttribute('action') || originalUrl, FORUM_ORIGIN);
            clone.setAttribute('action', action.href);
            if (!clone.getAttribute('method')) clone.setAttribute('method', 'post');
            // Keep all hidden fields and validation controls that the original forum form requires.
            return '<section class="nw-contact-extracted"><h2>التواصل مع إدارة منتدى نوسا البحر</h2><p>أرسل رسالتك مباشرة إلى إدارة المنتدى من خلال النموذج التالي.</p>' + clone.outerHTML + '</section>';
        }
        // Search the forum's TOPICS view (not individual posts). This matches
        // the "نتائج البحث في المواضيع" experience used by the quick-browse page.
        function buildForumSearchUrl(query) {
            // Match the working search URL used by the attached Nawasa tools element.
            // Forumotion applies its own default search mode when only search_keywords is supplied.
            const url = new URL('/search', FORUM_ORIGIN);
            url.searchParams.set('search_keywords', String(query || '').replace(/\s+/g, ' ').trim());
            return url.href;
        }

        function getForumTopicIdentity(raw, baseUrl) {
            const href = safeForumUrl(raw || '');
            if (!href) return null;
            let url;
            try { url = new URL(href, baseUrl || FORUM_ORIGIN); } catch (_) { return null; }
            const pathTopic = (url.pathname.match(/\/t(\d+)/i) || [])[1] || '';
            const topicId = url.searchParams.get('t') || url.searchParams.get('topic_id') || pathTopic;
            // Search cards represent topics, not individual post permalinks.
            // The reference element likewise accepts /t<ID> topic URLs only.
            if (!topicId && !/viewtopic/i.test(url.pathname)) return null;
            if (!topicId) return null;
            const key = 'topic:' + topicId;
            return { href, key, topicId };
        }

        function findForumSearchNextPage(doc, baseUrl) {
            if (!doc || !doc.querySelectorAll) return '';
            let current;
            try { current = new URL(baseUrl || (FORUM_ORIGIN + '/search'), FORUM_ORIGIN); }
            catch (_) { return ''; }
            const currentStart = Number(current.searchParams.get('start') || current.searchParams.get('from') || 0);
            const currentKeywords = (current.searchParams.get('search_keywords') || '').replace(/\s+/g, ' ').trim().toLocaleLowerCase('ar');
            const currentSearchId = current.searchParams.get('search_id') || '';
            const selectors = [
                '.pagination a[href]', '.pages a[href]', '.page-number a[href]',
                '.pagination a', '.pages a', 'a[rel="next"]', 'a.next[href]',
                '.next a[href]', 'a[href*="start="]', 'a[href*="search_id="]', 'a[href*="page="]'
            ].join(',');
            const anchors = Array.from(doc.querySelectorAll(selectors));
            const candidates = [];
            let explicitNext = '';
            anchors.forEach(anchor => {
                const raw = anchor.getAttribute('href') || anchor.href || '';
                let url;
                try { url = new URL(raw, current.href); } catch (_) { return; }
                if (url.origin !== FORUM_ORIGIN || url.href.split('#')[0] === current.href.split('#')[0]) return;
                const isSearchPage = /\/search\/?$/i.test(url.pathname) || url.searchParams.has('search_id') || url.searchParams.has('search_keywords');
                if (!isSearchPage) return;
                const nextKeywords = (url.searchParams.get('search_keywords') || '').replace(/\s+/g, ' ').trim().toLocaleLowerCase('ar');
                const nextSearchId = url.searchParams.get('search_id') || '';
                if (currentKeywords && nextKeywords && currentKeywords !== nextKeywords) return;
                if (currentSearchId && nextSearchId && currentSearchId !== nextSearchId) return;
                const offsetValue = url.searchParams.get('start') ?? url.searchParams.get('from') ?? url.searchParams.get('page');
                const offset = offsetValue === null ? NaN : Number(offsetValue);
                const label = ((anchor.textContent || '') + ' ' + (anchor.getAttribute('rel') || '') + ' ' +
                    (anchor.getAttribute('title') || '') + ' ' + (anchor.className || '')).toLocaleLowerCase('ar');
                if (Number.isFinite(offset) && offset > currentStart) candidates.push({ url: url.href, offset });
                if (!explicitNext && (anchor.getAttribute('rel') === 'next' || /التالي|الصفحة التالية|next|»|›/.test(label))) explicitNext = url.href;
            });
            candidates.sort((a, b) => a.offset - b.offset);
            return candidates[0]?.url || explicitNext || '';
        }

        function parseForumSearchDocument(doc, baseUrl) {
            if (!doc || !doc.body) return { items: [], nextUrl: '', empty: false };
            const host = 'nawasa-elbahr.yoo7.com';
            const textOf = node => String(node?.innerText || node?.textContent || '').replace(/[\t\n\r ]+/g, ' ').trim();
            const excludedSelector = 'header,nav,footer,aside,.sidebar,#sidebar,.breadcrumb,.breadcrumbs,.pagination,.pagination_ajax,.navbar,.navlinks,.mainmenu,.module,.modulebox,.latest-topics,.latest_topics,.recent-topics,.recent_topics,.recent-posts,.postprofile,.profile-details,.poster-profile,.userinfo';
            const anchors = Array.from(doc.querySelectorAll('a[href]'));
            const seen = new Set();
            const items = [];

            function topicLinksIn(node) {
                if (!node || !node.querySelectorAll) return [];
                const unique = new Map();
                node.querySelectorAll('a[href]').forEach(link => {
                    const raw = link.getAttribute('href') || link.href || '';
                    let url;
                    try { url = new URL(raw, baseUrl || FORUM_ORIGIN); } catch (_) { return; }
                    if (url.hostname !== host || !/^https?:$/.test(url.protocol)) return;
                    const identity = getForumTopicIdentity(raw, baseUrl);
                    if (identity && !unique.has(identity.key)) unique.set(identity.key, { link, identity });
                });
                return Array.from(unique.values());
            }

            for (const anchor of anchors) {
                if (anchor.closest(excludedSelector)) continue;
                const raw = anchor.getAttribute('href') || anchor.href || '';
                let topicUrl;
                try { topicUrl = new URL(raw, baseUrl || FORUM_ORIGIN); } catch (_) { continue; }
                if (topicUrl.hostname !== host || !/^https?:$/.test(topicUrl.protocol)) continue;
                if (!/^\/t\d+(?:[-/?#]|$)/i.test(topicUrl.pathname) && !(/viewtopic/i.test(topicUrl.pathname) && topicUrl.searchParams.has('t'))) continue;
                const identity = getForumTopicIdentity(raw, baseUrl);
                const title = (textOf(anchor) || anchor.getAttribute('title') || '').replace(/[›»]/g, '').trim();
                if (!identity || title.length < 2 || /^(?:عرض الموضوع|اذهب إلى|انتقل|رد|اقتباس|آخر مشاركة)$/i.test(title) || seen.has(identity.key)) continue;

                // Follow the proven result-row selection used in the attached tools element:
                // select the closest list/article/table row containing one topic only.
                let chosen = null;
                let node = anchor;
                for (let depth = 0; depth < 9 && node && node !== doc.body; depth++, node = node.parentElement) {
                    const classText = String(node.className?.baseVal || node.className || '') + ' ' + String(node.id || '');
                    if (/header|footer|sidebar|breadcrumb|pagination|navbar|menu|recent|latest|profile|userinfo/i.test(classText)) continue;
                    const links = topicLinksIn(node);
                    const rowText = textOf(node);
                    const tag = String(node.tagName || '').toLowerCase();
                    if (links.length === 1 && rowText.length >= title.length && rowText.length <= 1800 && ['li','article','tr','dl','dd'].includes(tag)) {
                        chosen = node;
                        break;
                    }
                    if (!chosen && links.length === 1 && rowText.length > title.length + 6 && rowText.length <= 1100 && ['div','section'].includes(tag)) chosen = node;
                    if (links.length > 1) break;
                }
                const context = chosen || anchor.parentElement || anchor;
                let contextText = textOf(context);
                // Keep the exact visible result context, but remove the result title itself.
                contextText = contextText.replace(title, '').replace(/\s+/g, ' ').trim();
                if (contextText.length > 260) contextText = contextText.slice(0, 257).replace(/\s+\S*$/, '') + '…';

                const authorNode = context.querySelector?.('a[href*="/u"],.username,.author,.post-author');
                const author = authorNode ? textOf(authorNode) : '';
                const timeNode = context.querySelector?.('time,.date,.post-date,.post-time');
                const date = timeNode ? String(timeNode.getAttribute('datetime') || textOf(timeNode)).replace(/\s+/g, ' ').trim() : '';
                const forumLink = Array.from(context.querySelectorAll?.('a[href*="/f"]') || []).find(link => /\/f\d+/i.test(link.getAttribute('href') || ''));
                const forumId = forumLink ? ((forumLink.getAttribute('href').match(/\/f(\d+)/i) || [])[1] || '') : '';
                const forumName = forumLink ? textOf(forumLink) : '';
                const metaNode = context.querySelector?.('.search-result-meta,.postdetails,.post-info,.topic-info,.gensmall');
                const meta = metaNode ? textOf(metaNode).slice(0, 180) : '';

                seen.add(identity.key);
                items.push({
                    href: identity.href,
                    title: title.replace(/\s+/g, ' ').trim(),
                    excerpt: contextText,
                    snippet: contextText,
                    meta,
                    author,
                    date,
                    forumId,
                    forumName,
                    key: identity.key
                });
            }
            const bodyText = textOf(doc.body);
            const empty = /(لا توجد نتائج|لم يتم العثور على|لم تجد نتائج|لا توجد مواضيع|no results|no topics|aucun résultat)/i.test(bodyText);
            return { items, nextUrl: findForumSearchNextPage(doc, baseUrl), empty };
        }

        function extractSearchBody(doc, baseUrl) {
            if (!doc || !doc.body) return '';
            const parsed = parseForumSearchDocument(doc, baseUrl);
            if (!parsed.items.length) {
                const escEmpty = value => escapeHtml(String(value || ''));
                const nextHtml = parsed.nextUrl ? '<button class="nw-search-load-more" type="button" data-nw-search-next="' + escEmpty(parsed.nextUrl) + '"><i class="fa-solid fa-rotate"></i><span>متابعة صفحات نتائج البحث</span></button>' : '';
                if (parsed.empty) return '<section class="nw-search-extracted" data-total-result-count="0"><div class="nw-search-empty"><i class="fa-solid fa-magnifying-glass"></i><h3>لا توجد نتائج مطابقة</h3><p>جرّب كلمات أخرى أو عبارة بحث أقصر.</p></div>' + nextHtml + '</section>';
                if (parsed.nextUrl) return '<section class="nw-search-extracted" data-total-result-count="0"><div class="nw-search-empty"><i class="fa-solid fa-circle-info"></i><h3>لا توجد موضوعات في هذه الصفحة</h3><p>يمكن متابعة صفحات البحث التالية.</p></div>' + nextHtml + '</section>';
                return '';
            }
            const esc = value => escapeHtml(String(value || ''));
            const cardsHtml = parsed.items.map(item => '<article class="nw-search-result-card" data-nw-search-key="' + esc(item.key) + '"><div class="nw-search-result-kicker"><span><i class="fa-solid fa-book-open"></i> موضوع من المنتدى</span>' +
                (item.forumName ? '<span>' + esc(item.forumName) + '</span>' : '<span>منتدى نوسا البحر</span>') + '</div><h3><a href="' + esc(item.href) + '" data-nw-search-topic="1">' + esc(item.title) + '</a></h3>' +
                '<p>' + esc(item.excerpt || 'افتح الموضوع لقراءة محتواه ومتابعة النقاش في منتدى نوسا البحر.') + '</p>' +
                '<div class="nw-search-result-meta">' + (item.author ? '<span>الكاتب: ' + esc(item.author) + '</span>' : '') + (item.date ? '<span>' + esc(item.date) + '</span>' : '') + '</div>' +
                '<a class="nw-search-result-open" href="' + esc(item.href) + '" data-nw-search-topic="1"><i class="fa-solid fa-book-open"></i> قراءة الموضوع</a></article>').join('');
            const moreHtml = parsed.nextUrl ? '<button class="nw-search-load-more" type="button" data-nw-search-next="' + esc(parsed.nextUrl) + '"><i class="fa-solid fa-rotate"></i><span>تحميل بقية نتائج البحث</span></button>' : '';
            return '<section class="nw-search-extracted" data-page-result-count="' + parsed.items.length + '" data-total-result-count="' + parsed.items.length + '"><div class="nw-search-results-heading"><strong>نتائج البحث في المواضيع</strong><span>عُثر على ' + parsed.items.length + ' موضوعًا في هذه الصفحة</span></div><div class="nw-search-results-list">' + cardsHtml + '</div>' + moreHtml + '</section>';
        }

        // Shared parser and URL builder: both the search dialog and Creative Atlas use the same forum topics.
        window.NWForumSearchTools = {
            buildUrl: buildForumSearchUrl,
            parseHtml: (html, baseUrl) => parseForumSearchDocument(new DOMParser().parseFromString(String(html || ''), 'text/html'), baseUrl),
            fetchHtml: fetchForumHtml
        };
        function styleForumIframe() {
            try {
                const doc = forumFrame.contentDocument;
                if (!doc || !doc.head) return false;
                let style = doc.getElementById('nwForumCleanTheme');
                if (!style) {
                    style = doc.createElement('style');
                    style.id = 'nwForumCleanTheme';
                    doc.head.appendChild(style);
                }
                style.textContent = cleanFrameThemeCss('fallback') + `
                    #page-header,#headerbar-top,#headerbar-bottom,#page-footer,#pun-head,#pun-foot,#pun-navlinks,#pun-about,#fa_toolbar,#fa_ticker_block,.headerbar,.navbar,.navlinks,.mainmenu,.linklist,.breadcrumb,.breadcrumbs,.sidebar,#left,#right,#leftside,#rightside,#sidebar,aside,footer,header,nav,.header,.page-header,.page-footer,.forum-header,.forum-footer,.toolbar,.quick-nav,.search-box,.searchbar,.search-form,#search-box,#searchbar,.quick-search,form[role="search"]{display:none!important}
                    #wrap,#page-body,#content-container,#main,#main-content,#pun,#pun-main,.content{width:auto!important;max-width:100%!important;min-width:0!important;margin:0!important;padding:10px!important;float:none!important;background:#06172d!important;color:#eaf4ff!important}
                `;
                if (!doc.getElementById('nwCleanCanvas')) {
                    const main = doc.createElement('main');
                    main.id = 'nwCleanCanvas';
                    main.className = 'nw-clean-canvas nw-clean-fallback';
                    while (doc.body.firstChild) main.appendChild(doc.body.firstChild);
                    doc.body.appendChild(main);
                }
                return true;
            } catch (_) { return false; }
        }
        function openFullPageInForumFrame(url, token, title) {
            if (token !== modalRequestToken) return;
            modalCurrentPage = { url, title: title || '', kind: 'full' };
            modalFrameDepth = 0;
            modalFrameBackPending = false;
            updateModalNavigationControls();
            frameWrap.hidden = false;
            modalStatus.hidden = false;
            modalStatus.classList.remove('is-error');
            modalStatus.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i><span>جارٍ فتح رابط الموضوع داخل الإطار...</span>';
            forumFrame.onload = () => {
                if (token !== modalRequestToken) return;
                // Same-origin pages receive the navy theme and have forum chrome hidden.
                styleForumIframe();
                hideStatus();
            };
            forumFrame.onerror = () => {
                if (token === modalRequestToken) setModalError('تعذر عرض هذا الرابط داخل الإطار. قد تمنع الصفحة التضمين؛ يمكنك فتحه في تبويب مستقل.', url);
            };
            forumFrame.removeAttribute('srcdoc');
            forumFrame.setAttribute('loading', 'eager');
            forumFrame.style.background = '#06172d';
            forumFrame.src = url;
            modalSub.textContent = (title ? 'قراءة: ' + title + ' — ' : '') + 'عرض الرابط داخل إطار مستقل';
        }
        function renderModalHistoryPage(record) {
            if (!record || !record.url) return;
            const token = ++modalRequestToken;
            modalFrameToken = token;
            modalCurrentPage = record;
            modalFrameDepth = 0;
            modalFrameBackPending = false;
            frameWrap.hidden = false;
            modalStatus.hidden = false;
            modalStatus.classList.remove('is-error');
            modalStatus.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i><span>جارٍ الرجوع إلى الصفحة السابقة...</span>';
            if (record.kind === 'srcdoc' && record.raw && record.content) {
                const doc = new DOMParser().parseFromString(record.raw, 'text/html');
                forumFrame.onload = null;
                forumFrame.removeAttribute('src');
                forumFrame.srcdoc = buildCleanFrameDoc(doc, record.content, record.url, record.frameKind || 'topic');
                hideStatus();
            } else {
                forumFrame.removeAttribute('srcdoc');
                forumFrame.src = record.url;
                forumFrame.onload = () => { if (token === modalRequestToken) { styleForumIframe(); hideStatus(); } };
            }
            modalTitle.textContent = record.title || 'منتدى نوسا البحر';
            modalSub.textContent = record.title ? 'قراءة: ' + record.title : 'الصفحة السابقة داخل نافذة القراءة';
            externalBtn.href = safeForumUrl(record.url) || ROOT_FEED_PAGE;
            updateModalNavigationControls();
        }
        async function navigateModalFrame(url, title) {
            const safe = safeForumUrl(url);
            if (!safe || !modal.classList.contains('is-open')) return;
            if (modalCurrentPage) {
                modalPageHistory.push(modalCurrentPage);
                if (modalPageHistory.length > 25) modalPageHistory.shift();
            }
            updateModalNavigationControls();
            const token = ++modalRequestToken;
            modalFrameToken = token;
            modalFrameDepth = 0;
            modalFrameBackPending = false;
            frameWrap.hidden = false;
            modalStatus.hidden = false;
            modalStatus.classList.remove('is-error');
            modalStatus.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i><span>جارٍ فتح الرابط داخل النافذة...</span>';
            try {
                const raw = await fetchForumHtml(safe);
                if (token !== modalRequestToken) return;
                const doc = new DOMParser().parseFromString(raw, 'text/html');
                const content = extractTopicBody(doc, safe);
                if (content) {
                    modalCurrentPage = { url: safe, title: title || 'صفحة داخلية', raw, content, kind: 'srcdoc', frameKind: 'topic' };
                    forumFrame.onload = null;
                    forumFrame.removeAttribute('src');
                    forumFrame.srcdoc = buildCleanFrameDoc(doc, content, safe, 'topic');
                    hideStatus();
                } else {
                    modalCurrentPage = { url: safe, title: title || '', kind: 'full' };
                    forumFrame.removeAttribute('srcdoc');
                    forumFrame.onload = () => { if (token === modalRequestToken) { styleForumIframe(); hideStatus(); } };
                    forumFrame.src = safe;
                }
                modalTitle.textContent = title || 'منتدى نوسا البحر';
                modalSub.textContent = 'تصفح رابطًا داخليًا داخل النافذة — استخدم الرجوع للعودة إلى الصفحة السابقة';
                externalBtn.href = safe;
                updateModalNavigationControls();
            } catch (_) {
                if (token !== modalRequestToken) return;
                modalCurrentPage = { url: safe, title: title || '', kind: 'full' };
                forumFrame.removeAttribute('srcdoc');
                forumFrame.onload = () => { if (token === modalRequestToken) { styleForumIframe(); hideStatus(); } };
                forumFrame.src = safe;
                updateModalNavigationControls();
            }
        }

        async function openTopic(url, title, fromCategory, options = {}) {
            const safe = safeForumUrl(url);
            if (!safe) return;
            const isBlogReader = options.source === 'blogs';
            modalBackState = fromCategory || null;
            backBtn.title = 'رجوع إلى الصفحة السابقة داخل النافذة';
            backBtn.setAttribute('aria-label', 'رجوع إلى الصفحة السابقة داخل النافذة');
            const token = ++modalRequestToken;
            showModal(title || 'موضوع من منتدى نوسا البحر', options.share ? 'قراءة الموضوع داخل إطار مستقل — شاركه مع أصدقائك' : 'محتوى الموضوع داخل نافذة القراءة', safe, isBlogReader ? 'blog' : '');
            updateModalNavigationControls();
            if (options.share) updateBlogShareBar(true, safe, title);
            frameWrap.hidden = false;

            // Latest-blog pages are extracted into a clean, readable document first;
            // use the original page in the iframe only when extraction is unavailable.
            if (options.source === 'blogs') {
                (async () => {
                    try {
                        const raw = await fetchForumHtml(safe);
                        if (token !== modalRequestToken) return;
                        const doc = new DOMParser().parseFromString(raw, 'text/html');
                        const content = extractTopicBody(doc, safe);
                        if (!content) throw new Error('تعذر استخراج محتوى المقال');
                        modalCurrentPage = { url: safe, title: title || '', raw, content, kind: 'srcdoc', frameKind: 'topic' };
                        modalFrameDepth = 0;
                        modalFrameBackPending = false;
                        modalFrameToken = token;
                        forumFrame.onload = null;
                        forumFrame.removeAttribute('src');
                        forumFrame.srcdoc = buildCleanFrameDoc(doc, content, safe, 'topic');
                        modalTitle.textContent = title || 'مقال من مدونات نوسا البحر';
                        modalSub.textContent = 'قراءة مريحة داخل النافذة — اضغط على الروابط الداخلية للتنقل دون مغادرتها';
                        externalBtn.href = safe;
                        hideStatus();
                        updateModalNavigationControls();
                    } catch (_) {
                        if (token === modalRequestToken) openFullPageInForumFrame(safe, token, title);
                    }
                })();
                return;
            }
            try {
                const raw = await fetchForumHtml(safe);
                if (token !== modalRequestToken) return;
                const doc = new DOMParser().parseFromString(raw, 'text/html');
                const content = extractTopicBody(doc, safe);
                if (content) {
                    modalCurrentPage = { url: safe, title: title || '', raw, content, kind: 'srcdoc', frameKind: 'topic' };
                    modalFrameDepth = 0;
                    forumFrame.onload = null;
                    forumFrame.removeAttribute('src');
                    forumFrame.srcdoc = buildCleanFrameDoc(doc, content, safe, 'topic');
                    hideStatus();
                    updateModalNavigationControls();
                } else {
                    openFullPageInForumFrame(safe, token, title);
                }
            } catch (_) {
                if (token !== modalRequestToken) return;
                openFullPageInForumFrame(safe, token, title);
            }
        }
        window.openForumTopic = openTopic;
        window.addEventListener('message', (event) => {
            const data = event.data;
            if (!data || data.type !== 'nw-modal-navigate' || typeof data.url !== 'string') return;
            if (event.source === forumFrame.contentWindow && modal.classList.contains('is-open')) {
                navigateModalFrame(data.url, String(data.title || '').slice(0, 180));
                return;
            }
            if (searchReaderFrame && event.source === searchReaderFrame.contentWindow && searchOverlay?.classList.contains('nw-search-open')) {
                navigateSearchReaderFrame(data.url, String(data.title || '').slice(0, 180));
            }
        });
        function addTopicListCard(item, categoryName, backState) {
            const card = document.createElement('article'); card.className = 'nw-forum-topic-card'; card.tabIndex = 0; card.setAttribute('role', 'button');
            const h = document.createElement('h3'); h.textContent = item.title;
            const p = document.createElement('p'); p.textContent = item.excerpt ? item.excerpt.slice(0, 220) + (item.excerpt.length > 220 ? '…' : '') : 'افتح الموضوع لعرض محتواه الكامل.';
            const meta = document.createElement('div'); meta.className = 'nw-forum-topic-meta';
            if (item.author) { const s = document.createElement('span'); s.innerHTML = '<i class="fa-regular fa-user"></i> '; s.append(document.createTextNode(item.author)); meta.appendChild(s); }
            if (item.date) { const s = document.createElement('span'); s.innerHTML = '<i class="fa-regular fa-clock"></i> '; s.append(document.createTextNode(normalizeDate(item.date))); meta.appendChild(s); }
            card.append(h,p,meta);
            const go = () => openTopic(item.link, item.title, backState);
            card.addEventListener('click', go); card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
            topicList.appendChild(card);
        }
        async function fetchCategoryTopicsFromHtml(url) {
            const raw = await fetchForumHtml(url);
            const doc = new DOMParser().parseFromString(raw, 'text/html');
            const selectors = ['a.topictitle', '.topic-title a', '.topiclist a[href*="/t"]', 'a[href*="/t"]'];
            const unique = new Map();
            for (const selector of selectors) {
                Array.from(doc.querySelectorAll(selector)).forEach((a) => {
                    const href = safeForumUrl(a.href || a.getAttribute('href'));
                    const title = (a.textContent || '').replace(/\s+/g, ' ').trim();
                    if (!href || !title || !/\/t\d+/i.test(new URL(href).pathname) || unique.has(href)) return;
                    const wrap = a.closest('.row, .topic, .topic-row, .topiclist dl, li, article');
                    let excerpt = wrap ? (wrap.textContent || '').replace(/\s+/g, ' ').trim() : '';
                    if (excerpt.startsWith(title)) excerpt = excerpt.slice(title.length).trim();
                    unique.set(href, { title, link: href, excerpt: excerpt.slice(0, 240), author: '', date: '' });
                });
                if (unique.size >= 80) break;
            }
            return Array.from(unique.values()).slice(0, 80);
        }
        async function openCategory(id, name, url) {
            const safe = safeForumUrl(url || (FORUM_ORIGIN + '/f' + id + '-montada'));
            if (!safe) return;
            const token = ++modalRequestToken;
            const state = { id, name, url: safe };
            backBtn.hidden = true;
            showModal(name, 'موضوعات هذا القسم فقط — اختر عنوانًا لفتح المحتوى الكامل', safe, '', 'fa-folder-open');
            modalBackState = null;
            const [feedResult, pageResult] = await Promise.allSettled([
                getFeedItems(id, 'atom'),
                fetchCategoryTopicsFromHtml(safe)
            ]);
            if (token !== modalRequestToken) return;
            const merged = new Map();
            if (feedResult.status === 'fulfilled') {
                feedResult.value.forEach((item) => merged.set(item.link, item));
            }
            if (pageResult.status === 'fulfilled') {
                pageResult.value.forEach((item) => {
                    const current = merged.get(item.link);
                    if (current) {
                        if (!current.excerpt && item.excerpt) current.excerpt = item.excerpt;
                    } else merged.set(item.link, item);
                });
            }
            const items = Array.from(merged.values());
            if (!items.length) {
                setModalError('تعذر تحميل موضوعات هذا القسم داخل النافذة. يمكنك فتح القسم مباشرة من الرابط التالي.', safe);
                return;
            }
            topicList.hidden = false;
            topicList.innerHTML = '';
            items.slice(0, 80).forEach((item) => addTopicListCard(item, name, state));
            hideStatus();
        }
        backBtn.addEventListener('click', () => {
            if (modalPageHistory.length) {
                const previous = modalPageHistory.pop();
                renderModalHistoryPage(previous);
                return;
            }
            if (modalFrameDepth > 1) {
                modalFrameBackPending = true;
                try {
                    forumFrame.contentWindow.history.back();
                    return;
                } catch (_) {
                    modalFrameBackPending = false;
                }
            }
            if (modalBackState && modalBackState.id) {
                const state = modalBackState;
                modalBackState = null;
                openCategory(state.id, state.name, state.url);
                return;
            }
            updateModalNavigationControls();
        });

        // Latest additions: open each topic in the dedicated modal.
        postsTrack.addEventListener('click', (event) => {
            const a = event.target.closest('[data-forum-topic-link]');
            if (!a) return;
            const url = a.dataset.topicUrl || a.href;
            if (!safeForumUrl(url)) return;
            event.preventDefault(); event.stopPropagation(); event.stopImmediatePropagation();
            const title = a.textContent.trim() || 'موضوع من منتدى نوسا البحر';
            openTopic(url, title, null);
        }, true);

        // Latest Blogs only: load the exact /p<ID> permalink in the reader iframe.
        // A window-level capture listener prevents old preview scripts from opening a second overlay.
        const blogsSection = document.querySelector('.blogs-section');
        window.addEventListener('click', (event) => {
            const link = event.target && event.target.closest ? event.target.closest('.blogs-section .article-title a') : null;
            if (!link || !blogsSection || !blogsSection.contains(link)) return;
            const url = safeForumUrl(link.href || link.getAttribute('href'));
            if (!url) return;
            event.preventDefault();
            event.stopPropagation();
            event.stopImmediatePropagation();
            const title = (link.textContent || '').replace(/\s+/g, ' ').trim() || 'مقال من مدونات نوسا البحر';
            openTopic(url, title, null, { share: true, source: 'blogs' });
        }, true);

        // Category cards: show only that section's topics in the modal.
        categoryGrid?.addEventListener('click', (event) => {
            const card = event.target.closest('a.cat-card-creative');
            if (!card) return;
            const href = card.getAttribute('href') || '';
            const match = href.match(/\/f(\d+)(?:-|\/|\?|$)/i) || (card.dataset.forumId ? [null, card.dataset.forumId] : null);
            if (!match) return;
            event.preventDefault();
            const cat = forumCategories.find((x) => x.id === String(match[1]));
            openCategory(String(match[1]), cat?.name || card.querySelector('h3')?.textContent.trim() || 'قسم المنتدى', href);
        });

        // Main forum navigation: show the forum index content only, inside the same modal.
        async function openForumHome() {
            const url = ROOT_FEED_PAGE;
            const token = ++modalRequestToken;
            modalBackState = null; backBtn.hidden = true;
            showModal('منتدى نوسا البحر', 'محتوى المنتدى الرئيسي دون الهيدر أو الجوانب أو شريط الأدوات', url);
            frameWrap.hidden = false;
            try {
                const raw = await fetchForumHtml(url);
                if (token !== modalRequestToken) return;
                const doc = new DOMParser().parseFromString(raw, 'text/html');
                const forumHtml = extractForumHomeBody(doc);
                if (forumHtml) {
                    modalCurrentPage = { url, title: 'منتدى نوسا البحر', raw, content: forumHtml, kind: 'srcdoc', frameKind: 'forum' };
                    forumFrame.srcdoc = buildCleanFrameDoc(doc, forumHtml, url, 'forum');
                    hideStatus();
                    updateModalNavigationControls();
                } else {
                    setModalError('تعذر استخراج محتوى دليل المنتدى وحده من الاستجابة الحالية.', url);
                }
            } catch (_) {
                if (token === modalRequestToken) setModalError('تعذر تحميل محتوى المنتدى داخل النافذة.', url);
            }
        }
        // The navbar forum link is a normal navigation target, never opened in a modal.
        document.querySelectorAll('.navbar a[href$="/forum"], .navbar a[href$="/forum/"]').forEach((link) => {
            link.href = ROOT_FEED_PAGE;
            link.target = '_self';
            link.removeAttribute('data-nw-action-click');
        });

        // Registration: keep the official agreement URL, inside the same modal shell.
        const registrationUrl = FORUM_ORIGIN + '/register?step=2&agreement=1&privacy=1';
        document.querySelectorAll('.navbar a[href*="/register"]').forEach((link) => {
            link.href = registrationUrl;
            link.addEventListener('click', (event) => {
                event.preventDefault();
                modalBackState = null; backBtn.hidden = true;
                const token = ++modalRequestToken;
                showModal('التسجيل في منتديات نوسا البحر', 'نموذج التسجيل الرسمي — وافق على الشروط وأكمل بياناتك', registrationUrl, 'form');
                frameWrap.hidden = false;
                fetchForumHtml(registrationUrl).then((raw) => {
                    if (token !== modalRequestToken) return;
                    const doc = new DOMParser().parseFromString(raw, 'text/html');
                    const formHtml = extractRegistrationBody(doc, registrationUrl);
                    if (formHtml) {
                        modalCurrentPage = { url: registrationUrl, title: 'التسجيل في منتديات نوسا البحر', raw, content: formHtml, kind: 'srcdoc', frameKind: 'register' };
                        forumFrame.srcdoc = buildCleanFrameDoc(doc, formHtml, registrationUrl, 'register');
                        hideStatus();
                        updateModalNavigationControls();
                    } else {
                        setModalError('تعذر العثور على نموذج التسجيل داخل استجابة المنتدى. لم نعرض الصفحة الكاملة حفاظًا على عرض النموذج وحده.', registrationUrl);
                    }
                }).catch(() => {
                    if (token === modalRequestToken) setModalError('تعذر تحميل نموذج التسجيل داخل النافذة. يمكنك فتح صفحة التسجيل الرسمية مباشرة.', registrationUrl);
                });
            });
        });

        // Search modal: render forum results directly as cards; external engines open in a new tab.
        const searchOverlay = document.getElementById('searchModal');
        const searchResults = document.getElementById('nwForumSearchResults');
        const searchClose = document.getElementById('closeSearchBtn');
        const searchExternal = document.getElementById('openExternalSearch');
        const searchBack = document.getElementById('nwSearchBack');
        const searchForm = document.querySelector('.search-form');
        const searchInput = document.querySelector('.search-input');
        let currentSearchQuery = '';
        let currentSearchEngine = 'forum';
        let activeSearchUrl = '';
        let searchRequestToken = 0;
        let searchLoadedPages = new Set();
        let searchReaderFrame = null;
        let searchReaderDepth = 0;
        let searchReaderBackPending = false;
        let searchReaderToken = 0;
        let searchReaderHistory = [];
        let searchReaderCurrentPage = null;
        let searchResultsScrollTop = 0;

        // Keep topic navigation inside the search dialog and restore the exact result list on return.
        searchResults?.addEventListener('click', (event) => {
            const more = event.target.closest('[data-nw-search-next]');
            if (more) {
                event.preventDefault(); event.stopPropagation(); event.stopImmediatePropagation();
                loadMoreForumSearch(more);
                return;
            }
            const link = event.target.closest('a[data-nw-search-topic]');
            if (!link) return;
            const url = safeForumUrl(link.href || link.getAttribute('href'));
            if (!url) return;
            event.preventDefault(); event.stopPropagation(); event.stopImmediatePropagation();
            const title = (link.textContent || '').replace(/\s+/g, ' ').trim() || 'موضوع من نتائج البحث';
            openSearchReader(url, title);
        }, true);

        function restoreSearchResultsView() {
            if (searchReaderFrame) {
                searchReaderFrame.onload = null;
                searchReaderFrame.remove();
                searchReaderFrame = null;
            }
            if (searchResults) searchResults.hidden = false;
            const box = searchOverlay?.querySelector('.modal-search-box');
            if (box) box.scrollTop = searchResultsScrollTop;
            searchReaderDepth = 0;
            searchReaderBackPending = false;
            searchReaderHistory = [];
            searchReaderCurrentPage = null;
            searchBack && (searchBack.hidden = true);
            const title = document.getElementById('mainModalTitle');
            if (title) title.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i> نتائج البحث';
            if (searchExternal) {
                const label = searchExternal.querySelector('span');
                if (label) label.textContent = 'فتح في نافذة جديدة';
                if (activeSearchUrl) {
                    searchExternal.dataset.url = activeSearchUrl;
                    searchExternal.disabled = false;
                } else {
                    delete searchExternal.dataset.url;
                    searchExternal.disabled = true;
                }
            }
        }
        async function openSearchReader(url, titleText) {
            const safe = safeForumUrl(url);
            const box = searchOverlay?.querySelector('.modal-search-box');
            if (!safe || !box || !searchResults) return;
            searchRequestToken++;
            const token = ++searchReaderToken;
            searchResultsScrollTop = box.scrollTop;
            searchResults.hidden = true;
            searchReaderFrame?.remove();
            searchReaderFrame = document.createElement('iframe');
            searchReaderFrame.className = 'nw-search-reader-frame';
            searchReaderFrame.title = titleText || 'قراءة موضوع من نتائج البحث';
            searchReaderFrame.loading = 'eager';
            searchReaderFrame.src = 'about:blank';
            searchReaderFrame.referrerPolicy = 'strict-origin-when-cross-origin';
            searchReaderFrame.setAttribute('allow', 'fullscreen; clipboard-read; clipboard-write');
            searchReaderDepth = 0;
            searchReaderBackPending = false;
            searchReaderHistory = [];
            searchReaderCurrentPage = null;
            searchReaderFrame.addEventListener('load', () => {
                if (token !== searchReaderToken || !searchReaderFrame || (searchReaderCurrentPage && searchReaderCurrentPage.kind !== 'full')) return;
                const frameSrc = searchReaderFrame.getAttribute('src') || '';
                if (!searchReaderFrame.srcdoc && (!frameSrc || /about:blank(?:$|#)/i.test(frameSrc))) return;
                if (searchReaderBackPending) {
                    searchReaderBackPending = false;
                    searchReaderDepth = Math.max(1, searchReaderDepth - 1);
                } else {
                    searchReaderDepth = Math.max(1, searchReaderDepth + 1);
                }
            });
            box.appendChild(searchReaderFrame);
            if (searchBack) searchBack.hidden = false;
            const heading = document.getElementById('mainModalTitle');
            if (heading) {
                heading.textContent = '';
                const icon = document.createElement('i'); icon.className = 'fa-solid fa-book-open';
                heading.append(icon, document.createTextNode(' ' + (titleText || 'قراءة الموضوع')));
            }
            if (searchExternal) {
                searchExternal.dataset.url = safe;
                searchExternal.disabled = false;
                searchExternal.querySelector('span') && (searchExternal.querySelector('span').textContent = 'فتح الموضوع');
            }
            box.scrollTop = 0;
            try {
                const raw = await fetchForumHtml(safe);
                if (token !== searchReaderToken || !searchReaderFrame) return;
                const doc = new DOMParser().parseFromString(raw, 'text/html');
                const content = extractTopicBody(doc, safe);
                if (content) {
                    searchReaderCurrentPage = { url: safe, title: titleText || '', raw, content, kind: 'srcdoc' };
                    searchReaderFrame.srcdoc = buildCleanFrameDoc(doc, content, safe, 'topic');
                } else {
                    searchReaderCurrentPage = { url: safe, title: titleText || '', kind: 'full' };
                    searchReaderFrame.src = safe;
                }
            } catch (_) {
                if (token === searchReaderToken && searchReaderFrame) {
                    searchReaderCurrentPage = { url: safe, title: titleText || '', kind: 'full' };
                    searchReaderFrame.src = safe;
                }
            }
        }
        function renderSearchReaderPage(record) {
            if (!record || !searchReaderFrame) return;
            searchReaderCurrentPage = record;
            searchReaderDepth = 0;
            searchReaderBackPending = false;
            if (record.kind === 'srcdoc' && record.raw && record.content) {
                const doc = new DOMParser().parseFromString(record.raw, 'text/html');
                searchReaderFrame.removeAttribute('src');
                searchReaderFrame.srcdoc = buildCleanFrameDoc(doc, record.content, record.url, 'topic');
            } else {
                searchReaderFrame.removeAttribute('srcdoc');
                searchReaderFrame.src = record.url;
            }
            const heading = document.getElementById('mainModalTitle');
            if (heading) { heading.textContent = ''; const icon = document.createElement('i'); icon.className = 'fa-solid fa-book-open'; heading.append(icon, document.createTextNode(' ' + (record.title || 'قراءة الموضوع'))); }
            if (searchExternal) searchExternal.dataset.url = record.url;
        }
        async function navigateSearchReaderFrame(url, titleText) {
            const safe = safeForumUrl(url);
            if (!safe || !searchReaderFrame || !searchOverlay?.classList.contains('nw-search-open')) return;
            if (searchReaderCurrentPage) {
                searchReaderHistory.push(searchReaderCurrentPage);
                if (searchReaderHistory.length > 25) searchReaderHistory.shift();
            }
            const token = ++searchReaderToken;
            searchReaderDepth = 0;
            searchReaderBackPending = false;
            searchReaderFrame.title = titleText || 'صفحة داخلية من نتائج البحث';
            try {
                const raw = await fetchForumHtml(safe);
                if (token !== searchReaderToken || !searchReaderFrame) return;
                const doc = new DOMParser().parseFromString(raw, 'text/html');
                const content = extractTopicBody(doc, safe);
                if (content) renderSearchReaderPage({ url: safe, title: titleText || 'قراءة الموضوع', raw, content, kind: 'srcdoc' });
                else renderSearchReaderPage({ url: safe, title: titleText || '', kind: 'full' });
            } catch (_) {
                if (token === searchReaderToken && searchReaderFrame) renderSearchReaderPage({ url: safe, title: titleText || '', kind: 'full' });
            }
        }
        function closeSearchReaderOrGoBack() {
            if (!searchReaderFrame) { restoreSearchResultsView(); return; }
            if (searchReaderHistory.length) {
                const previous = searchReaderHistory.pop();
                renderSearchReaderPage(previous);
                return;
            }
            if (searchReaderDepth > 1) {
                searchReaderBackPending = true;
                try {
                    searchReaderFrame.contentWindow.history.back();
                    return;
                } catch (_) {
                    searchReaderBackPending = false;
                }
            }
            restoreSearchResultsView();
        }

        function buildSearchUrl(engine, query) {
            const scoped = 'site:nawasa-elbahr.yoo7.com ' + query;
            if (engine === 'google') return 'https://www.google.com/search?q=' + encodeURIComponent(scoped);
            if (engine === 'bing') return 'https://www.bing.com/search?q=' + encodeURIComponent(scoped);
            if (engine === 'duck') return 'https://duckduckgo.com/?q=' + encodeURIComponent(scoped);
            if (engine === 'yahoo') return 'https://search.yahoo.com/search?p=' + encodeURIComponent(scoped);
            if (engine === 'brave') return 'https://search.brave.com/search?q=' + encodeURIComponent(scoped);
            return window.NWForumSearchTools?.buildUrl(query) || buildForumSearchUrl(query);
        }
        function ensureSearchToolbar() {
            if (!searchOverlay || searchOverlay.querySelector('.nw-search-toolbar')) return;
            const content = searchOverlay.querySelector('.search-modal-content');
            const header = searchOverlay.querySelector('.search-header');
            const box = searchOverlay.querySelector('.modal-search-box');
            if (!content || !header || !box) return;
            const toolbar = document.createElement('div');
            toolbar.className = 'nw-search-toolbar';
            toolbar.innerHTML = '<form class="nw-search-query-form" id="nwSearchQueryForm"><label for="nwSearchQuery">ابحث في نوسا البحر والويب</label><div class="nw-search-query-row"><input id="nwSearchQuery" type="search" autocomplete="off" placeholder="اكتب كلمات البحث هنا..."><button type="submit"><i class="fa-solid fa-magnifying-glass"></i><span>بحث</span></button></div></form><div class="nw-search-engines" role="group" aria-label="محرك البحث"><button type="button" data-search-engine="forum" class="is-active"><i class="fa-solid fa-comments"></i><span>بحث المنتدى</span></button><button type="button" data-search-engine="google"><i class="fa-brands fa-google"></i><span>Google</span></button><button type="button" data-search-engine="bing"><i class="fa-brands fa-microsoft"></i><span>Bing</span></button><button type="button" data-search-engine="duck"><i class="fa-solid fa-user-secret"></i><span>DuckDuckGo</span></button><button type="button" data-search-engine="yahoo"><i class="fa-brands fa-yahoo"></i><span>Yahoo</span></button><button type="button" data-search-engine="brave"><i class="fa-solid fa-shield-halved"></i><span>Brave</span></button></div><p class="nw-search-hint" id="nwSearchHint">نتائج المنتدى تظهر هنا مباشرة. محركات البحث الخارجية تُفتح في تبويب جديد دون تضمين صفحاتها داخل النافذة.</p>';
            content.insertBefore(toolbar, box);
            box.style.height = 'min(64vh,700px)';
            box.style.minHeight = '300px';
            box.style.position = 'relative';
        }
        function openSearchOverlay() {
            if (!searchOverlay) return;
            restoreSearchResultsView();
            if (modal?.classList.contains('is-open')) closeModal();
            const utilityModal = document.getElementById('utilities-modal');
            if (utilityModal?.classList.contains('active') && typeof window.closeModal === 'function') window.closeModal();
            ensureSearchToolbar();
            searchOverlay.classList.add('nw-search-open');
            document.body.classList.add('nw-search-modal-open');
            searchOverlay.setAttribute('aria-hidden', 'false');
            searchOverlay.setAttribute('role', 'dialog');
            searchOverlay.setAttribute('aria-modal', 'true');
            document.body.classList.add('nw-modal-lock');
            const title = document.getElementById('mainModalTitle');
            if (title) title.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i> بحث نوسا البحر';
        }
        function closeSearchOverlay() {
            if (!searchOverlay) return;
            searchRequestToken++;
            searchReaderToken++;
            restoreSearchResultsView();
            searchOverlay.classList.remove('nw-search-open', 'active', 'nw-search-busy');
            document.body.classList.remove('nw-search-modal-open');
            searchOverlay.setAttribute('aria-hidden', 'true');
            searchOverlay.removeAttribute('aria-modal');
            document.body.classList.remove('nw-search-lock');
            document.documentElement.classList.remove('nw-search-lock');
            const anotherOpen = document.querySelector('.nw-forum-modal.is-open, .utilities-modal.active');
            document.body.classList.toggle('nw-modal-lock', !!anotherOpen);
            if (searchResults) {
                searchResults.setAttribute('aria-busy', 'false');
                searchResults.innerHTML = '';
            }
            activeSearchUrl = '';
        }
        window.openSearchOverlay = openSearchOverlay;
        window.closeSearchOverlay = closeSearchOverlay;
        function setSearchEngineActive(engine) {
            currentSearchEngine = engine;
            searchOverlay?.querySelectorAll('[data-search-engine]').forEach((button) => {
                const active = button.dataset.searchEngine === engine;
                button.classList.toggle('is-active', active);
                button.setAttribute('aria-pressed', String(active));
            });
        }
        function renderSearchState(icon, title, message, url) {
            if (!searchResults) return;
            searchResults.innerHTML = '';
            const state = document.createElement('div');
            state.className = 'nw-search-state';
            const i = document.createElement('i'); i.className = icon;
            const h = document.createElement('h3'); h.textContent = title;
            const p = document.createElement('p'); p.textContent = message;
            state.append(i, h, p);
            if (url) {
                const a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener';
                a.innerHTML = '<i class="fa-solid fa-arrow-up-right-from-square"></i> فتح النتائج في تبويب جديد';
                state.appendChild(a);
            }
            searchResults.appendChild(state);
        }
        async function runForumSearch(query) {
            const url = buildSearchUrl('forum', query);
            activeSearchUrl = url;
            const token = ++searchRequestToken;
            searchLoadedPages = new Set([url]);
            if (searchResults) {
                searchResults.setAttribute('aria-busy', 'true');
                searchResults.innerHTML = '<div class="nw-search-loading" aria-live="polite"><i class="fa-solid fa-circle-notch fa-spin"></i><span>جارٍ البحث داخل المنتدى وعرض كل النتائج المتاحة...</span></div>';
            }
            searchOverlay?.classList.add('nw-search-busy');
            try {
                const raw = await fetchForumHtml(url);
                if (token !== searchRequestToken || !searchOverlay.classList.contains('nw-search-open')) return;
                const doc = new DOMParser().parseFromString(raw, 'text/html');
                const html = extractSearchBody(doc, url);
                if (html) {
                    searchResults.innerHTML = html;
                    const resultsBox = searchResults.closest('.modal-search-box');
                    if (resultsBox) resultsBox.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                    renderSearchState('fa-solid fa-magnifying-glass', 'لم تظهر نتائج قابلة للعرض', 'لم تُرجع صفحة البحث عناوين موضوعات قابلة للاستخراج. جرّب عبارة أخرى أو افتح نتائج المنتدى الرسمية.', url);
                }
            } catch (_) {
                if (token !== searchRequestToken) return;
                renderSearchState('fa-solid fa-wifi', 'تعذر الاتصال بنتائج المنتدى', 'قد تمنع قيود الاتصال أو الحماية جلب صفحة النتائج. يمكنك فتح صفحة النتائج الرسمية مباشرة.', url);
            } finally {
                if (token === searchRequestToken && searchResults) searchResults.setAttribute('aria-busy', 'false');
                if (token === searchRequestToken) searchOverlay?.classList.remove('nw-search-busy');
            }
            if (searchExternal) { searchExternal.dataset.url = url; searchExternal.disabled = false; }
        }

        async function loadMoreForumSearch(button) {
            const url = safeForumUrl(button?.dataset?.nwSearchNext || '');
            if (!url || searchLoadedPages.has(url)) { button?.remove(); return; }
            const token = searchRequestToken;
            searchLoadedPages.add(url);
            button.disabled = true;
            button.classList.add('is-loading');
            button.setAttribute('aria-busy', 'true');
            const label = button.querySelector('span');
            if (label) label.textContent = 'جارٍ تحميل الصفحة التالية من النتائج...';
            try {
                const raw = await fetchForumHtml(url);
                if (token !== searchRequestToken || !searchOverlay?.classList.contains('nw-search-open')) return;
                const doc = new DOMParser().parseFromString(raw, 'text/html');
                const html = extractSearchBody(doc, url);
                const template = document.createElement('template');
                template.innerHTML = html || '';
                const fresh = template.content.querySelector('.nw-search-extracted');
                const current = searchResults?.querySelector('.nw-search-extracted');
                const currentList = current?.querySelector('.nw-search-results-list');
                const freshList = fresh?.querySelector('.nw-search-results-list');
                if (!current) { button.remove(); return; }
                if (!currentList) {
                    if (freshList && freshList.children.length) {
                        current.replaceWith(fresh);
                        const freshCount = fresh.querySelector('.nw-search-results-heading span');
                        if (freshCount) freshCount.textContent = 'إجمالي الموضوعات المعروضة: ' + freshList.querySelectorAll('.nw-search-result-card').length;
                        return;
                    }
                    const freshNext = fresh?.querySelector('[data-nw-search-next]');
                    const freshNextUrl = safeForumUrl(freshNext?.dataset?.nwSearchNext || '');
                    if (freshNextUrl && !searchLoadedPages.has(freshNextUrl)) button.replaceWith(freshNext);
                    else button.remove();
                    return;
                }

                const existing = new Set(Array.from(currentList.querySelectorAll('.nw-search-result-card')).map(card => card.dataset.nwSearchKey || card.querySelector('a[data-nw-search-topic]')?.href || ''));
                let appended = 0;
                Array.from(freshList?.children || []).forEach(card => {
                    const firstLink = card.querySelector('a[data-nw-search-topic]');
                    if (!firstLink) return;
                    const key = card.dataset.nwSearchKey || firstLink.href;
                    if (existing.has(key)) return;
                    existing.add(key);
                    currentList.appendChild(card);
                    appended++;
                });
                const previousCount = Number(current.dataset.totalResultCount || current.querySelectorAll('.nw-search-result-card').length);
                const total = previousCount + appended;
                current.dataset.totalResultCount = String(total);
                const countLabel = current.querySelector('.nw-search-results-heading span');
                if (countLabel) countLabel.textContent = 'إجمالي الموضوعات المعروضة: ' + total;

                const nextButton = fresh?.querySelector('[data-nw-search-next]');
                const nextUrl = safeForumUrl(nextButton?.dataset?.nwSearchNext || '');
                if (nextUrl && !searchLoadedPages.has(nextUrl)) {
                    button.replaceWith(nextButton);
                } else {
                    button.remove();
                }
                if (!appended && !nextUrl) {
                    const note = document.createElement('p');
                    note.className = 'nw-search-result-count';
                    note.textContent = 'لا توجد صفحات أخرى أو نتائج إضافية لهذا البحث.';
                    current.appendChild(note);
                }
            } catch (_) {
                searchLoadedPages.delete(url);
                button.disabled = false;
                button.classList.remove('is-loading');
                button.removeAttribute('aria-busy');
                const retryLabel = button.querySelector('span');
                if (retryLabel) retryLabel.textContent = 'تعذّر التحميل — اضغط لإعادة المحاولة';
            }
        }
        function runExternalSearch(engine, query) {
            const url = buildSearchUrl(engine, query);
            activeSearchUrl = url;
            if (searchExternal) { searchExternal.dataset.url = url; searchExternal.disabled = false; }
            renderSearchState('fa-solid fa-arrow-up-right-from-square', 'تم تجهيز البحث عبر ' + engine, 'يفتح هذا المحرك نتائجه في تبويب مستقل لأن مواقع البحث تمنع غالبًا تضمين صفحات النتائج داخل نافذة خارجية.', url);
            // Open immediately from the user's click to avoid popup blocking.
            window.open(url, '_blank', 'noopener,noreferrer');
        }
        function performSearch(query, engine) {
            query = String(query || '').replace(/\s+/g, ' ').trim();
            if (!query) {
                openSearchOverlay();
                renderSearchState('fa-solid fa-magnifying-glass', 'اكتب عبارة البحث أولاً', 'أدخل كلمة أو عبارة ثم اضغط زر البحث لعرض النتائج هنا.');
                document.getElementById('nwSearchQuery')?.focus();
                return;
            }
            currentSearchQuery = query;
            const q = document.getElementById('nwSearchQuery');
            if (q) q.value = query;
            if (searchInput) searchInput.value = query;
            openSearchOverlay();
            setSearchEngineActive(engine || 'forum');
            if (currentSearchEngine === 'forum') runForumSearch(query);
            else runExternalSearch(currentSearchEngine, query);
        }
        ensureSearchToolbar();
        // Capture search-submit before legacy scripts can open their own search overlays.
        document.addEventListener('submit', (event) => {
            const form = event.target;
            if (!form || !form.matches('.search-form')) return;
            event.preventDefault(); event.stopImmediatePropagation();
            performSearch(searchInput?.value || '', 'forum');
        }, true);
        // The search form submit event is the only trigger; this prevents duplicate requests.
        searchOverlay?.querySelector('#nwSearchQueryForm')?.addEventListener('submit', (event) => {
            event.preventDefault(); event.stopImmediatePropagation();
            performSearch(document.getElementById('nwSearchQuery')?.value || '', currentSearchEngine);
        });
        searchOverlay?.querySelector('.nw-search-engines')?.addEventListener('click', (event) => {
            const button = event.target.closest('[data-search-engine]');
            if (!button || !currentSearchQuery) return;
            event.preventDefault(); event.stopImmediatePropagation();
            setSearchEngineActive(button.dataset.searchEngine);
            if (currentSearchEngine === 'forum') runForumSearch(currentSearchQuery);
            else runExternalSearch(currentSearchEngine, currentSearchQuery);
        });
        searchClose?.addEventListener('click', (event) => { event.preventDefault(); event.stopImmediatePropagation(); closeSearchOverlay(); }, true);
        searchBack?.addEventListener('click', (event) => { event.preventDefault(); event.stopImmediatePropagation(); closeSearchReaderOrGoBack(); }, true);
        searchOverlay?.addEventListener('click', (event) => { if (event.target === searchOverlay) closeSearchOverlay(); });
        searchExternal?.addEventListener('click', (event) => {
            event.preventDefault();
            const url = searchExternal.dataset.url || buildSearchUrl(currentSearchEngine, currentSearchQuery);
            if (url) window.open(url, '_blank', 'noopener,noreferrer');
        });
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && searchOverlay?.classList.contains('nw-search-open')) closeSearchOverlay();
        });

        // Contact: extract only the official contact form into the isolated forum modal.
        async function openContactForm() {
            const url = FORUM_ORIGIN + '/contact';
            const token = ++modalRequestToken;
            modalBackState = null; backBtn.hidden = true;
            showModal('اتصل بإدارة نوسا البحر', 'نموذج التواصل الرسمي — اعرض الرسالة وأرسلها دون عناصر المنتدى الأخرى', url, 'form');
            frameWrap.hidden = false;
            try {
                const raw = await fetchForumHtml(url);
                if (token !== modalRequestToken) return;
                const doc = new DOMParser().parseFromString(raw, 'text/html');
                const contactHtml = extractContactBody(doc, url);
                if (contactHtml) {
                    modalCurrentPage = { url, title: 'اتصل بإدارة نوسا البحر', raw, content: contactHtml, kind: 'srcdoc', frameKind: 'contact' };
                    forumFrame.srcdoc = buildCleanFrameDoc(doc, contactHtml, url, 'contact');
                    hideStatus();
                    updateModalNavigationControls();
                } else {
                    setModalError('تعذر العثور على نموذج الاتصال داخل استجابة المنتدى. لم نعرض بقية الصفحة أو عناصرها.', url);
                }
            } catch (_) {
                if (token !== modalRequestToken) return;
                setModalError('تعذر تحميل نموذج الاتصال داخل النافذة. يمكنك فتح صفحة الاتصال الرسمية مباشرة.', url);
            }
        }
        document.querySelectorAll('.navbar a[href*="/contact"]').forEach((link) => {
            link.addEventListener('click', (event) => { event.preventDefault(); openContactForm(); });
        });

        // Shared feed API: the creative Atlas reuses exactly the same Forumotion parser and CORS fallbacks.
        window.NWForumFeedApi = { getFeedItems, parseFeedXml, parseRss2Json, forumOrigin: FORUM_ORIGIN };

        // Initialize live additions and keep slider arrows usable after feed refreshes.
        setActiveFeedButtons();
        loadLatestFeed();
    })();
    


/* ===== Nawasa enhancement layer: dynamic articles/blogs, section toggles and hover orbits ===== */
;(() => {
  'use strict';
  const NW_SECTION_DATA = {"articles":[{"title":"نوسا سفر\n                                    التاريخ المفقود","url":"https://nawasa-elbahr.yoo7.com/t13526-topic","category":"المكتبة الشاملة","description":"رحلة غامضة عبر الزمن لاكتشاف أسرار الحضارات المنسية...","image":"https://i.servimg.com/u/f27/20/26/76/31/3o10.jpg","alt":"نوسا سفر التاريخ","icon":"fa-solid fa-eye"},{"title":"كورس تعليم السي شارب","url":"https://nawasa-elbahr.yoo7.com/t12918-topic","category":"كورسات","description":"دورة شاملة لتعلم البرمجة من الصفر حتى الاحتراف","image":"https://redcdn.net/pubphoto/10/06/27/3_3_310x175.png","alt":"كورس سي شارب","icon":"fa-solid fa-code"},{"title":"إذاعات القرآن الكريم","url":"https://nawasa-elbahr.yoo7.com/h123-page","category":"الموقع الإسلامى","description":"القرآن الكريم مرتّلا بأصوات جميع الشيوخ","image":"https://i.servimg.com/u/f27/20/26/76/31/aaia_a10.png","alt":"ترتيل القرآن","icon":"fas fa-mosque"},{"title":"كنوز الأسرار\n                                    فى الصلاة","url":"https://quraan-nawasa.blogspot.com/","category":"دين","description":"تأملات روحانية في معاني الصلاة وأسرار الخشوع","image":"https://i.servimg.com/u/f65/13/97/93/74/aai_ae10.jpg","alt":"كنوز الأسرار","icon":"fa-solid fa-kaaba"},{"title":"مابال الناس\n                                    فى نوسا","url":"https://nawasa-elbahr.yoo7.com/t1765-topic","category":"أخبار نوسا","description":"تغطية خاصة لأحداث المجتمع وتفاعلات الأعضاء...","image":"https://i.servimg.com/u/f27/20/26/76/31/unname19.jpg","alt":"مابال الناس","icon":"fa-solid fa-users"},{"title":"أوزوريس\n                                    يتساءل عن نوسا","url":"https://nawasa-elbahr.yoo7.com/t13428-topic","category":"تاريخ","description":"حوار تخيلي يجمع بين الأسطورة والواقع في أرض النيل...","image":"https://i.servimg.com/u/f65/13/97/93/74/43386910.jpg","alt":"أوزوريس","icon":"fa-solid fa-scroll"}],"blogs":[{"title":"شرح\n                                    الكتلة النسبيىة","url":"https://nawasa-elbahr.yoo7.com/p1054185-شرح-الكتلة-النسبيىة-وتوضيح-كيف-تحصل-الأجسام-على-كتلتها","category":"علوم","description":"دراسة فيزيائية معمقة حول مفهوم الكتلة النسبية في ضوء النظرية\n                                النسبية.","image":"https://redcdn.net/pubphoto/10/54/18/5_1_640x360.jpg","alt":"الكتلة النسبية","icon":"fa-solid fa-atom"},{"title":"التباديل\n                                    والتوافيق","url":"https://nawasa-elbahr.yoo7.com/p1049074-شرح-التباديل-والتوافيق-فى-نظرية-الاحتمالات","category":"رياضيات","description":"دليل شامل لفهم قواعد التباديل والتوافيق وتطبيقاتها في علم\n                                الاحتمالات.","image":"https://redcdn.net/pubphoto/10/49/07/4_3_310x175.jpg","alt":"التباديل والتوافيق","icon":"fa-solid fa-calculator"},{"title":"صمت\n                                    من\n                                    أجل غزّة","url":"https://nawasa-elbahr.yoo7.com/p1048283-صمت-من-أجل-غزّة-نص-محمود-درويش","category":"أدب","description":"قراءات في نص الشاعر الكبير محمود درويش وتصويره للمقاومة والصمود.","image":"https://redcdn.net/pubphoto/10/48/28/3_1_310x175.jpg","alt":"محمود درويش","icon":"fa-solid fa-feather"},{"title":"أقوال\n                                    إميل سيوران","url":"https://nawasa-elbahr.yoo7.com/p1048081-اقتباسات-وأقوال-إميل-سيوران-إيميل-سيوران-رجل-اللإنجابِيَّة-والانتحار","category":"فلسفة","description":"جولة في فكر الفيلسوف الروماني إميل سيوران ومواقفه من الوجود والعدم.","image":"https://redcdn.net/pubphoto/10/48/08/1_1_310x175.jpg","alt":"إميل سيوران","icon":"fa-solid fa-brain"},{"title":"التصالح\n                                    مع الموت","url":"https://nawasa-elbahr.yoo7.com/p1039638-كيف-نتصالح-مع-الموت-ونتقبل-فكرة-الموت-لنعيش-حياة-أفضل","category":"تنمية","description":"مقالات تتناول الجوانب النفسية والروحية لتقبل فكرة الرحيل والرحمة.","image":"https://redcdn.net/pubphoto/10/39/63/8_1_310x175.jpg","alt":"الموت","icon":"fa-solid fa-heart"},{"title":"الصرع\n                                    والمس الشيطانى","url":"https://nawasa-elbahr.yoo7.com/p1026009-علاج-الصرع-والمس-الشيطانى-العلاج-الطبى-والعلاج-القرآنى","category":"طب","description":"دراسة تجمع بين التفسير الطبي للصرع ووجهة النظر الدينية في العلاج.","image":"https://redcdn.net/pubphoto/10/26/00/9_1_310x175.jpg","alt":"الصرع","icon":"fa-solid fa-stethoscope"},{"title":"الفيروسات\n                                    والبكتريا","url":"https://nawasa-elbahr.yoo7.com/p1025570-الفرق-بين-الفيروسات-والبكتريا","category":"طب","description":"توضيح الفروقات العلمية الأساسية بين الفيروسات والبكتريا وكيفية\n                                العلاج.","image":"https://redcdn.net/pubphoto/10/25/57/0_1_310x175.jpg","alt":"الفيروسات","icon":"fa-solid fa-virus"},{"title":"شعر\n                                    أمجد ناصر","url":"https://nawasa-elbahr.yoo7.com/p1006432-شعر-أمجد-ناصر-قصائد-جديدة-لأمجد-ناصر","category":"شعر","description":"مجموعة مختارة من أحدث قصائد الشاعر أمجد ناصر وتجلياته اللغوية.","image":"https://redcdn.net/pubphoto/10/06/43/2_1_310x175.jpg","alt":"أمجد ناصر","icon":"fa-solid fa-feather-pointed"},{"title":"كورس\n                                    تعليم السى شارب","url":"https://nawasa-elbahr.yoo7.com/p1006273-كورس-تعليم-السى-شارب-كامل-تعلم-لغة-برمجة-سي-شارب-c","category":"برمجيات","description":"دورة برمجية متكاملة لتعلم لغة C# من الأساسيات وحتى التطبيقات\n                                المتقدمة.","image":"https://redcdn.net/pubphoto/10/06/27/3_3_310x175.png","alt":"سى شارب","icon":"fa-solid fa-code"},{"title":"برنامج\n                                    MAGIX Photostory","url":"https://nawasa-elbahr.yoo7.com/p1002946-تحميل-برنامج-magix-photostory-deluxe-نسخة-أصلية-كاملة-بالكراك-والسيريال","category":"تقنية","description":"أداة احترافية لتحويل الصور إلى فيديوهات وأفلام بجودة عالية وسهولة.","image":"https://redcdn.net/pubphoto/10/02/94/6_1_310x175.png","alt":"برامج","icon":"fa-solid fa-laptop-code"},{"title":"تحميل\n                                    فيلم\n                                    Snatched 2017","url":"https://nawasa-elbahr.yoo7.com/p1002720-تحميل-فيلم-snatched-2017","category":"سينما","description":"فيلم كوميدي ممتع يحكي مغامرة تقلب موازين رحلة سياحية بشكل غير متوقع.","image":"https://redcdn.net/pubphoto/10/02/72/0_1_310x175.jpg","alt":"أفلام","icon":"fa-solid fa-film"},{"title":"لا\n                                    أريد لهذه القصيدة أن تنتهي","url":"https://nawasa-elbahr.yoo7.com/p1001287-لا-أريد-لهذى-القصيدة-أن-تنتهى-pdf-محمود-درويش","category":"أدب","description":"تحميل وقراءة ديوان الشاعر محمود درويش الأخير الذي صدر بعد رحيله.","image":"https://redcdn.net/pubphoto/10/01/28/7_1_310x175.jpg","alt":"محمود درويش","icon":"fa-solid fa-file-pdf"},{"title":"كورس\n                                    Effortless English","url":"https://nawasa-elbahr.yoo7.com/p1001283-تحميل-كورسeffortless-english-2017-كامل","category":"تعليم","description":"تحميل أقوى كورس لتعلم اللغة الإنجليزية بأسلوب سهل ومبسط للمبتدئين.","image":"https://redcdn.net/pubphoto/10/01/28/3_1_310x175.png","alt":"English Course","icon":"fa-solid fa-language"},{"title":"ديوان نزار\n                                    قباني","url":"https://nawasa-elbahr.yoo7.com/p1001281-جميع-قصائد-نزار-قبانى","category":"شعر","description":"موسوعة شاملة تضم جميع قصائد شاعر الحب والمرأة نزار قباني.","image":"https://redcdn.net/pubphoto/10/01/28/1_1_310x175.jpg","alt":"نزار قباني","icon":"fa-solid fa-feather-pointed"},{"title":"القمر\n                                    وتغيرات المزاج","url":"https://nawasa-elbahr.yoo7.com/p1000897-علاقة-القمر-بتغيّرات-مزاجنا","category":"علم نفس","description":"دراسة حول تأثير مراحل القمر على الحالة المزاجية والسلوك البشري.","image":"https://redcdn.net/pubphoto/10/00/89/7_1_310x175.jpg","alt":"القمر والمزاج","icon":"fa-solid fa-moon"},{"title":"ظاهرة\n                                    الباريدوليا","url":"https://nawasa-elbahr.yoo7.com/p1000894-الباريدوليا-pareidolia","category":"علوم","description":"لماذا نرى وجوهاً في الأشياء الجامدة؟ تفسير علمي لهذه الظاهرة\n                                المحيرة.","image":"https://redcdn.net/pubphoto/10/00/89/4_2_310x175.jpg","alt":"الباريدوليا","icon":"fa-solid fa-eye"},{"title":"الجهد\n                                    والتيار الكهربائي","url":"https://nawasa-elbahr.yoo7.com/p1000891-الفرق-بين-فرق-الجهد-وشدة-التيار-الكهربائى","category":"تقنية","description":"شرح مبسط للفروقات بين فرق الجهد وشدة التيار في الدوائر الكهربائية.","image":"https://redcdn.net/pubphoto/10/00/89/1_1_310x175.jpg","alt":"كهرباء","icon":"fa-solid fa-bolt"},{"title":"المنشورات العامة للإدارة","url":"https://nawasa-elbahr.yoo7.com/publi","category":"المنشورات","description":"تابع أحدث المنشورات الرسمية والتعميمات الخاصة بمنتديات نوسا البحر.","image":"https://i.servimg.com/u/f65/13/97/93/74/aaoco_10.png","alt":"المنشورات العامة","icon":"fa-solid fa-star"}]};
  const NW_GALLERY_DATA = [{"title":"حسن بلم","description":"أناقة تعكس قوة الشخصية","image":"https://i.servimg.com/u/f27/20/26/76/31/unname22.jpg","alt":"حسن بلم","url":"https://nawasa-elbahr.yoo7.com/h83-page"},{"title":"رؤية مستقبلية","description":"نظرة ثاقبة نحو الأفق","image":"https://i.servimg.com/u/f27/20/26/76/31/unname21.jpg","alt":"حسن بلم- رؤية","url":"https://nawasa-elbahr.yoo7.com/h83-page"},{"title":"سفر التاريخ","description":"صفحات من الماضي العريق","image":"https://i.servimg.com/u/f27/20/26/76/31/3o10.jpg","alt":"نوسا البحر - التاريخ","url":"https://nawasa-elbahr.yoo7.com/h121-page"},{"title":"ريادة وأعمال","description":"التميز في عالم الأعمال","image":"https://i.servimg.com/u/f27/20/26/76/31/unname19.jpg","alt":"حسن بلم","url":"https://nawasa-elbahr.yoo7.com/h83-page"},{"title":"سليمنج كورسيه","description":"أفضل مشد لنحت الجسم","image":"https://i.servimg.com/u/f27/20/26/76/31/unname24.jpg","alt":"سليمنج كورسيه","url":"https://nawasa-elbahr.yoo7.com/h127-page"},{"title":"الجمال والأناقة","description":"كوني متألقة دائماً","image":"https://i.servimg.com/u/f27/20/26/76/31/unname23.jpg","alt":"الجمال والأناقة","url":"https://nawasa-elbahr.yoo7.com/h127-page"},{"title":"أحدث الموديلات","description":"تشكيلة مميزة وعصرية","image":"https://i.servimg.com/u/f65/13/97/93/74/32712510.jpg","alt":"أحدث الموديلات","url":"https://nawasa-elbahr.yoo7.com/h127-page"}];

  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  function renderEditorialSection(name) {
    const section = document.querySelector('[data-nw-js-section="' + name + '"]');
    const target = section?.querySelector('[data-nw-section-target="' + name + '"]');
    const items = NW_SECTION_DATA[name] || [];
    if (!target || target.dataset.rendered === 'true') return;
    target.innerHTML = items.map((item, index) => `
      <article class="article-card fade-in nw-js-editorial-card" style="--nw-card-order:${index}">
        <div class="article-img">
          <img src="${esc(item.image)}" alt="${esc(item.alt || item.title)}" loading="lazy" decoding="async">
          <span class="article-overlay-icon"><i class="${esc(item.icon || 'fa-solid fa-book-open')}"></i></span>
        </div>
        <div class="article-content">
          <span class="article-category">${esc(item.category)}</span>
          <h3 class="article-title"><a href="${esc(item.url)}">${esc(item.title)}</a></h3>
          <p class="article-desc">${esc(item.description)}</p>
        </div>
      </article>`).join('');
    target.dataset.rendered = 'true';
  }
  renderEditorialSection('articles');

  // Build the full Latest Blogs section from JavaScript; the HTML file only keeps its mount point.
  function mountBlogsSection() {
    const section = document.getElementById('blogs');
    if (!section) return;
    section.innerHTML = `
      <div class="container">
        <div class="section-header fade-in visible">
          <h2 class="section-title"><i class="fa-solid fa-pen-to-square" style="color:var(--accent);margin-left:10px;"></i> آخر المدونات</h2>
          <div class="title-line"></div>
          <p class="nw-generated-section-intro">مختارات من أحدث تدوينات ومقالات نوسا البحر</p>
        </div>
        <div class="grid-articles nw-js-article-grid" data-nw-section-target="blogs"></div>
      </div>`;
  }

  // Build Creative Gallery structure and slides from a JavaScript data array.
  function mountGallerySection() {
    const section = document.getElementById('gallery');
    if (!section || section.dataset.nwMounted === '1') return;
    section.dataset.nwMounted = '1';
    const slides = NW_GALLERY_DATA.map((item, index) => `
      <div class="gallery-item" data-gallery-index="${index}">
        <div class="gallery-frame">
          <a href="${esc(item.url)}" aria-label="فتح ${esc(item.title)}">
            <img src="${esc(item.image)}" alt="${esc(item.alt || item.title)}" loading="lazy" decoding="async">
          </a>
          <div class="gallery-overlay">
            <a href="${esc(item.url)}"><h3>${esc(item.title)}</h3></a>
            <p>${esc(item.description)}</p>
          </div>
        </div>
      </div>`).join('');
    section.innerHTML = `
      <div class="container">
        <div class="section-header fade-in visible">
          <h2 class="section-title"><i class="fa-solid fa-palette" style="color:var(--accent);margin-left:10px;"></i> معرض الإبداع</h2>
          <div class="title-line"></div>
          <p class="nw-generated-section-intro">لمسات فنية تعكس رقي المنتدى</p>
        </div>
        <div class="gallery-container-3d fade-in visible">
          <button class="gallery-nav-btn prev" id="galleryPrev" type="button" aria-label="الصورة السابقة" title="السابق"><i class="ri-arrow-right-s-line"></i></button>
          <button class="gallery-nav-btn next" id="galleryNext" type="button" aria-label="الصورة التالية" title="التالي"><i class="ri-arrow-left-s-line"></i></button>
          <div class="gallery-viewport"><div class="gallery-track" id="galleryTrack">${slides}</div></div>
        </div>
      </div>`;
  }

  // The album shell, including navigation and the new recent-images switch, is also generated by JS.
  function mountAlbumSection() {
    const section = document.getElementById('latestImages');
    if (!section || section.dataset.nwMounted === '1') return;
    section.dataset.nwMounted = '1';
    section.innerHTML = `
      <div class="solitaire-bg-pattern" aria-hidden="true"></div>
      <div class="container">
        <div class="section-header fade-in visible">
          <h2 class="section-title"><i class="fa-solid fa-images" style="color:var(--accent);margin-left:10px;"></i> ألبوم صور نوسا البحر</h2>
          <div class="title-line"></div>
          <p class="nw-generated-section-intro">رحلة بصرية في عالم الإبداع والجمال</p>
        </div>
        <div class="solitaire-container">
          <div class="solitaire-deck-area fade-in visible">
            <i class="fa-solid fa-hand-pointer hand-cursor" id="handData" aria-hidden="true"></i>
            <div id="solitaireDeck" class="solitaire-deck-mount"></div>
          </div>
          <div class="solitaire-info fade-in visible">
            <div class="info-content-wrapper" id="solitaireInfoContent"></div>
            <div class="info-nav-container nw-album-controls">
              <button class="nav-btn-3d" id="solitaireNext" type="button" title="التالي" aria-label="الصورة التالية"><i class="fa-solid fa-arrow-right"></i></button>
              <button class="nav-btn-3d" id="solitairePrev" type="button" title="السابق" aria-label="الصورة السابقة"><i class="fa-solid fa-arrow-left"></i></button>
              <a class="btn-3d-creative nw-album-latest-toggle" id="nwAlbumLatestToggle" href="https://nawasa-elbahr.yoo7.com/images" target="_blank" rel="noopener noreferrer" title="فتح أحدث الصور المضافة في منتدى نوسا البحر">
                <span>أحدث الصور</span><i class="fa-solid fa-images" aria-hidden="true"></i>
              </a>
            </div>
            <p class="nw-album-source-status" id="nwAlbumSourceStatus" aria-live="polite">الألبوم الأصلي من نوسا البحر</p>
          </div>
        </div>
      </div>`;
  }

  mountBlogsSection();
  renderEditorialSection('blogs');
  mountGallerySection();
  mountAlbumSection();

  // Build a small 3D expand/collapse control next to every real section heading.
  function initSectionToggles() {
    const sections = document.querySelectorAll('section.section, section.ads-section');
    sections.forEach((section, index) => {
      const header = section.querySelector(':scope > .container > .section-header, :scope > .section-header, :scope > .container > .clinic-header, :scope > .clinic-header, :scope > .cinema-header, :scope > .container > .cinema-header, :scope > .container > .section-header-title, :scope > .section-header-title');
      const title = header?.querySelector('.section-title, .clinic-section-title, .cinema-section-title, h2, span');
      if (!header || !title || header.querySelector('.nw-section-toggle')) return;
      const control = document.createElement('button');
      const targetId = section.id || ('nw-collapsible-section-' + index);
      if (!section.id) section.id = targetId;
      control.className = 'nw-section-toggle';
      control.type = 'button';
      control.setAttribute('aria-controls', targetId + '-content');
      control.setAttribute('aria-expanded', 'true');
      control.setAttribute('aria-label', 'إخفاء قسم ' + title.textContent.trim());
      control.title = 'إظهار / إخفاء القسم';
      control.innerHTML = '<i class="fa-solid fa-eye" aria-hidden="true"></i>';
      const wrapper = document.createElement('div');
      wrapper.className = 'nw-section-heading-row';
      const decorativeIcon = header.querySelector('.title-art-icon');
      const firstTitleNode = decorativeIcon || title;
      firstTitleNode.parentNode.insertBefore(wrapper, firstTitleNode);
      if (decorativeIcon) wrapper.appendChild(decorativeIcon);
      wrapper.append(title, control);
      const contentParent = header.parentElement;
      if (!contentParent) return;
      const contentNodes = Array.from(contentParent.children).filter((node) => node !== header && !node.classList.contains('nw-section-collapsible-shell'));
      if (contentNodes.length) {
        const shell = document.createElement('div');
        shell.className = 'nw-section-collapsible-shell';
        shell.id = targetId + '-content';
        shell.setAttribute('aria-hidden', 'false');
        contentNodes[0].before(shell);
        contentNodes.forEach(node => shell.appendChild(node));
        control.setAttribute('aria-controls', shell.id);
      }
      control.addEventListener('click', () => {
        const shell = contentParent.querySelector(':scope > .nw-section-collapsible-shell');
        if (!shell) return;
        const collapsed = section.classList.toggle('nw-section-collapsed');
        control.setAttribute('aria-expanded', String(!collapsed));
        control.setAttribute('aria-label', (collapsed ? 'إظهار قسم ' : 'إخفاء قسم ') + title.textContent.trim());
        const icon = control.querySelector('i');
        if (icon) icon.className = collapsed ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye';
        if (collapsed) {
          shell.style.visibility = 'visible';
          shell.style.height = shell.scrollHeight + 'px';
          shell.style.opacity = '1';
          shell.style.transform = 'perspective(1000px) rotateX(0deg) scaleY(1)';
          shell.getBoundingClientRect();
          requestAnimationFrame(() => {
            shell.style.height = '0px';
            shell.style.opacity = '0';
            shell.style.transform = 'perspective(1000px) rotateX(-9deg) scaleY(.97)';
            shell.style.pointerEvents = 'none';
            shell.setAttribute('aria-hidden', 'true');
          });
        } else {
          shell.style.visibility = 'visible';
          shell.style.pointerEvents = 'auto';
          shell.setAttribute('aria-hidden', 'false');
          shell.style.height = '0px';
          shell.style.opacity = '0';
          shell.style.transform = 'perspective(1000px) rotateX(9deg) scaleY(.97)';
          shell.getBoundingClientRect();
          requestAnimationFrame(() => {
            shell.style.height = shell.scrollHeight + 'px';
            shell.style.opacity = '1';
            shell.style.transform = 'perspective(1000px) rotateX(0deg) scaleY(1)';
          });
        }
      });
      const shell = contentParent.querySelector(':scope > .nw-section-collapsible-shell');
      shell?.addEventListener('transitionend', (event) => {
        if (event.propertyName !== 'height') return;
        if (!section.classList.contains('nw-section-collapsed')) shell.style.height = 'auto';
      });
    });
  }
  initSectionToggles();

  // Search for all section headers, including JS-mounted category / clinic sections added later.
  if ('MutationObserver' in window) {
    let queued = false;
    const observer = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; initSectionToggles(); });
    });
    observer.observe(document.body, { childList: true, subtree: true });
    setTimeout(() => observer.disconnect(), 12000);
  }

  // No decorative keyword labels are attached to RSS / Atom. Forum categories are rendered as planets instead.
  document.querySelectorAll('.nw-feed-format-btn .nw-feed-button-orbit').forEach(node => node.remove());
})();

})();


/* ===== Original script block: nwFinalPolishAndAdvancedCalculator ===== */
(() => {
  'use strict';

  // Arrange the heading, RSS/Atom controls and forum sections in one light-weight orbital stage.
  function setupLatestFeedTitle() {
    const section = document.querySelector('.latest-posts');
    const header = section?.querySelector('.section-header');
    const toolbar = header?.querySelector('.nw-feed-toolbar');
    const headingRow = header?.querySelector('.nw-section-heading-row');
    const format = toolbar?.querySelector('.nw-feed-format') || header?.querySelector('.nw-feed-format');
    const categoryDock = toolbar?.querySelector('.nw-feed-category-dock') || header?.querySelector('.nw-feed-category-dock');
    const current = toolbar?.querySelector('.nw-feed-current') || header?.querySelector('.nw-feed-current');
    if (!section || !header || !headingRow || !format || !categoryDock) return;

    let stage = header.querySelector('.nw-feed-solar-stage');
    if (!stage) {
      stage = document.createElement('div');
      stage.className = 'nw-feed-solar-stage';
      stage.setAttribute('aria-label', 'مدارات أقسام منتدى نوسا البحر');
      stage.innerHTML = `
        <div class="nw-feed-solar-backdrop" aria-hidden="true">
          <span class="nw-feed-solar-ring ring-one"></span>
          <span class="nw-feed-solar-ring ring-two"></span>
          <span class="nw-feed-solar-ring ring-three"></span>
          <span class="nw-feed-solar-star star-one">✦</span>
          <span class="nw-feed-solar-star star-two">✧</span>
          <span class="nw-feed-solar-star star-three">۞</span>
          <span class="nw-feed-solar-star star-four">٭</span>
          <span class="nw-feed-solar-star star-five">✶</span>
        </div>
        <div class="nw-feed-solar-panel-backdrop" aria-hidden="true"></div>
        <div class="nw-feed-solar-core"></div>`;
      const titleLine = header.querySelector('.title-line');
      header.insertBefore(stage, titleLine || null);
    }
    const core = stage.querySelector('.nw-feed-solar-core');
    const backdrop = stage.querySelector('.nw-feed-solar-backdrop');
    if (headingRow.parentElement !== core) core.appendChild(headingRow);
    if (format.parentElement !== core) core.appendChild(format);
    if (current && current.parentElement !== core) core.appendChild(current);
    if (categoryDock.parentElement !== stage) stage.appendChild(categoryDock);
    if (toolbar && toolbar !== stage && !toolbar.querySelector('.nw-feed-format, .nw-feed-category-dock, .nw-feed-current')) toolbar.remove();
    if (toolbar && !toolbar.contains(format) && toolbar.parentElement) toolbar.remove();

    // Give the title its own subtle orbit rings; no keyword ribbons are added.
    if (backdrop && !backdrop.dataset.decorated) {
      backdrop.dataset.decorated = '1';
      backdrop.setAttribute('aria-hidden', 'true');
    }
    section.classList.add('nw-feed-planets-ready');
    positionAtlasPlanets();
    initOrbitDrag(stage);
    startPlanetOrbitAnimation(stage);
  }

  let nwManualOrbitAngle = 0;
  let nwPlanetOrbitPhase = 0;
  function applyManualOrbitAngle(stage) {
    const list = stage?.querySelector('#nwFeedCategoryList');
    if (!list) return;
    const width = list.clientWidth || stage.clientWidth || 320;
    const height = list.clientHeight || stage.clientHeight || 148;
    const expanded = stage.closest('.latest-posts')?.classList.contains('nw-feed-planets-open');
    const buttons = Array.from(list.querySelectorAll('.nw-orbit-planet'));
    buttons.forEach(button => {
      const ring = Number(button.dataset.nwOrbitRing || 0);
      const index = Number(button.dataset.nwOrbitIndex || 0);
      const count = Math.max(1, Number(button.dataset.nwOrbitCount || 1));
      const rx = Number(button.dataset.nwOrbitRx || 0);
      const ry = Number(button.dataset.nwOrbitRy || 0);
      const direction = ring === 1 ? -1 : 1;
      const baseAngle = Number(button.dataset.nwOrbitBaseAngle || ((index / count) * Math.PI * 2));
      const phase = baseAngle + nwPlanetOrbitPhase * direction + (nwManualOrbitAngle * Math.PI / 180);
      const x = width / 2 + Math.cos(phase) * rx;
      const y = height / 2 + Math.sin(phase) * ry;
      button.style.setProperty('left', x.toFixed(2) + 'px', 'important');
      button.style.setProperty('top', y.toFixed(2) + 'px', 'important');
      button.style.setProperty('transform-origin', '50% 50%', 'important');
      button.style.setProperty('--nw-planet-depth', (Math.sin(phase) * (expanded ? 12 : 4)).toFixed(1) + 'px');
    });
  }

  function startPlanetOrbitAnimation(stage) {
    if (!stage || stage.dataset.nwPlanetAnimationBound === '1') return;
    stage.dataset.nwPlanetAnimationBound = '1';
    let raf = 0;
    let lastTime = 0;
    let inView = !('IntersectionObserver' in window);
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const stop = () => { if (raf) cancelAnimationFrame(raf); raf = 0; lastTime = 0; };
    const frame = time => {
      raf = 0;
      if (!stage.isConnected || document.hidden || !inView || reduced) return;
      const delta = lastTime ? Math.min(34, time - lastTime) : 16;
      lastTime = time;
      const open = stage.closest('.latest-posts')?.classList.contains('nw-feed-planets-open');
      // Pause orbital motion while a pointer rests on a planet so the hit target stays still for clicking.
      if (!open && !stage.classList.contains('is-planet-hovering')) {
        nwPlanetOrbitPhase = (nwPlanetOrbitPhase + delta * (open ? 0.00034 : 0.00012)) % (Math.PI * 2);
        applyManualOrbitAngle(stage);
      }
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (!raf && inView && !document.hidden && !reduced) { lastTime = 0; raf = requestAnimationFrame(frame); } };
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        inView = entries.some(entry => entry.isIntersecting);
        if (inView) start(); else stop();
      }, { rootMargin: '100px 0px' });
      observer.observe(stage);
    } else start();
    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else start(); });
    stage.addEventListener('transitionend', () => applyManualOrbitAngle(stage));
    applyManualOrbitAngle(stage);
  }

  function initOrbitDrag(stage) {
    if (!stage || stage.dataset.nwManualDragBound === '1') return;
    stage.dataset.nwManualDragBound = '1';
    stage.style.touchAction = 'pan-y';
    const list = stage.querySelector('#nwFeedCategoryList');
    if (!list) return;
    let drag = null;
    let suppressClickUntil = 0;
    // Freeze the planet coordinates while the pointer is inside the stage so a click cannot chase a moving target.
    stage.addEventListener('pointerenter', () => stage.classList.add('is-planet-hovering'), { passive: true });
    stage.addEventListener('pointerleave', () => stage.classList.remove('is-planet-hovering'), { passive: true });
    if (stage.dataset.nwPlanetClickProxy !== '1') {
      stage.dataset.nwPlanetClickProxy = '1';
      let forwardingPlanetClick = false;
      stage.addEventListener('click', event => {
        if (forwardingPlanetClick || event.target.closest('.nw-section-toggle')) return;
        // If a planet visually crosses an RSS/Atom control, prioritize the control at that exact point.
        const feedControl = Array.from(stage.querySelectorAll('.nw-feed-format-btn')).find(control => {
          const rect = control.getBoundingClientRect();
          return event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
        });
        if (feedControl && !event.target.closest('.nw-feed-format-btn')) {
          event.preventDefault(); event.stopPropagation(); event.stopImmediatePropagation();
          forwardingPlanetClick = true; feedControl.click(); forwardingPlanetClick = false;
          return;
        }
        if (event.target.closest('.nw-feed-format-btn')) return;
        const visibleButton = event.target.closest('.nw-orbit-planet');
        const buttons = Array.from(list.querySelectorAll('.nw-orbit-planet'));
        let nearest = null;
        let nearestDistance = Infinity;
        buttons.forEach(button => {
          const rect = button.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const distance = Math.hypot(event.clientX - cx, event.clientY - cy);
          if (distance < nearestDistance) { nearestDistance = distance; nearest = button; }
        });
        if (!nearest || nearest === visibleButton || nearestDistance > Math.max(18, nearest.getBoundingClientRect().width * .72)) return;
        // In the compact elliptical layout two 3D planets can visually overlap. Forward to the nearest center.
        event.preventDefault(); event.stopPropagation(); event.stopImmediatePropagation();
        forwardingPlanetClick = true;
        nearest.click();
        forwardingPlanetClick = false;
      }, true);
    }

    const pointerDown = event => {
      if (event.isPrimary === false) return;
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      if (event.target.closest('.nw-feed-solar-core,.nw-feed-format-btn,.nw-section-toggle')) return;
      drag = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        lastX: event.clientX,
        axis: '',
        moved: false
      };
    };
    const pointerMove = event => {
      if (!drag || event.pointerId !== drag.pointerId) return;
      const dx = event.clientX - drag.startX;
      const dy = event.clientY - drag.startY;
      if (!drag.axis && Math.hypot(dx, dy) >= 6) {
        drag.axis = Math.abs(dx) > Math.abs(dy) * 1.15 ? 'x' : 'y';
      }
      if (drag.axis === 'y') { drag = null; return; }
      if (drag.axis !== 'x') return;
      event.preventDefault();
      const delta = event.clientX - drag.lastX;
      drag.lastX = event.clientX;
      drag.moved = true;
      nwManualOrbitAngle = (nwManualOrbitAngle + delta * 0.52) % 360;
      stage.classList.add('is-dragging');
      applyManualOrbitAngle(stage);
    };
    const pointerUp = event => {
      if (!drag || (event && event.pointerId !== drag.pointerId)) return;
      if (drag.moved) suppressClickUntil = Date.now() + 360;
      drag = null;
      stage.classList.remove('is-dragging');
    };

    stage.addEventListener('pointerdown', pointerDown, { passive: true });
    window.addEventListener('pointermove', pointerMove, { passive: false });
    window.addEventListener('pointerup', pointerUp, { passive: true });
    window.addEventListener('pointercancel', pointerUp, { passive: true });
    window.addEventListener('blur', () => { drag = null; stage.classList.remove('is-dragging', 'is-planet-hovering'); });
    // Pause the orbit when a pointer reaches a planet so it remains easy to select.
    list.addEventListener('pointerover', event => {
      if (event.target.closest('.nw-orbit-planet')) stage.classList.add('is-planet-hovering');
    }, { passive: true });
    list.addEventListener('pointerout', event => {
      if (event.target.closest('.nw-orbit-planet') && !event.relatedTarget?.closest?.('.nw-orbit-planet')) {
        stage.classList.remove('is-planet-hovering');
      }
    }, { passive: true });
    list.addEventListener('click', event => {
      if (Date.now() < suppressClickUntil) {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
      }
    }, true);
  }

  function positionAtlasPlanets() {
    const list = document.getElementById('nwFeedCategoryList');
    const stage = list?.closest('.nw-feed-solar-stage');
    if (!list || !stage) return;
    const buttons = Array.from(list.querySelectorAll('[data-forum-id]'));
    if (!buttons.length) return;
    buttons.forEach((button, index) => {
      if (button.dataset.nwPlanetOrder === undefined) button.dataset.nwPlanetOrder = String(index);
    });
    buttons.sort((a, b) => Number(a.dataset.nwPlanetOrder) - Number(b.dataset.nwPlanetOrder));

    const stageRect = stage.getBoundingClientRect();
    const width = Math.max(280, stageRect.width || stage.clientWidth || 320);
    // Use the actual visible stage height; the former 220px floor pushed the orbit
    // layer below the compact heading panel on mobile.
    const height = Math.max(120, stageRect.height || stage.clientHeight || 148);

    // The legacy category dock inherited a zero-sized absolute containing block in some browsers.
    // Pin its measured pixel box to the actual solar-stage size before placing any planets.
    const dock = list.parentElement;
    if (dock) {
      dock.style.setProperty('position', 'absolute', 'important');
      // The legacy dock carried a perspective translateZ transform which shifted the planets
      // outside the heading panel on narrow screens. The orbit itself supplies all 3D depth.
      dock.style.setProperty('transform', 'none', 'important');
      dock.style.setProperty('transform-origin', '50% 50%', 'important');
      // Clear its legacy grid-area; otherwise CSS Grid gives the absolute dock the old "categories" row.
      dock.style.setProperty('grid-area', 'auto', 'important');
      dock.style.setProperty('grid-row', 'auto', 'important');
      dock.style.setProperty('grid-column', 'auto', 'important');
      dock.style.setProperty('left', '0px', 'important');
      dock.style.setProperty('top', '0px', 'important');
      dock.style.setProperty('right', 'auto', 'important');
      dock.style.setProperty('bottom', 'auto', 'important');
      dock.style.setProperty('width', width + 'px', 'important');
      dock.style.setProperty('height', height + 'px', 'important');
      dock.style.setProperty('min-width', width + 'px', 'important');
      dock.style.setProperty('min-height', height + 'px', 'important');
    }
    list.style.setProperty('position', 'absolute', 'important');
    list.style.setProperty('transform', 'none', 'important');
    list.style.setProperty('transform-origin', '50% 50%', 'important');
    list.style.setProperty('left', '0px', 'important');
    list.style.setProperty('top', '0px', 'important');
    list.style.setProperty('right', 'auto', 'important');
    list.style.setProperty('bottom', 'auto', 'important');
    list.style.setProperty('width', width + 'px', 'important');
    list.style.setProperty('height', height + 'px', 'important');
    list.style.setProperty('min-width', width + 'px', 'important');
    list.style.setProperty('min-height', height + 'px', 'important');

    const core = stage.querySelector('.nw-feed-solar-core');
    const coreRect = core?.getBoundingClientRect();
    const coreWidth = Math.max(280, coreRect?.width || Math.min(width, 430));
    const coreHeight = Math.max(104, coreRect?.height || 132);
    const ringSpecs = [
      // Wide, shallow orbital paths keep planets around the title instead of crossing its text/buttons.
      { radiusX: Math.min(coreWidth * 0.44, width * 0.42, 280), radiusY: Math.min(coreHeight * 0.48, height * 0.38, 66), duration: 84, reverse: false, arcOffset: 0 },
      { radiusX: Math.min(coreWidth * 0.34, width * 0.33, 218), radiusY: Math.min(coreHeight * 0.48, height * 0.38, 66), duration: 68, reverse: true, arcOffset: 0.142 }
    ];
    // Distribute the planets by equal ellipse arc length rather than equal angles.
    // This keeps the planets evenly spaced around the flatter orbital paths.
    const getEvenEllipseAngles = (radiusX, radiusY, count, offset = 0) => {
      const samples = 720;
      const cumulative = new Float64Array(samples + 1);
      let previousSpeed = Math.hypot(0, radiusY);
      for (let i = 1; i <= samples; i++) {
        const theta = (i / samples) * Math.PI * 2;
        const speed = Math.hypot(radiusX * Math.sin(theta), radiusY * Math.cos(theta));
        cumulative[i] = cumulative[i - 1] + (previousSpeed + speed) * 0.5 * (Math.PI * 2 / samples);
        previousSpeed = speed;
      }
      const total = cumulative[samples];
      const result = [];
      for (let i = 0; i < count; i++) {
        const target = (((i + offset) / count) * total) % total;
        let low = 0, high = samples;
        while (low < high) {
          const mid = (low + high) >> 1;
          if (cumulative[mid] < target) low = mid + 1; else high = mid;
        }
        const hi = Math.max(1, low), lo = hi - 1;
        const span = cumulative[hi] - cumulative[lo] || 1;
        const mix = (target - cumulative[lo]) / span;
        result.push(((lo + mix) / samples) * Math.PI * 2);
      }
      return result;
    };
    const groups = [buttons.filter((_, i) => i % 2 === 0), buttons.filter((_, i) => i % 2 === 1)];
    let tracks = Array.from(list.querySelectorAll(':scope > .nw-planet-orbit-track'));

    // Create orbit wrappers only once. Rebuilding them on each MutationObserver pass
    // would continually retrigger the observer and make the page unresponsive.
    if (tracks.length !== 2) {
      tracks.forEach(track => track.remove());
      tracks = ringSpecs.map((spec, ringIndex) => {
        const track = document.createElement('div');
        track.className = 'nw-planet-orbit-track ' + (ringIndex === 1 ? 'is-inner' : 'is-outer');
        track.setAttribute('aria-label', ringIndex === 1 ? 'المدار الداخلي لأقسام المنتدى' : 'المدار الخارجي لأقسام المنتدى');
        track.style.setProperty('--nw-orbit-duration', spec.duration + 's');
        track.style.setProperty('right', 'auto', 'important');
        track.style.setProperty('bottom', 'auto', 'important');
        track.style.setProperty('left', '50%', 'important');
        track.style.setProperty('top', '50%', 'important');
        if (spec.reverse) track.style.animationDirection = 'reverse';
        list.appendChild(track);
        return track;
      });
    }

    groups.forEach((group, ringIndex) => {
      const spec = ringSpecs[ringIndex];
      const track = tracks[ringIndex];
      track.style.setProperty('position', 'absolute', 'important');
      // Use a full-size orbit layer so every planet is positioned around the true center of the title frame.
      track.style.setProperty('left', '0px', 'important');
      track.style.setProperty('top', '0px', 'important');
      track.style.setProperty('right', 'auto', 'important');
      track.style.setProperty('bottom', 'auto', 'important');
      track.style.setProperty('width', width + 'px', 'important');
      track.style.setProperty('height', height + 'px', 'important');
      track.style.setProperty('transform-origin', '50% 50%', 'important');
      track.style.setProperty('transform', 'none', 'important');
      track.style.setProperty('animation', 'none', 'important');
      const baseAngles = getEvenEllipseAngles(spec.radiusX, spec.radiusY, group.length, spec.arcOffset || 0);
      track.style.setProperty('--nw-ring-width', (spec.radiusX * 2) + 'px');
      track.style.setProperty('--nw-ring-height', (spec.radiusY * 2) + 'px');
      group.forEach((button, index) => {
        if (button.parentElement !== track) track.appendChild(button);
        button.dataset.nwOrbitBaseAngle = String(baseAngles[index] ?? ((index / Math.max(1, group.length)) * Math.PI * 2));
        let face = button.querySelector('.nw-planet-face');
        if (!face) {
          face = document.createElement('span');
          face.className = 'nw-planet-face';
          const icon = button.querySelector('i');
          const label = button.querySelector('span');
          if (icon) face.appendChild(icon);
          if (label) {
            label.classList.add('nw-planet-label');
            face.appendChild(label);
          }
          button.replaceChildren(face);
        }
        const label = face.querySelector('.nw-planet-label');
        const name = label?.textContent?.trim() || 'قسم المنتدى';
        let counter = face.querySelector('.nw-planet-counter');
        if (!counter) {
          counter = document.createElement('span');
          counter.className = 'nw-planet-counter';
          while (face.firstChild) counter.appendChild(face.firstChild);
          face.appendChild(counter);
        }
        button.classList.add('nw-orbit-planet');
        button.title = name;
        button.setAttribute('aria-label', 'عرض موضوعات ' + name);
        button.dataset.nwOrbitRing = String(ringIndex);
        button.dataset.nwOrbitIndex = String(index);
        button.dataset.nwOrbitCount = String(group.length);
        button.dataset.nwOrbitRx = String(spec.radiusX);
        button.dataset.nwOrbitRy = String(spec.radiusY);
        button.style.setProperty('left', '50%', 'important');
        button.style.setProperty('top', '50%', 'important');
        counter.style.setProperty('--nw-counter-duration', spec.duration + 's');
        counter.classList.toggle('counter-forward', spec.reverse);
      });
    });
    applyManualOrbitAngle(stage);
  }

  let planetResizeFrame = 0;
  window.addEventListener('resize', () => {
    if (planetResizeFrame) cancelAnimationFrame(planetResizeFrame);
    planetResizeFrame = requestAnimationFrame(() => {
      planetResizeFrame = 0;
      positionAtlasPlanets();
    });
  }, { passive: true });


  // The surface renderers are on-demand and bounded to a small grid to avoid continuous GPU / CPU work.
  const calc = {
    degrees: true,
    expr: null,
    math: null,
    last2d: false,
    last3d: false
  };
  const byId = id => document.getElementById(id);
  const toNumber = id => Number(byId(id)?.value);
  const finite = n => Number.isFinite(n);
  const fmt = n => finite(n) ? Number(n.toPrecision(10)).toLocaleString('en-US', {maximumFractionDigits:8}) : 'غير معرّف';

  function makeMathScope() {
    const rad = value => calc.degrees ? value * Math.PI / 180 : value;
    const fromRad = value => calc.degrees ? value * 180 / Math.PI : value;
    return {
      PI: Math.PI, E: Math.E,
      sin: v => Math.sin(rad(v)), cos: v => Math.cos(rad(v)), tan: v => Math.tan(rad(v)),
      asin: v => fromRad(Math.asin(v)), acos: v => fromRad(Math.acos(v)), atan: v => fromRad(Math.atan(v)),
      sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh,
      sqrt: Math.sqrt, abs: Math.abs, ln: Math.log, log: Math.log10, exp: Math.exp,
      floor: Math.floor, ceil: Math.ceil, round: Math.round, sign: Math.sign,
      min: Math.min, max: Math.max, pow: Math.pow, hypot: Math.hypot,
      atan2: (y,x) => fromRad(Math.atan2(y,x))
    };
  }

  function compileExpression(source) {
    let expression = String(source || '').trim().toLowerCase()
      .replace(/[٠-٩]/g, d => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
      .replace(/٫/g,'.').replace(/×/g,'*').replace(/÷/g,'/').replace(/π/g,'pi').replace(/√/g,'sqrt');
    if (!expression) throw new Error('أدخل تعبيرًا رياضيًا أولًا.');
    if (!/^[0-9a-z_+\-*/%^().,\s]*$/.test(expression)) throw new Error('توجد رموز غير مدعومة في التعبير.');
    const identifiers = expression.match(/[a-z_]+/g) || [];
    const allowed = new Set(['x','y','pi','e','sin','cos','tan','asin','acos','atan','sinh','cosh','tanh','sqrt','abs','ln','log','exp','floor','ceil','round','sign','min','max','pow','hypot','atan2']);
    const bad = identifiers.find(token => !allowed.has(token));
    if (bad) throw new Error('الدالة أو الرمز غير مدعوم: ' + bad);
    expression = expression.replace(/\^/g,'**');
    expression = expression.replace(/\b(pi|e|sin|cos|tan|asin|acos|atan|sinh|cosh|tanh|sqrt|abs|ln|log|exp|floor|ceil|round|sign|min|max|pow|hypot|atan2)\b/g, (_, token) => token === 'pi' ? 'M.PI' : token === 'e' ? 'M.E' : 'M.' + token);
    try {
      // Expressions are constrained to arithmetic and an explicit Math allow-list before compilation.
      return new Function('x','y','M','"use strict"; return (' + expression + ');');
    } catch (_) { throw new Error('تعذر فهم التعبير. راجع الأقواس وعلامات العمليات.'); }
  }

  function evaluate(source, x=0, y=0) {
    if (!calc.expr || calc.lastSource !== source) {
      calc.expr = compileExpression(source);
      calc.lastSource = source;
    }
    const value = calc.expr(Number(x), Number(y), calc.math);
    if (typeof value !== 'number' || !Number.isFinite(value)) return NaN;
    return value;
  }

  function showCalcError(outputId, error) {
    const out = byId(outputId);
    if (out) out.textContent = error?.message || 'تعذر حساب التعبير.';
  }

  function selectCalcTab(name) {
    document.querySelectorAll('#nwAdvancedCalc [data-adv-tab]').forEach(btn => {
      const active = btn.dataset.advTab === name;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('#nwAdvancedCalc [data-adv-panel]').forEach(panel => {
      const active = panel.dataset.advPanel === name;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
    if (name === 'graph2d' && !calc.last2d) draw2D();
    if (name === 'graph3d' && !calc.last3d) draw3D();
  }

  function drawGrid(ctx, width, height, xMin, xMax, yMin, yMax) {
    ctx.clearRect(0,0,width,height);
    ctx.fillStyle = '#071b2d'; ctx.fillRect(0,0,width,height);
    const px = x => (x-xMin)/(xMax-xMin)*width;
    const py = y => height-(y-yMin)/(yMax-yMin)*height;
    ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(159,194,224,.12)';
    for (let x=Math.ceil(xMin); x<=xMax; x++) { ctx.beginPath(); ctx.moveTo(px(x),0); ctx.lineTo(px(x),height); ctx.stroke(); }
    for (let y=Math.ceil(yMin); y<=yMax; y++) { ctx.beginPath(); ctx.moveTo(0,py(y)); ctx.lineTo(width,py(y)); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(190,225,250,.72)'; ctx.lineWidth = 1.5;
    if (xMin<=0 && xMax>=0) { ctx.beginPath(); ctx.moveTo(px(0),0); ctx.lineTo(px(0),height); ctx.stroke(); }
    if (yMin<=0 && yMax>=0) { ctx.beginPath(); ctx.moveTo(0,py(0)); ctx.lineTo(width,py(0)); ctx.stroke(); }
    return {px,py};
  }

  function setupCanvas(canvas) {
    if (!canvas) throw new Error('تعذر العثور على مساحة الرسم.');
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = Math.max(320, Math.round(rect.width * ratio));
    const height = Math.max(220, Math.round(rect.height * ratio));
    canvas.width = width; canvas.height = height;
    const ctx = canvas.getContext('2d', {alpha:false});
    return {ctx,width,height};
  }

  function draw2D() {
    const canvas = byId('nwAdvGraph2D'); if (!canvas) return;
    try {
      const {ctx,width,height} = setupCanvas(canvas);
      const xMin = toNumber('nwAdvXMin'), xMax = toNumber('nwAdvXMax');
      if (!finite(xMin) || !finite(xMax) || xMin>=xMax) throw new Error('تحقق من نطاق x.');
      const yMin = -10, yMax = 10;
      const {px,py} = drawGrid(ctx,width,height,xMin,xMax,yMin,yMax);
      const expression = byId('nwAdvGraphExpr').value;
      calc.expr = null;
      ctx.beginPath(); ctx.lineWidth = 2.4; ctx.strokeStyle = '#55d995'; ctx.shadowColor = 'rgba(60,220,145,.38)'; ctx.shadowBlur = 7;
      let started = false, lastY = null;
      const steps = Math.min(1600, Math.max(500,Math.floor(width)));
      for (let i=0;i<=steps;i++) {
        const x=xMin+(xMax-xMin)*i/steps;
        let y; try { y=evaluate(expression,x,0); } catch(e) { throw e; }
        if (!finite(y) || Math.abs(y)>1e5) { started=false; lastY=null; continue; }
        const screenY=py(y);
        if (!started || (lastY!==null && Math.abs(screenY-lastY)>height*.75)) { ctx.moveTo(px(x),screenY); started=true; }
        else ctx.lineTo(px(x),screenY);
        lastY=screenY;
      }
      ctx.stroke(); ctx.shadowBlur=0;
      ctx.fillStyle='#d8f8e8';ctx.font='12px Cairo, sans-serif';ctx.fillText('y = '+expression,12,20);
      calc.last2d=true;
    } catch(error) { showCalcError('nwAdvResult',error); }
  }

  function draw3D() {
    const canvas = byId('nwAdvGraph3D'); if (!canvas) return;
    try {
      const {ctx,width,height} = setupCanvas(canvas);
      ctx.fillStyle='#071b2d';ctx.fillRect(0,0,width,height);
      const expression=byId('nwAdvSurfaceExpr').value;
      const range=Math.max(1,Math.min(12,toNumber('nwAdvSurfaceRange')||5));
      calc.expr=null;
      const N=18, vals=[]; let maxZ=1;
      for(let j=0;j<=N;j++){vals[j]=[];for(let i=0;i<=N;i++){
        const x=-range+2*range*i/N, y=-range+2*range*j/N;
        let z; try{z=evaluate(expression,x,y)}catch(e){throw e;}
        if(!finite(z))z=0; z=Math.max(-30,Math.min(30,z)); vals[j][i]=z; maxZ=Math.max(maxZ,Math.abs(z));
      }}
      const scale=Math.min(width/(range*3.15),height/(range*2.1));
      const project=(i,j)=>{
        const x=-range+2*range*i/N, y=-range+2*range*j/N, z=vals[j][i];
        return {x:width*.5+(x-y)*scale*.55,y:height*.52+(x+y)*scale*.22-z/maxZ*height*.31};
      };
      for(let j=0;j<=N;j++){
        ctx.beginPath();
        for(let i=0;i<=N;i++){const p=project(i,j);if(i===0)ctx.moveTo(p.x,p.y);else ctx.lineTo(p.x,p.y);}
        const z=vals[j].reduce((a,b)=>a+b,0)/(N+1);ctx.strokeStyle=`hsla(${145+Math.max(-1,Math.min(1,z/maxZ))*70},78%,${48+Math.min(12,Math.abs(z/maxZ)*12)}%,.82)`;ctx.lineWidth=1.15;ctx.stroke();
      }
      for(let i=0;i<=N;i++){
        ctx.beginPath();
        for(let j=0;j<=N;j++){const p=project(i,j);if(j===0)ctx.moveTo(p.x,p.y);else ctx.lineTo(p.x,p.y);}
        ctx.strokeStyle='rgba(120,190,240,.5)';ctx.lineWidth=.85;ctx.stroke();
      }
      ctx.fillStyle='#dcfce7';ctx.font='12px Cairo, sans-serif';ctx.fillText('z = '+expression,12,20);
      calc.last3d=true;
    } catch(error) { showCalcError('nwAdvSolveResult',error); }
  }

  function solveEquation() {
    const raw=String(byId('nwAdvEquation')?.value||'').trim();
    let expression=raw;
    const eq=raw.split('=');
    if(eq.length===2) expression='('+eq[0]+')-('+eq[1]+')';
    else if(eq.length>2){showCalcError('nwAdvSolveResult',new Error('استخدم علامة مساواة واحدة فقط.'));return;}
    const min=toNumber('nwAdvSolveMin'),max=toNumber('nwAdvSolveMax');
    if(!finite(min)||!finite(max)||min>=max){showCalcError('nwAdvSolveResult',new Error('نطاق الحل غير صالح.'));return;}
    try{
      calc.expr=null;const f=x=>evaluate(expression,x,0);const roots=[];const steps=900;let x0=min,y0=f(x0);
      for(let i=1;i<=steps;i++){
        const x1=min+(max-min)*i/steps,y1=f(x1);
        if(finite(y0)&&Math.abs(y0)<1e-7)roots.push(x0);
        if(finite(y0)&&finite(y1)&&y0*y1<0){let a=x0,b=x1,fa=y0;for(let k=0;k<55;k++){const mid=(a+b)/2,fm=f(mid);if(!finite(fm))break;if(Math.abs(fm)<1e-12){a=b=mid;break;}if(fa*fm<=0)b=mid;else{a=mid;fa=fm;}}roots.push((a+b)/2);}
        x0=x1;y0=y1;
      }
      if(finite(y0)&&Math.abs(y0)<1e-7)roots.push(x0);
      const unique=roots.filter((v,i,a)=>a.findIndex(w=>Math.abs(w-v)<1e-4)===i).sort((a,b)=>a-b);
      const out=byId('nwAdvSolveResult');
      if(out)out.innerHTML=unique.length?'<b>الجذور الحقيقية التقريبية:</b><br>'+unique.map((r,i)=>`س${i+1} = <bdi dir="ltr">${fmt(r)}</bdi>`).join('　·　'):'لم تُكتشف جذور حقيقية داخل النطاق المحدد. قد تحتاج المعادلات ذات الجذور المكررة إلى نطاق أدق.';
    }catch(error){showCalcError('nwAdvSolveResult',error);}
  }

  const geoDefinitions={
    circle:{title:'دائرة',fields:[['r','نصف القطر',3]],calc:v=>({ 'المساحة':Math.PI*v.r*v.r,'المحيط':2*Math.PI*v.r})},
    square:{title:'مربع',fields:[['a','طول الضلع',4]],calc:v=>({'المساحة':v.a*v.a,'المحيط':4*v.a})},
    rectangle:{title:'مستطيل',fields:[['a','الطول',5],['b','العرض',3]],calc:v=>({'المساحة':v.a*v.b,'المحيط':2*(v.a+v.b)})},
    triangle:{title:'مثلث',fields:[['a','الضلع الأول',3],['b','الضلع الثاني',4],['c','الضلع الثالث',5]],calc:v=>{const p=(v.a+v.b+v.c)/2;if(v.a+v.b<=v.c||v.a+v.c<=v.b||v.b+v.c<=v.a)throw Error('الأضلاع لا تكوّن مثلثًا صحيحًا.');return {'المساحة (هيرون)':Math.sqrt(p*(p-v.a)*(p-v.b)*(p-v.c)),'المحيط':2*p};}},
    parallelogram:{title:'متوازي أضلاع',fields:[['a','القاعدة',5],['h','الارتفاع',3],['b','الضلع الجانبي',4]],calc:v=>({'المساحة':v.a*v.h,'المحيط':2*(v.a+v.b)})},
    trapezoid:{title:'شبه منحرف',fields:[['a','القاعدة الكبرى',6],['b','القاعدة الصغرى',3],['c','الضلع الثالث',3],['d','الضلع الرابع',4],['h','الارتفاع',2.5]],calc:v=>({'المساحة':(v.a+v.b)*v.h/2,'المحيط':v.a+v.b+v.c+v.d})},
    ellipse:{title:'قطع ناقص',fields:[['a','نصف المحور الأكبر',5],['b','نصف المحور الأصغر',3]],calc:v=>({'المساحة':Math.PI*v.a*v.b,'المحيط (تقريبي)':Math.PI*(3*(v.a+v.b)-Math.sqrt((3*v.a+v.b)*(v.a+3*v.b)))})},
    polygon:{title:'مضلع منتظم',fields:[['n','عدد الأضلاع',6],['r','نصف قطر الدائرة المحيطة',3]],calc:v=>{if(v.n<3||v.n>200||Math.floor(v.n)!==v.n)throw Error('عدد الأضلاع يجب أن يكون عددًا صحيحًا بين 3 و200.');return {'المساحة':v.n*v.r*v.r*Math.sin(Math.PI*2/v.n)/2,'المحيط':2*v.n*v.r*Math.sin(Math.PI/v.n)};}},
    sphere:{title:'كرة',fields:[['r','نصف القطر',3]],calc:v=>({'الحجم':4*Math.PI*v.r**3/3,'مساحة السطح':4*Math.PI*v.r*v.r})},
    cube:{title:'مكعب',fields:[['a','طول الحرف',3]],calc:v=>({'الحجم':v.a**3,'مساحة السطح':6*v.a*v.a})},
    cuboid:{title:'متوازي مستطيلات',fields:[['a','الطول',4],['b','العرض',3],['c','الارتفاع',2]],calc:v=>({'الحجم':v.a*v.b*v.c,'مساحة السطح':2*(v.a*v.b+v.a*v.c+v.b*v.c)})},
    cylinder:{title:'أسطوانة',fields:[['r','نصف القطر',2],['h','الارتفاع',5]],calc:v=>({'الحجم':Math.PI*v.r*v.r*v.h,'مساحة السطح الكلية':2*Math.PI*v.r*(v.r+v.h)})},
    cone:{title:'مخروط',fields:[['r','نصف القطر',2],['h','الارتفاع',5]],calc:v=>{const l=Math.hypot(v.r,v.h);return {'الحجم':Math.PI*v.r*v.r*v.h/3,'مساحة السطح الكلية':Math.PI*v.r*(v.r+l),'طول الراسم':l};}},
    pyramid:{title:'هرم رباعي',fields:[['a','طول ضلع القاعدة',4],['h','الارتفاع',5]],calc:v=>{const l=Math.hypot(v.h,v.a/2);return {'الحجم':v.a*v.a*v.h/3,'مساحة السطح الكلية':v.a*v.a+2*v.a*l,'ارتفاع الوجه الجانبي':l};}},
    prism:{title:'منشور ثلاثي',fields:[['a','ضلع القاعدة الأول',3],['b','ضلع القاعدة الثاني',4],['c','ضلع القاعدة الثالث',5],['h','طول المنشور',7]],calc:v=>{const p=(v.a+v.b+v.c)/2;if(v.a+v.b<=v.c||v.a+v.c<=v.b||v.b+v.c<=v.a)throw Error('أضلاع قاعدة المنشور لا تكوّن مثلثًا.');const area=Math.sqrt(p*(p-v.a)*(p-v.b)*(p-v.c));return {'الحجم':area*v.h,'مساحة السطح الكلية':2*area+2*p*v.h};}},
    ellipsoid:{title:'قطع ناقص ثلاثي الأبعاد',fields:[['a','نصف المحور الأول',3],['b','نصف المحور الثاني',2],['c','نصف المحور الثالث',1.5]],calc:v=>{const p=1.6075;const surface=4*Math.PI*Math.pow((Math.pow(v.a*v.b,p)+Math.pow(v.a*v.c,p)+Math.pow(v.b*v.c,p))/3,1/p);return {'الحجم':4*Math.PI*v.a*v.b*v.c/3,'مساحة السطح (تقريبية)':surface};}}
  };

  function renderGeoFields() {
    const select=byId('nwAdvGeoShape'), target=byId('nwAdvGeoFields');
    if(!select||!target)return;
    const def=geoDefinitions[select.value];if(!def)return;
    target.innerHTML=def.fields.map(([key,label,value])=>`<label>${label}<input type="number" step="any" min="0" data-geo-field="${key}" value="${value}"/></label>`).join('');
    const result=byId('nwAdvGeoResult');if(result)result.textContent='أدخل الأبعاد ثم اضغط احسب الخصائص الهندسية.';
  }
  function calculateGeometry() {
    const key=byId('nwAdvGeoShape')?.value,def=geoDefinitions[key];if(!def)return;
    try{
      const values={};def.fields.forEach(([name])=>{const value=Number(byId('nwAdvGeoFields')?.querySelector(`[data-geo-field="${name}"]`)?.value);if(!finite(value)||value<=0)throw Error('أدخل قيمة موجبة وصحيحة لكل بُعد.');values[name]=value;});
      const results=def.calc(values);const output=byId('nwAdvGeoResult');
      if(output)output.innerHTML='<b>'+def.title+'</b><br>'+Object.entries(results).map(([k,v])=>`${k}: <bdi dir="ltr">${fmt(v)}</bdi>`).join('<br>');
    }catch(error){showCalcError('nwAdvGeoResult',error);}
  }

  function initAdvancedCalculator() {
    const root=byId('nwAdvancedCalc');if(!root||root.dataset.initialized==='1')return;
    root.dataset.initialized='1';calc.math=makeMathScope();
    renderGeoFields();
    root.addEventListener('click',event=>{
      const tab=event.target.closest('[data-adv-tab]');if(tab){selectCalcTab(tab.dataset.advTab);return;}
      const button=event.target.closest('button');if(!button)return;
      if(button.dataset.advInsert){const input=byId('nwAdvExpression');const start=input.selectionStart??input.value.length,end=input.selectionEnd??input.value.length;input.value=input.value.slice(0,start)+button.dataset.advInsert+input.value.slice(end);input.focus();input.setSelectionRange(start+button.dataset.advInsert.length,start+button.dataset.advInsert.length);return;}
      const command=button.dataset.advCommand;
      if(command==='evaluate'){
        try{calc.expr=null;const val=evaluate(byId('nwAdvExpression').value,0,0);byId('nwAdvResult').textContent='النتيجة: '+fmt(val);}
        catch(error){showCalcError('nwAdvResult',error);}return;
      }
      if(command==='clear'){byId('nwAdvExpression').value='';byId('nwAdvResult').textContent='النتيجة: —';return;}
      if(command==='backspace'){const input=byId('nwAdvExpression');const a=input.selectionStart??input.value.length,b=input.selectionEnd??input.value.length;if(a!==b)input.value=input.value.slice(0,a)+input.value.slice(b);else input.value=input.value.slice(0,Math.max(0,a-1))+input.value.slice(b);input.focus();return;}
      if(command==='plot2d'){calc.expr=null;draw2D();return;}
      if(command==='plot3d'){calc.expr=null;draw3D();return;}
      if(command==='solve'){solveEquation();return;}
      if(command==='geometry'){calculateGeometry();return;}
      if(command==='back'){if(typeof window.showMainGrid==='function')window.showMainGrid();return;}
    });
    byId('nwAdvAngle')?.addEventListener('click',event=>{calc.degrees=!calc.degrees;const button=event.currentTarget;button.textContent=calc.degrees?'درجات DEG':'راديان RAD';button.classList.toggle('is-on',calc.degrees);button.setAttribute('aria-pressed',String(calc.degrees));calc.math=makeMathScope();calc.expr=null;});
    byId('nwAdvExpression')?.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();root.querySelector('[data-adv-command="evaluate"]').click();}});
    byId('nwAdvGeoShape')?.addEventListener('change',renderGeoFields);
    byId('nwAdvEquation')?.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();solveEquation();}});
  }

  // Ensure the calculator is initialized after its JS-generated modal template is mounted.
  const boot=()=>{setupLatestFeedTitle();initAdvancedCalculator();};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
  // Watch only for the calculator template being mounted. The orbital header is
  // initialized once at boot, not on every unrelated page mutation.
  const calcRootNow = byId('nwAdvancedCalc');
  if (!calcRootNow || calcRootNow.dataset.initialized !== '1') {
    const observer = new MutationObserver(() => {
      const root = byId('nwAdvancedCalc');
      if (!root || root.dataset.initialized === '1') return;
      initAdvancedCalculator();
      if (root.dataset.initialized === '1') observer.disconnect();
    });
    observer.observe(document.body,{childList:true,subtree:true});
    setTimeout(()=>observer.disconnect(),15000);
  }
})();


/* ===== Original script block: nwRequestedPreviewOrbitAndSearchFix ===== */
(() => {
  'use strict';

  function initArticleOrbit() {
    const header = document.querySelector('#articles .section-header');
    if (!header || header.querySelector('.nw-article-orbit-stage')) return;
    const stage = document.createElement('div');
    stage.className = 'nw-article-orbit-stage';
    stage.setAttribute('aria-hidden', 'true');
    stage.innerHTML = `
      <div class="nw-article-orbit-plane">
        <span class="nw-article-orbit-ring"></span>
        <span class="nw-article-orbit-ring ring-inner"></span>
        <span class="nw-article-orbit-sun"><i class="fa-solid fa-sun"></i></span>
        <span class="nw-article-orbit-track" style="--orbit-duration:17s;--orbit-delay:-4s;--orbit-radius:128px"><span class="nw-article-orbit-planet"><b class="nw-article-orbit-word">معرفة</b></span></span>
        <span class="nw-article-orbit-track" style="--orbit-duration:23s;--orbit-delay:-10s;--orbit-radius:215px"><span class="nw-article-orbit-planet"><b class="nw-article-orbit-word">ثقافة</b></span></span>
        <span class="nw-article-orbit-track" style="--orbit-duration:29s;--orbit-delay:-16s;--orbit-radius:94px"><span class="nw-article-orbit-planet"><b class="nw-article-orbit-word">علوم</b></span></span>
        <span class="nw-article-orbit-track" style="--orbit-duration:21s;--orbit-delay:-7s;--orbit-radius:260px"><span class="nw-article-orbit-planet"><b class="nw-article-orbit-word">إبداع</b></span></span>
      </div>`;
    header.prepend(stage);
  }

  function initSearchModalControls() {
    const overlay = document.getElementById('searchModal');
    const closeButton = document.getElementById('closeSearchBtn');
    if (!overlay || overlay.dataset.nwClosePolish === 'true') return;
    overlay.dataset.nwClosePolish = 'true';
    closeButton?.setAttribute('aria-label', 'إغلاق نافذة البحث');
    closeButton?.setAttribute('type', 'button');

    // A capture-phase close handler prevents legacy delegated handlers from swallowing the close action.
    overlay.addEventListener('click', (event) => {
      const close = event.target.closest?.('#closeSearchBtn');
      if (close) {
        event.preventDefault();
        event.stopPropagation();
        if (typeof window.closeSearchOverlay === 'function') window.closeSearchOverlay();
        overlay.classList.remove('active', 'nw-search-open', 'nw-search-busy');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('nw-search-modal-open');
        const anotherOpen = document.querySelector('.nw-forum-modal.is-open,.utilities-modal.active');
        document.body.classList.toggle('nw-modal-lock', !!anotherOpen);
        return;
      }
      if (event.target === overlay) {
        if (typeof window.closeSearchOverlay === 'function') window.closeSearchOverlay();
        overlay.classList.remove('active', 'nw-search-open', 'nw-search-busy');
      }
    }, true);

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && overlay.classList.contains('nw-search-open')) {
        if (typeof window.closeSearchOverlay === 'function') window.closeSearchOverlay();
      }
    }, true);
  }

  function init() {
    initArticleOrbit();
    initSearchModalControls();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();


/* ===== Original script block: nwCreativeAtlasController ===== */
(() => {
  'use strict';
  const ORIGIN = 'https://nawasa-elbahr.yoo7.com';
  const mount = document.getElementById('nwCreativeAtlas');
  if (!mount || mount.dataset.initialized === '1') return;
  mount.dataset.initialized = '1';

  const $ = id => document.getElementById(id);
  const searchInput = $('nwAtlasSearchInput');
  const searchForm = $('nwAtlasSearchForm');
  const clearButton = $('nwAtlasClear');
  const results = $('nwAtlasResults');
  const count = $('nwAtlasCount');
  const categoryBox = $('nwAtlasCategories');
  const categoryTrigger = $('nwAtlasCategoryTrigger');
  const categoryTriggerText = $('nwAtlasCategoryTriggerText');
  const yearsBox = $('nwAtlasYears');
  const loadMore = $('nwAtlasLoadMore');
  const label = $('nwAtlasResultsLabel');
  const globe = $('nwAtlasGlobe');
  const globeLegend = $('nwAtlasGlobeLegend');
  const keywordOrbit = $('nwAtlasKeywordOrbit');
  const globeTooltip = $('nwAtlasNodeTooltip');
  const starMap = $('nwAtlasStarMap');
  const starTooltip = $('nwAtlasStarTooltip');
  const chart = $('nwAtlasCategoryChart');
  if (!searchInput || !searchForm || !results || !categoryBox || !yearsBox || !loadMore) return;

  results.addEventListener('click', event => {
    const link = event.target.closest('a[data-forum-topic-link]');
    if (!link) return;
    const url = safeTopicUrl(link.href || link.getAttribute('href'));
    if (!url || typeof window.openForumTopic !== 'function') return;
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
    window.openForumTopic(url, (link.textContent || '').replace(/\s+/g, ' ').trim() || 'موضوع من نتائج الأطلس', null, {source:'search'});
  }, true);

  let allItems = [];
  let searchItems = null;
  let categoryFilter = 'all';
  let yearFilter = 'all';
  let searchTerm = '';
  let visibleCount = 12;
  let requestToken = 0;
  let remoteSearchToken = 0;
  let remoteSearchNextUrl = '';
  const remoteSearchVisited = new Set();
  let remoteSearchLoading = false;
  let searchTimer = 0;
  const categoryCache = new Map();
  const categoryLoading = new Map();
  let lastVisualItems = [];
  let globeYaw = 0, globePitch = 0, starYaw = 0;
  let chartOffset = 0, chartVisibleBars = [], allCategoryBars = [];
  let globeFrame = 0, starFrame = 0;

  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const clean = value => String(value || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  const safeTopicUrl = raw => {
    try {
      const u = new URL(raw, ORIGIN);
      if (!/^https?:$/.test(u.protocol) || u.hostname !== 'nawasa-elbahr.yoo7.com') return '';
      const pathOK = /\/(?:t|p)\d+/i.test(u.pathname) || (/viewtopic/i.test(u.pathname) && (u.searchParams.has('t') || u.searchParams.has('p') || u.searchParams.has('topic_id')));
      if (!pathOK) return '';
      u.protocol = 'https:';
      return u.href;
    } catch (_) { return ''; }
  };
  const parseForumDate = raw => {
    const value = clean(raw || '');
    const dmy = value.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{2,4})$/);
    if (dmy) {
      const day = Number(dmy[1]), month = Number(dmy[2]) - 1;
      let year = Number(dmy[3]);
      if (year < 100) year += year >= 70 ? 1900 : 2000;
      const parsed = new Date(year, month, day);
      if (parsed.getFullYear() === year && parsed.getMonth() === month && parsed.getDate() === day) return parsed;
    }
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  };
  const yearOf = item => {
    const d = parseForumDate(item.date);
    return d ? String(d.getFullYear()) : '';
  };
  const dateText = item => {
    if (!item.date) return 'تاريخ غير محدد';
    const d = parseForumDate(item.date);
    if (!d) return clean(item.date).slice(0, 36);
    try { return new Intl.DateTimeFormat('ar-EG', {dateStyle:'medium'}).format(d); }
    catch (_) { return d.toLocaleDateString(); }
  };
  const hash = text => {
    let h = 2166136261;
    for (const ch of String(text || '')) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
    return h >>> 0;
  };

  function collectForumCategories() {
    const found = new Map();
    document.querySelectorAll('#nwFeedCategoryList [data-forum-id], .grid-categories-expanded a.cat-card-creative').forEach(node => {
      let id = node.dataset.forumId || '';
      let href = node.getAttribute('href') || '';
      if (!id && href) id = (href.match(/\/f(\d+)(?:-|\/|\?|$)/i) || [])[1] || '';
      if (!id || id === 'all' || found.has(String(id))) return;
      let name = node.querySelector('.nw-planet-label,h3,.dir-title')?.textContent || node.textContent || '';
      name = clean(name).replace(/RSS|ATOM/gi, '').trim() || ('قسم ' + id);
      let url = ORIGIN + '/f' + id;
      if (href) { try { url = new URL(href, ORIGIN).href; } catch (_) {} }
      found.set(String(id), {id:String(id), name, url});
    });
    return Array.from(found.values());
  }
  let forumCategories = collectForumCategories();

  function showStatus(message, error = false) {
    results.setAttribute('aria-busy', 'false');
    results.innerHTML = `<div class="nw-atlas-status"><i class="fa-solid ${error ? 'fa-triangle-exclamation' : 'fa-circle-notch fa-spin'}"></i><span>${esc(message)}</span>${error ? '<button type="button" id="nwAtlasRetry">إعادة المحاولة</button>' : ''}</div>`;
    $('nwAtlasRetry')?.addEventListener('click', () => loadInitialForumFeed());
    loadMore.hidden = true;
  }

  function makeFacetButton(text, id, total, active) {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.atlasCategory = id;
    b.classList.toggle('is-active', !!active);
    const span = document.createElement('span');
    span.textContent = text;
    const small = document.createElement('small');
    small.textContent = id === 'all' ? String(total) : 'RSS';
    b.append(span, small);
    return b;
  }

  function updateCategoryTrigger(id = categoryFilter) {
    if (!categoryTriggerText) return;
    const selected = forumCategories.find(cat => cat.id === id);
    categoryTriggerText.textContent = selected ? selected.name : 'كل أقسام المنتدى';
  }

  function renderFacets() {
    const source = searchItems || allItems;
    const years = new Map();
    source.forEach(item => { const year = yearOf(item); if (year) years.set(year, (years.get(year) || 0) + 1); });
    categoryBox.replaceChildren(makeFacetButton('كل أقسام المنتدى', 'all', source.length, categoryFilter === 'all'));
    forumCategories.forEach(cat => {
      const itemsCount = source.filter(item => (item.forumIds || []).includes(cat.id)).length;
      categoryBox.appendChild(makeFacetButton(cat.name, cat.id, itemsCount, categoryFilter === cat.id));
    });
    yearsBox.replaceChildren();
    const allYears = makeFacetButton('كل التواريخ', 'all', source.length, yearFilter === 'all');
    allYears.dataset.atlasYear = 'all';
    yearsBox.appendChild(allYears);
    Array.from(years.entries()).sort((a,b) => Number(b[0]) - Number(a[0])).forEach(([year,total]) => {
      const b = makeFacetButton(year, year, total, yearFilter === year);
      delete b.dataset.atlasCategory;
      b.dataset.atlasYear = year;
      yearsBox.appendChild(b);
    });
    updateCategoryTrigger(categoryFilter);
  }

  function visibleSource() { return searchItems || allItems; }
  function getFiltered() {
    const source = visibleSource();
    return source.filter(item => {
      const forumOK = categoryFilter === 'all' || (item.forumIds || []).includes(categoryFilter);
      const year = yearOf(item);
      const yearOK = yearFilter === 'all' || year === yearFilter;
      const haystack = [item.title, item.excerpt, item.author, item.forumNames?.join(' '), item.categories?.join(' ')].join(' ').toLocaleLowerCase('ar');
      return forumOK && yearOK && (!!searchItems || !searchTerm || haystack.includes(searchTerm));
    });
  }

  function categoryText(item) {
    return (item.forumNames && item.forumNames[0]) || (item.categories && item.categories[0]) || 'منتديات نوسا البحر';
  }

  function render() {
    const filtered = getFiltered();
    const shown = filtered.slice(0, visibleCount);
    count.textContent = searchItems
      ? `${filtered.length} موضوعًا في نتائج البحث المحمّلة${remoteSearchNextUrl ? ' — توجد صفحات أخرى' : ''}`
      : `${filtered.length} موضوعًا في الأطلس`;
    label.textContent = searchTerm ? 'نتائج البحث في المنتدى' : categoryFilter !== 'all' ? (forumCategories.find(c => c.id === categoryFilter)?.name || 'موضوعات القسم') : yearFilter !== 'all' ? 'موضوعات ' + yearFilter : 'أحدث موضوعات المنتدى';
    results.setAttribute('aria-busy', 'false');
    loadMore.hidden = !(filtered.length > visibleCount || (searchItems && remoteSearchNextUrl));
    loadMore.disabled = remoteSearchLoading;
    loadMore.innerHTML = remoteSearchLoading
      ? '<i class="fa-solid fa-circle-notch fa-spin"></i> جارٍ تحميل بقية النتائج...'
      : (filtered.length > visibleCount
          ? 'عرض المزيد <i class="fa-solid fa-chevron-down"></i>'
          : 'تحميل صفحات البحث التالية <i class="fa-solid fa-rotate"></i>');
    if (!filtered.length) {
      results.innerHTML = '<div class="nw-atlas-status"><i class="fa-solid fa-magnifying-glass"></i><span>لا توجد نتائج في هذه الصفحة. يمكنك متابعة تحميل صفحات البحث التالية أو تجربة كلمة أخرى.</span></div>';
      loadMore.hidden = !(searchItems && remoteSearchNextUrl);
      updateVisuals([]);
      return;
    }
    results.innerHTML = shown.map((item,index) => {
      const excerpt = clean(item.excerpt) || 'افتح الموضوع لقراءة المحتوى ومتابعة النقاش في منتدى نوسا البحر.';
      const author = clean(item.author) || 'عضو من المنتدى';
      return `<article class="nw-atlas-entry nw-atlas-search-card" data-nw-search-key="${esc(item.searchKey || item.link)}" style="--atlas-order:${index}">
        <div class="nw-atlas-entry-top"><span class="nw-atlas-entry-category"><i class="fa-solid fa-book-open"></i>${esc(categoryText(item))}</span><span class="nw-atlas-entry-year">${esc(yearOf(item) || 'موضوع')}</span></div>
        <h4><a href="${esc(item.link)}" data-forum-topic-link="1">${esc(item.title)}</a></h4>
        <p>${esc(excerpt.slice(0, 310))}</p>
        <div class="nw-atlas-entry-meta">${item.author ? `<span><i class="fa-regular fa-user"></i>الكاتب: ${esc(author)}</span>` : ''}<span><i class="fa-regular fa-calendar"></i>${esc(dateText(item))}</span><span><i class="fa-solid fa-water"></i>منتدى نوسا البحر</span></div>
        <a class="nw-search-result-open" href="${esc(item.link)}" data-forum-topic-link="1"><i class="fa-solid fa-book-open"></i> قراءة الموضوع</a>
      </article>`;
    }).join('');
    loadMore.hidden = !(filtered.length > visibleCount || (searchItems && remoteSearchNextUrl));
    updateVisuals(filtered);
  }

  function mergeFeedItems(items, category = null) {
    const target = new Map(allItems.map(item => [item.link, item]));
    (items || []).forEach(raw => {
      const link = safeTopicUrl(raw.link || raw.url || raw.guid);
      const title = clean(raw.title);
      if (!link || !title) return;
      const existing = target.get(link) || {
        title, link, excerpt: clean(raw.excerpt || raw.description || ''), author: clean(raw.author || ''), date: raw.date || raw.pubDate || '', categories: [], forumIds: [], forumNames: []
      };
      if (!existing.excerpt && raw.excerpt) existing.excerpt = clean(raw.excerpt);
      if (!existing.author && raw.author) existing.author = clean(raw.author);
      if (!existing.date && (raw.date || raw.pubDate)) existing.date = raw.date || raw.pubDate;
      existing.forumIds = Array.from(new Set([...(existing.forumIds || []), ...(category ? [category.id] : []), ...(raw.forumIds || [])].map(String)));
      existing.forumNames = Array.from(new Set([...(existing.forumNames || []), ...(category ? [category.name] : []), ...(raw.forumNames || [])]));
      existing.categories = Array.from(new Set([...(existing.categories || []), ...(category ? [category.name] : []), ...(raw.categories || []).map(clean)].filter(Boolean)));
      target.set(link, existing);
    });
    allItems = Array.from(target.values()).sort((a,b) => {
      const da = new Date(a.date || '').getTime(), db = new Date(b.date || '').getTime();
      if (Number.isFinite(da) && Number.isFinite(db)) return db - da;
      if (Number.isFinite(da)) return -1;
      if (Number.isFinite(db)) return 1;
      return 0;
    });
  }

  async function withTimeout(promise, ms = 14500) {
    let timer;
    try { return await Promise.race([promise, new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('انتهت مهلة الاتصال')), ms); })]); }
    finally { clearTimeout(timer); }
  }

  async function extractPageItems(url, category = null) {
    const api = window.NWForumPageApi;
    if (!api || typeof api.fetchHtml !== 'function') return [];
    const html = await withTimeout(api.fetchHtml(url), 10500);
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const unique = new Map();
    const selectors = ['a.topictitle', '.topic-title a', '.topiclist a[href*="/t"]', '.topiclist a[href*="/p"]', '#main-content a[href*="/t"]', '#main-content a[href*="/p"]', 'a[href*="/t"]', 'a[href*="/p"]', 'a[href*="viewtopic"]'];
    selectors.forEach(selector => doc.querySelectorAll(selector).forEach(anchor => {
      const link = safeTopicUrl(anchor.getAttribute('href') || anchor.href);
      const title = clean(anchor.textContent || anchor.getAttribute('title'));
      if (!link || !title || unique.has(link)) return;
      const row = anchor.closest('article,li,dl,dd,tr,.topic,.topic-row,.post,.row') || anchor.parentElement;
      const excerpt = clean(row?.textContent || '').replace(title, '').trim().slice(0, 360);
      unique.set(link, {title, link, excerpt, author:'', date:'', categories: category ? [category.name] : [], forumIds: category ? [category.id] : [], forumNames: category ? [category.name] : []});
    }));
    return Array.from(unique.values());
  }

  async function fetchCategoryFeed(category) {
    if (categoryCache.has(category.id)) return categoryCache.get(category.id);
    if (categoryLoading.has(category.id)) return categoryLoading.get(category.id);
    const promise = (async () => {
      let items = [];
      const api = window.NWForumFeedApi;
      try {
        if (!api || typeof api.getFeedItems !== 'function') throw new Error('محرك RSS غير متاح');
        items = await withTimeout(api.getFeedItems(category.id, 'atom'), 15000);
      } catch (_) {
        try { items = await extractPageItems(category.url, category); } catch (_) { items = []; }
      }
      const normalized = (items || []).map(item => ({...item, forumIds:[category.id], forumNames:[category.name], categories:[category.name]}));
      categoryCache.set(category.id, normalized);
      return normalized;
    })().finally(() => categoryLoading.delete(category.id));
    categoryLoading.set(category.id, promise);
    return promise;
  }

  async function selectCategory(id) {
    categoryFilter = id;
    updateCategoryTrigger(id);
    if (categoryBox) { categoryBox.hidden = true; categoryTrigger?.setAttribute('aria-expanded','false'); categoryTrigger?.classList.remove('is-open'); }
    categoryBox.querySelectorAll('[data-atlas-category]').forEach(button => button.classList.toggle('is-active', button.dataset.atlasCategory === id));
    remoteSearchToken++;
    remoteSearchNextUrl = '';
    remoteSearchVisited.clear();
    remoteSearchLoading = false;
    searchItems = null;
    if (id === 'all') { applyFilters(); return; }
    const category = forumCategories.find(item => item.id === id);
    if (!category) { applyFilters(); return; }
    const cached = categoryCache.get(id);
    if (cached) { mergeFeedItems(cached, category); renderFacets(); applyFilters(); return; }
    results.setAttribute('aria-busy','true');
    showStatus('جارٍ تحميل خلاصة RSS لقسم ' + category.name + '...');
    try {
      const items = await fetchCategoryFeed(category);
      mergeFeedItems(items, category);
      renderFacets();
      render();
      if (!items.length) showStatus('لم تُرجع خلاصة هذا القسم موضوعات عامة حاليًا.', true);
    } catch (_) { showStatus('تعذر تحميل خلاصة هذا القسم حاليًا. أعد المحاولة لاحقًا.', true); }
  }

  function applyFilters() { visibleCount = 12; render(); }
  categoryTrigger?.addEventListener('click', () => {
    const open = categoryBox.hidden;
    categoryBox.hidden = !open;
    categoryTrigger.setAttribute('aria-expanded', String(open));
    categoryTrigger.classList.toggle('is-open', open);
  });
  categoryBox.addEventListener('click', event => {
    const button = event.target.closest('[data-atlas-category]');
    if (button) selectCategory(button.dataset.atlasCategory);
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.nw-atlas-select-wrap') && categoryBox && !categoryBox.hidden) {
      categoryBox.hidden = true;
      categoryTrigger?.setAttribute('aria-expanded','false');
      categoryTrigger?.classList.remove('is-open');
    }
  });
  yearsBox.addEventListener('click', event => {
    const button = event.target.closest('[data-atlas-year]');
    if (!button) return;
    yearFilter = button.dataset.atlasYear;
    yearsBox.querySelectorAll('button').forEach(b => b.classList.toggle('is-active', b === button));
    applyFilters();
  });
  searchInput.addEventListener('input', () => {
    remoteSearchToken++;
    remoteSearchNextUrl = '';
    remoteSearchVisited.clear();
    remoteSearchLoading = false;
    searchTerm = (searchInput.value || '').trim().toLocaleLowerCase('ar');
    searchItems = null;
    if (categoryFilter !== 'all') categoryFilter = 'all';
    updateCategoryTrigger('all');
    categoryBox.querySelectorAll('button').forEach(b => b.classList.toggle('is-active', b.dataset.atlasCategory === 'all'));
    if (searchTimer) clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { visibleCount = 12; render(); }, 100);
  });
  searchForm.addEventListener('submit', async event => {
    event.preventDefault();
    const query = (searchInput.value || '').trim();
    searchTerm = query.toLocaleLowerCase('ar');
    categoryFilter = 'all';
    updateCategoryTrigger('all');
    categoryBox.querySelectorAll('button').forEach(button => button.classList.toggle('is-active', button.dataset.atlasCategory === 'all'));
    const token = ++remoteSearchToken;
    remoteSearchNextUrl = '';
    remoteSearchVisited.clear();
    remoteSearchLoading = false;
    if (!query) { searchItems = null; applyFilters(); return; }
    searchItems = null;
    visibleCount = 12;
    results.setAttribute('aria-busy', 'true');
    results.innerHTML = '<div class="nw-atlas-status"><i class="fa-solid fa-circle-notch fa-spin"></i><span>جارٍ البحث في جميع أقسام المنتدى وتحليل صفحات النتائج...</span></div>';
    count.textContent = 'جارٍ البحث في جميع أقسام المنتدى...';
    label.textContent = 'بحث شامل في المنتدى';
    loadMore.hidden = true;
    try {
      const remote = await searchForum(query);
      if (token !== remoteSearchToken) return;
      searchItems = remote.items;
      remoteSearchNextUrl = remote.nextUrl && !remoteSearchVisited.has(remote.nextUrl) ? remote.nextUrl : '';
      remoteSearchVisited.add(remote.pageUrl);
      renderFacets();
      visibleCount = Math.max(12, remote.items.length);
      render();
      if (!remote.items.length && !remote.empty) {
        count.textContent = 'لم يتم استخراج عناوين من صفحة البحث؛ يمكنك تجربة عبارة أقصر أو فتح البحث الرسمي.';
      }
    } catch (_) {
      if (token !== remoteSearchToken) return;
      searchItems = null;
      remoteSearchNextUrl = '';
      render();
      count.textContent = `${getFiltered().length} نتيجة في الخلاصات المحمّلة. تعذّر الوصول إلى البحث المباشر حاليًا.`;
    }
  });
  clearButton.addEventListener('click', () => {
    remoteSearchToken++;
    remoteSearchNextUrl = '';
    remoteSearchVisited.clear();
    remoteSearchLoading = false;
    searchInput.value = ''; searchTerm = ''; searchItems = null;
    categoryFilter = 'all'; yearFilter = 'all'; visibleCount = 12;
    updateCategoryTrigger('all');
    categoryBox.querySelectorAll('button').forEach(b => b.classList.toggle('is-active', b.dataset.atlasCategory === 'all'));
    yearsBox.querySelectorAll('button').forEach(b => b.classList.toggle('is-active', b.dataset.atlasYear === 'all'));
    renderFacets(); render(); searchInput.focus();
  });
  loadMore.addEventListener('click', async () => {
    if (remoteSearchLoading) return;
    const filtered = getFiltered();
    if (filtered.length > visibleCount) {
      visibleCount += 12;
      render();
      return;
    }
    if (searchItems && remoteSearchNextUrl) {
      await loadNextAtlasSearchPage();
      return;
    }
    visibleCount += 12;
    render();
  });

  function mapRemoteSearchItems(records) {
    return (records || []).map(record => {
      const excerpt = clean(record.excerpt || '');
      const meta = clean(record.meta || '');
      const dateMatch = (record.date || meta || excerpt).match(/\b\d{1,2}[/-]\d{1,2}[/-]\d{2,4}\b/);
      const dateRaw = clean(record.date || (dateMatch ? dateMatch[0] : ''));
      const dateParts = dateRaw.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{2,4})$/);
      let normalizedDate = dateRaw;
      if (dateParts) {
        let year = Number(dateParts[3]);
        if (year < 100) year += year >= 70 ? 1900 : 2000;
        normalizedDate = `${year}-${String(Number(dateParts[2])).padStart(2,'0')}-${String(Number(dateParts[1])).padStart(2,'0')}`;
      }
      const forumName = clean(record.forumName || '') || 'نتائج بحث المنتدى';
      const forumId = String(record.forumId || '');
      return {
        title: clean(record.title),
        link: safeTopicUrl(record.href),
        excerpt,
        author: clean(record.author || ''),
        meta,
        date: normalizedDate,
        categories: [forumName],
        forumIds: forumId ? [forumId] : [],
        forumNames: [forumName],
        searchKey: record.key || record.href
      };
    }).filter(item => item.link && item.title);
  }

  async function searchForum(query) {
    const api = window.NWForumPageApi;
    const tools = window.NWForumSearchTools;
    if (!api || typeof api.fetchHtml !== 'function' || !tools || typeof tools.parseHtml !== 'function') {
      throw new Error('محرك البحث المباشر غير جاهز');
    }
    const url = tools.buildUrl(query);
    const html = await withTimeout(api.fetchHtml(url), 18000);
    const parsed = tools.parseHtml(html, url);
    return { items: mapRemoteSearchItems(parsed.items), nextUrl: parsed.nextUrl || '', pageUrl: url, empty: !!parsed.empty };
  }

  async function loadNextAtlasSearchPage() {
    const url = remoteSearchNextUrl;
    const api = window.NWForumPageApi;
    const tools = window.NWForumSearchTools;
    if (!url || !api || !tools || remoteSearchVisited.has(url)) {
      remoteSearchNextUrl = '';
      render();
      return;
    }
    const token = remoteSearchToken;
    remoteSearchLoading = true;
    loadMore.disabled = true;
    loadMore.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> جارٍ تحميل بقية النتائج...';
    count.textContent = 'جارٍ جلب صفحة إضافية من نتائج المنتدى...';
    try {
      const html = await withTimeout(api.fetchHtml(url), 18000);
      if (token !== remoteSearchToken) return;
      const parsed = tools.parseHtml(html, url);
      remoteSearchVisited.add(url);
      const incoming = mapRemoteSearchItems(parsed.items);
      const merged = new Map((searchItems || []).map(item => [item.searchKey || item.link, item]));
      incoming.forEach(item => { if (!merged.has(item.searchKey || item.link)) merged.set(item.searchKey || item.link, item); });
      searchItems = Array.from(merged.values());
      const next = parsed.nextUrl || '';
      remoteSearchNextUrl = next && !remoteSearchVisited.has(next) ? next : '';
      // Search results should behave like the reference quick-browse page:
      // show every topic on each loaded results page, then offer the next page.
      visibleCount = Math.max(visibleCount, searchItems.length);
      renderFacets();
      render();
      if (!incoming.length && !remoteSearchNextUrl) {
        count.textContent = `${searchItems.length} نتيجة؛ لا توجد صفحات أخرى.`;
      }
    } catch (_) {
      if (token === remoteSearchToken) {
        count.textContent = 'تعذر تحميل الصفحة التالية من نتائج المنتدى. اضغط للمحاولة مرة أخرى.';
        loadMore.disabled = false;
      }
    } finally {
      if (token === remoteSearchToken) {
        remoteSearchLoading = false;
        render();
      }
    }
  }
  // The globe and constellation map are interactive topic visualizations, not geographic maps.
  function updateVisuals(items) {
    lastVisualItems = (items || []).slice();
    drawKnowledgeGlobe(lastVisualItems);
    updateKeywordOrbit(lastVisualItems);
    drawConstellationMap(lastVisualItems);
    if (globeLegend) {
      const names = Array.from(new Set(lastVisualItems.slice(0, 6).map(categoryText).filter(Boolean)));
      globeLegend.innerHTML = names.map(name => `<span><i></i>${esc(name)}</span>`).join('') || '<span>تظهر المجالات هنا بعد تحميل الموضوعات</span>';
    }
    if (chart) drawCategoryChart(lastVisualItems);
  }

  function drawKnowledgeGlobe(items) {
    if (!globe) return;
    const top = items.slice(0, 42);
    const cx = 180, cy = 138, r = 104;
    const yaw = globeYaw, pitch = globePitch;
    const pts = top.map(item => {
      const h1 = hash(item.link || item.title), h2 = hash(item.title || item.link);
      const lon = (((h1 % 360) - 180) * Math.PI / 180) + yaw;
      const lat = ((((h2 % 116) - 58) * Math.PI / 180) + pitch);
      const x0 = Math.cos(lat) * Math.sin(lon);
      const y0 = Math.sin(lat);
      const z0 = Math.cos(lat) * Math.cos(lon);
      const x = x0 * Math.cos(yaw * .08) + z0 * Math.sin(yaw * .08);
      const z1 = -x0 * Math.sin(yaw * .08) + z0 * Math.cos(yaw * .08);
      const y = y0 * Math.cos(pitch * .18) - z1 * Math.sin(pitch * .18);
      const z = y0 * Math.sin(pitch * .18) + z1 * Math.cos(pitch * .18);
      return {x:cx + r*x, y:cy - r*y, depth:z, item};
    });
    const lines = pts.slice(1).map((p,i) => `<path d="M ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)} Q ${cx} ${cy-34} ${p.x.toFixed(1)} ${p.y.toFixed(1)}" class="nw-globe-link"/>`).join('');
    const nodes = pts.map((p,i) => {
      const front = p.depth > -.05;
      const title = esc(p.item.title || 'موضوع من المنتدى');
      const category = esc(categoryText(p.item));
      const radius = front ? 3.4 : 2.1;
      return `<g class="nw-globe-node" data-topic-title="${title}" data-topic-category="${category}" tabindex="0" role="button" aria-label="${title}" opacity="${front ? '.98' : '.25'}"><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${radius}"/><title>${title} — ${category}</title></g>`;
    }).join('');
    globe.innerHTML = `
      <defs>
        <radialGradient id="nwGlobeFill" cx="32%" cy="25%"><stop offset="0" stop-color="#7ad8e8" stop-opacity=".88"/><stop offset=".55" stop-color="#176da7"/><stop offset="1" stop-color="#08213d"/></radialGradient>
        <clipPath id="nwGlobeClip"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath>
        <linearGradient id="nwGlobeArc"><stop stop-color="#65e4d1" stop-opacity=".1"/><stop offset=".5" stop-color="#d9f6ff" stop-opacity=".7"/><stop offset="1" stop-color="#65e4d1" stop-opacity=".1"/></linearGradient>
      </defs>
      <ellipse cx="${cx}" cy="${cy+112}" rx="122" ry="13" fill="#000" opacity=".16"/>
      <circle cx="${cx}" cy="${cy}" r="${r+7}" fill="none" stroke="url(#nwGlobeArc)" stroke-width="1.4" opacity=".8"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#nwGlobeFill)" stroke="#80d7e7" stroke-opacity=".65" stroke-width="1.3"/>
      <g clip-path="url(#nwGlobeClip)">
        <ellipse cx="${cx}" cy="${cy}" rx="47" ry="${r}" fill="none" stroke="#d8f7ff" stroke-opacity=".22"/>
        <ellipse cx="${cx}" cy="${cy}" rx="82" ry="${r}" fill="none" stroke="#d8f7ff" stroke-opacity=".18"/>
        <ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="35" fill="none" stroke="#d8f7ff" stroke-opacity=".27"/>
        <ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="70" fill="none" stroke="#d8f7ff" stroke-opacity=".18"/>
        <path d="M95 111 Q110 78 132 91 L145 78 166 89 171 111 158 124 164 144 147 163 135 154 119 168 105 150Z M194 65 L216 70 228 91 219 107 236 122 222 144 202 140 190 121 177 111 182 88Z M238 157 L264 147 284 161 275 184 251 196 232 181Z" fill="#68c6a0" opacity=".42"/>
        ${lines}${nodes}
      </g>
      <circle cx="${cx}" cy="${cy}" r="${r+2}" fill="none" stroke="#e9fcff" stroke-opacity=".3" stroke-width="1"/>
      <text x="${cx}" y="278" text-anchor="middle" fill="currentColor" font-size="10" font-family="Cairo, sans-serif" opacity=".75">${top.length} نقطة موضوعية • اسحب لتدوير الكرة</text>`;
  }

  function updateKeywordOrbit(items) {
    if (!keywordOrbit) return;
    const selected = forumCategories.find(cat => cat.id === categoryFilter);
    const stop = new Set(['في','من','على','إلى','عن','مع','هذا','هذه','ذلك','التي','الذي','ما','هو','هي','كان','كانت','بعد','قبل','بين','كل','منذ','حتى','عند','أو','ثم','هل','لم','لن','قد','إن','أن','له','لها','به','بها','هذا','هناك','هنا','كما','أكثر','أقل','جدا','جداً','موضوع','مواضيع','منتدى','نوسا','البحر']);
    const words = new Map();
    items.slice(0, 55).forEach(item => {
      const text = [item.title, ...(item.categories || []), ...(item.forumNames || [])].join(' ');
      (text.match(/[\u0600-\u06ff]{3,}/g) || []).forEach(word => {
        if (stop.has(word) || word.length < 3) return;
        words.set(word, (words.get(word) || 0) + 1);
      });
    });
    const ranked = Array.from(words.entries()).sort((a,b) => b[1]-a[1]).map(x => x[0]);
    const phrases = [];
    if (selected?.name) phrases.push(selected.name);
    (selected ? [] : Array.from(new Set(items.slice(0,8).map(categoryText)))).forEach(name => { if (name && !phrases.includes(name)) phrases.push(name); });
    ranked.forEach(word => { if (phrases.length < 9 && !phrases.some(p => p.includes(word))) phrases.push(word); });
    ['أحدث المشاركات','حوار ومعرفة','أفكار وإبداع','نقاشات'].forEach(word => { if (phrases.length < 8 && !phrases.includes(word)) phrases.push(word); });
    const icons = ['fa-book-open','fa-feather-pointed','fa-lightbulb','fa-pen-nib','fa-atom','fa-star','fa-compass','fa-wand-magic-sparkles','fa-meteor'];
    keywordOrbit.innerHTML = phrases.slice(0,9).map((word,index) => `<span class="nw-atlas-orbit-word" style="--nw-word-angle:${index*40}deg;--nw-word-radius:${index%2===0?'132px':'112px'};--nw-word-duration:${34+index*2}s;--nw-word-delay:${-index*3}s"><b><i class="fa-solid ${icons[index%icons.length]}"></i>${esc(word)}</b></span>`).join('');
    keywordOrbit.setAttribute('aria-label', 'كلمات دلالية: ' + phrases.slice(0,9).join('، '));
  }

  function drawConstellationMap(items) {
    if (!starMap) return;
    const top = items.slice(0, 54);
    const width = 640, height = 300, cx = width/2, cy = height/2;
    const pts = top.map((item,index) => {
      const h1 = hash(item.link || item.title), h2 = hash(item.title || item.link);
      const angle = ((h1 % 360) * Math.PI/180) + starYaw;
      const radius = 28 + (h2 % 105);
      const x = cx + Math.cos(angle)*radius*2.15;
      const y = cy + Math.sin(angle)*radius*.88;
      const size = 1.5 + (h1 % 4) * .45;
      return {x,y,size,item,index};
    });
    const lines = pts.map((p,i) => {
      if (i >= pts.length-1) return '';
      const q = pts[(i+1) % pts.length];
      const dist = Math.hypot(q.x-p.x,q.y-p.y);
      return dist < 210 ? `<line class="nw-star-link" x1="${p.x.toFixed(1)}" y1="${p.y.toFixed(1)}" x2="${q.x.toFixed(1)}" y2="${q.y.toFixed(1)}"/>` : '';
    }).join('');
    const stars = pts.map(p => `<g class="nw-star-node" data-topic-title="${esc(p.item.title)}" data-topic-category="${esc(categoryText(p.item))}" tabindex="0" role="button" aria-label="${esc(p.item.title)}"><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.size.toFixed(1)}"/><path d="M ${p.x-7} ${p.y} L ${p.x+7} ${p.y} M ${p.x} ${p.y-7} L ${p.x} ${p.y+7}"/><title>${esc(p.item.title)} — ${esc(categoryText(p.item))}</title></g>`).join('');
    const dust = Array.from({length:85},(_,i)=>{
      const x = (hash('x'+i)%630)+5, y = (hash('y'+i)%280)+10, r = .35 + (i%4)*.23;
      return `<circle cx="${x}" cy="${y}" r="${r}" class="nw-star-dust"/>`;
    }).join('');
    starMap.innerHTML = `<defs><radialGradient id="nwStarBg"><stop offset="0" stop-color="#173d63"/><stop offset="1" stop-color="#061322"/></radialGradient><filter id="nwStarGlow"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><rect x="0" y="0" width="640" height="300" rx="18" fill="url(#nwStarBg)"/>${dust}<g class="nw-star-constellation">${lines}${stars}</g><ellipse cx="${cx}" cy="${cy}" rx="262" ry="112" fill="none" stroke="#8bded9" stroke-opacity=".22" stroke-dasharray="4 7"/><text x="${cx}" y="286" fill="#a8d7ea" font-size="10" text-anchor="middle" font-family="Cairo,sans-serif">${top.length} نجمة موضوعية • اسحب لتحريك الخريطة</text>`;
  }

  function showMapTooltip(tooltip, node) {
    if (!tooltip || !node) return;
    tooltip.textContent = (node.dataset.topicTitle || 'موضوع') + ' — ' + (node.dataset.topicCategory || 'منتدى نوسا البحر');
    tooltip.classList.add('is-visible');
  }
  function hideMapTooltip(tooltip) { tooltip?.classList.remove('is-visible'); }

  function initAtlasVisualInteractions() {
    if (globe && globe.dataset.nwDragBound !== '1') {
      globe.dataset.nwDragBound = '1';
      globe.style.touchAction = 'pan-y';
      let drag = null;
      globe.addEventListener('pointerdown', event => {
        if (event.pointerType === 'mouse' && event.button !== 0) return;
        drag = {id:event.pointerId,x:event.clientX,y:event.clientY,lastX:event.clientX,lastY:event.clientY,moved:false};
        globe.classList.add('is-dragging');
      }, {passive:true});
      window.addEventListener('pointermove', event => {
        if (!drag || event.pointerId !== drag.id) return;
        const dx = event.clientX-drag.lastX, dy = event.clientY-drag.lastY;
        if (Math.hypot(event.clientX-drag.x,event.clientY-drag.y)>3) drag.moved = true;
        if (!drag.moved) return;
        drag.lastX=event.clientX; drag.lastY=event.clientY;
        globeYaw += dx*.012; globePitch = Math.max(-.65,Math.min(.65,globePitch+dy*.009));
        if (!globeFrame) globeFrame=requestAnimationFrame(()=>{globeFrame=0;drawKnowledgeGlobe(lastVisualItems);});
        event.preventDefault();
      }, {passive:false});
      const end = event => { if (!drag || (event && event.pointerId!==drag.id)) return; drag=null; globe.classList.remove('is-dragging'); };
      window.addEventListener('pointerup',end,{passive:true}); window.addEventListener('pointercancel',end,{passive:true});
      globe.addEventListener('pointerover',event=>{const node=event.target.closest('.nw-globe-node');if(node)showMapTooltip(globeTooltip,node);},{passive:true});
      globe.addEventListener('pointerout',event=>{if(event.target.closest('.nw-globe-node')&&!event.relatedTarget?.closest?.('.nw-globe-node'))hideMapTooltip(globeTooltip);},{passive:true});
      globe.addEventListener('focusin',event=>{const node=event.target.closest('.nw-globe-node');if(node)showMapTooltip(globeTooltip,node);});
      globe.addEventListener('focusout',()=>hideMapTooltip(globeTooltip));
    }
    if (starMap && starMap.dataset.nwDragBound !== '1') {
      starMap.dataset.nwDragBound='1'; starMap.style.touchAction='pan-y';
      let drag=null;
      starMap.addEventListener('pointerdown',event=>{if(event.pointerType==='mouse'&&event.button!==0)return;drag={id:event.pointerId,x:event.clientX,lastX:event.clientX};starMap.classList.add('is-dragging');},{passive:true});
      window.addEventListener('pointermove',event=>{if(!drag||event.pointerId!==drag.id)return;const dx=event.clientX-drag.lastX;if(Math.abs(event.clientX-drag.x)<3)return;drag.lastX=event.clientX;starYaw+=dx*.009;if(!starFrame)starFrame=requestAnimationFrame(()=>{starFrame=0;drawConstellationMap(lastVisualItems);});event.preventDefault();},{passive:false});
      const end=event=>{if(!drag||(event&&event.pointerId!==drag.id))return;drag=null;starMap.classList.remove('is-dragging');};
      window.addEventListener('pointerup',end,{passive:true});window.addEventListener('pointercancel',end,{passive:true});
      starMap.addEventListener('pointerover',event=>{const node=event.target.closest('.nw-star-node');if(node)showMapTooltip(starTooltip,node);},{passive:true});
      starMap.addEventListener('pointerout',event=>{if(event.target.closest('.nw-star-node')&&!event.relatedTarget?.closest?.('.nw-star-node'))hideMapTooltip(starTooltip);},{passive:true});
      starMap.addEventListener('focusin',event=>{const node=event.target.closest('.nw-star-node');if(node)showMapTooltip(starTooltip,node);});
      starMap.addEventListener('focusout',()=>hideMapTooltip(starTooltip));
    }
    if (chart && chart.dataset.nwInteractiveBound !== '1') {
      chart.dataset.nwInteractiveBound='1'; chart.style.touchAction='pan-y'; chart.style.cursor='grab';
      let drag=null, suppressClick=false;
      chart.addEventListener('pointerdown',event=>{if(event.pointerType==='mouse'&&event.button!==0)return;drag={id:event.pointerId,x:event.clientX,lastX:event.clientX,moved:false};},{passive:true});
      window.addEventListener('pointermove',event=>{if(!drag||event.pointerId!==drag.id)return;const dx=event.clientX-drag.lastX;if(Math.abs(event.clientX-drag.x)<28)return;drag.moved=true;drag.lastX=event.clientX;const max=Math.max(0,allCategoryBars.length-7);chartOffset=Math.max(0,Math.min(max,chartOffset+(dx<0?1:-1)));drawCategoryChart(getFiltered());event.preventDefault();},{passive:false});
      const end=event=>{if(!drag||(event&&event.pointerId!==drag.id))return;suppressClick=drag.moved;drag=null;};
      window.addEventListener('pointerup',end,{passive:true});window.addEventListener('pointercancel',end,{passive:true});
      chart.addEventListener('click',event=>{
        if(suppressClick){suppressClick=false;return;}
        const rect=chart.getBoundingClientRect();const y=(event.clientY-rect.top);const rows=Math.max(1,chartVisibleBars.length);const rowH=rect.height/rows;const row=Math.max(0,Math.min(rows-1,Math.floor(y/rowH)));const target=chartVisibleBars[row];
        if(target){const cat=forumCategories.find(item=>item.name===target[0]);if(cat)selectCategory(cat.id);}
      });
      chart.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'){chartOffset=Math.min(Math.max(0,allCategoryBars.length-7),chartOffset+1);drawCategoryChart(getFiltered());event.preventDefault();}else if(event.key==='ArrowRight'){chartOffset=Math.max(0,chartOffset-1);drawCategoryChart(getFiltered());event.preventDefault();}});
    }
    if (keywordOrbit && !keywordOrbit.dataset.nwBound) keywordOrbit.dataset.nwBound='1';
  }

  function drawCategoryChart(items) {
    if (!chart) return;
    const ctx = chart.getContext('2d');
    if (!ctx) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(300, chart.clientWidth || 540);
    const height = Math.max(170, chart.clientHeight || 210);
    chart.width = Math.round(width * ratio);
    chart.height = Math.round(height * ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctx.clearRect(0,0,width,height);
    const counts = new Map();
    items.forEach(item => { const name = categoryText(item); counts.set(name,(counts.get(name)||0)+1); });
    allCategoryBars = Array.from(counts.entries()).sort((a,b)=>b[1]-a[1]);
    chartOffset = Math.max(0, Math.min(chartOffset, Math.max(0, allCategoryBars.length - 7)));
    const bars = allCategoryBars.slice(chartOffset, chartOffset + 7);
    chartVisibleBars = bars;
    ctx.font = '11px Cairo, sans-serif';
    ctx.direction = 'rtl';
    ctx.textAlign = 'right';
    const padR = 12, padL = 12, labelW = Math.min(110,width*.29), top = 13, bottom = 12;
    const chartW = width - labelW - padL - padR;
    const rowH = (height-top-bottom)/Math.max(1,bars.length);
    const max = Math.max(1,...bars.map(x=>x[1]));
    bars.forEach(([name,value],i) => {
      const y = top + i*rowH;
      const barW = Math.max(3, chartW*value/max);
      const grad = ctx.createLinearGradient(width-padR-barW,0,width-padR,0);
      grad.addColorStop(0,'#1a659a'); grad.addColorStop(1,'#55cbbd');
      ctx.fillStyle = 'rgba(130,160,190,.12)'; ctx.fillRect(padL,y+4,chartW,rowH*.48);
      ctx.fillStyle = grad; ctx.fillRect(width-padR-barW,y+4,barW,rowH*.48);
      ctx.fillStyle = getComputedStyle(mount).getPropertyValue('--text-primary').trim() || '#eaf2fb';
      ctx.fillText(name.length > 16 ? name.slice(0,15)+'…' : name,width- padR-chartW - 5,y+rowH*.48+6);
      ctx.fillStyle = '#55cbbd'; ctx.textAlign = 'left'; ctx.fillText(String(value),padL+2,y+rowH*.48+6); ctx.textAlign = 'right';
    });
    if (!bars.length) { ctx.fillStyle = '#8fa2b8'; ctx.textAlign='center'; ctx.fillText('بانتظار الموضوعات',width/2,height/2); }
  }

  async function loadInitialForumFeed() {
    const token = ++requestToken;
    results.setAttribute('aria-busy','true');
    showStatus('جارٍ تحميل أحدث موضوعات جميع أقسام المنتدى...');
    let items = [];
    let error = null;
    try {
      const api = window.NWForumFeedApi;
      if (!api || typeof api.getFeedItems !== 'function') throw new Error('محرك خلاصات المنتدى غير جاهز.');
      items = await withTimeout(api.getFeedItems('all','atom'), 15500);
    } catch (err) { error = err; }
    if (token !== requestToken) return;
    if (!items.length) {
      try { items = await extractPageItems(ORIGIN + '/', null); }
      catch (_) { /* leave the retry message below */ }
    }
    if (token !== requestToken) return;
    allItems = [];
    mergeFeedItems(items || []);
    searchItems = null;
    if (!allItems.length) {
      showStatus(error?.message || 'تعذر تحميل خلاصة المنتدى العامة حاليًا. اختر قسمًا من المجالات أو أعد المحاولة.', true);
      count.textContent = 'بانتظار اتصال المنتدى';
      renderFacets();
      updateVisuals([]);
      return;
    }
    renderFacets();
    render();
  }

  // Bind globe, star-map and chart interactions once before the initial render.
  initAtlasVisualInteractions();

  // Categories are listed immediately; a category's own RSS feed is fetched only when selected.
  forumCategories = collectForumCategories();
  renderFacets();
  loadInitialForumFeed();
  window.addEventListener('resize', () => {
    if (window.__nwAtlasResizeFrame) cancelAnimationFrame(window.__nwAtlasResizeFrame);
    window.__nwAtlasResizeFrame = requestAnimationFrame(() => drawCategoryChart(getFiltered()));
  }, {passive:true});
})();


/* ===== Original script block: nwLatestAdditionsPlanetsRevealController ===== */
(() => {
  'use strict';
  function initLatestPlanetsReveal() {
    const section = document.querySelector('.latest-posts');
    if (!section || section.dataset.nwPlanetsRevealBound === '1') return;
    const stage = section.querySelector('.nw-feed-solar-stage');
    const dock = section.querySelector('.nw-feed-category-dock');
    const list = section.querySelector('#nwFeedCategoryList');
    const formatButtons = Array.from(section.querySelectorAll('.nw-feed-format-btn'));
    if (!stage || !dock || !list || !formatButtons.length) return;
    section.dataset.nwPlanetsRevealBound = '1';

    const setOpen = (open) => {
      section.classList.toggle('nw-feed-planets-open', !!open);
      stage.classList.toggle('is-planets-open', !!open);
      dock.setAttribute('aria-hidden', String(!open));
      list.inert = !open;
      // Force the open-state scale inline so earlier rules cannot shrink or dim planets.
      dock.style.setProperty('z-index', open ? '16' : '9', 'important');
      const planetSize = window.innerWidth <= 640 ? Math.max(22, Math.min(28, window.innerWidth * .07)) : 34;
      list.querySelectorAll('.nw-orbit-planet').forEach(planet => {
        planet.style.setProperty('transform', open
          ? 'translate(-50%,-50%) scale(1) translateZ(14px)'
          : 'translate(-50%,-50%) scale(.34) translateZ(-20px)', 'important');
        planet.style.setProperty('width', planetSize + 'px', 'important');
        planet.style.setProperty('height', planetSize + 'px', 'important');
        planet.style.setProperty('opacity', open ? '1' : '.56', 'important');
        planet.style.setProperty('z-index', open ? '45' : '5', 'important');
        planet.style.setProperty('pointer-events', open ? 'auto' : 'none', 'important');
      });
      formatButtons.forEach(button => button.setAttribute('aria-expanded', String(!!open)));
    };
    setOpen(false);

    // Clicking either feed format reveals the orbital category planets.
    formatButtons.forEach(button => button.addEventListener('click', () => setOpen(true), {capture:true}));

    // Keep dynamically-added category buttons in the open state too.
    const syncNewPlanets = () => {
      if (!section.classList.contains('nw-feed-planets-open')) return;
      const planetSize = window.innerWidth <= 640 ? Math.max(22, Math.min(28, window.innerWidth * .07)) : 34;
      list.querySelectorAll('.nw-orbit-planet').forEach(planet => {
        planet.style.setProperty('transform', 'translate(-50%,-50%) scale(1) translateZ(14px)', 'important');
        planet.style.setProperty('width', planetSize + 'px', 'important');
        planet.style.setProperty('height', planetSize + 'px', 'important');
        planet.style.setProperty('opacity', '1', 'important');
        planet.style.setProperty('z-index', '45', 'important');
        planet.style.setProperty('pointer-events', 'auto', 'important');
      });
    };
    const planetObserver = new MutationObserver(syncNewPlanets);
    planetObserver.observe(list, {childList:true,subtree:true});
    window.addEventListener('resize', syncNewPlanets, {passive:true});

    // Choosing a planet loads that category, then gently folds the orbit away.
    list.addEventListener('click', event => {
      if (!event.target.closest('[data-forum-id]')) return;
      window.setTimeout(() => setOpen(false), 620);
    });

    // Global capture-phase click routing: when a planet is visually overlapped by
    // another layer, route the pointer to the nearest planet before dismissing the dock.
    let forwardingPlanetClick = false;
    document.addEventListener('click', event => {
      if (forwardingPlanetClick || !section.classList.contains('nw-feed-planets-open')) return;
      if (event.target.closest('.nw-section-toggle')) return;

      const actualPlanet = event.target.closest('.nw-orbit-planet');
      const actualFeedControl = event.target.closest('.nw-feed-format-btn');
      const planets = Array.from(list.querySelectorAll('.nw-orbit-planet'));
      let nearest = null, nearestDistance = Infinity;
      planets.forEach(planet => {
        const rect = planet.getBoundingClientRect();
        const distance = Math.hypot(event.clientX - (rect.left + rect.width / 2),
                                    event.clientY - (rect.top + rect.height / 2));
        if (distance < nearestDistance) { nearestDistance = distance; nearest = planet; }
      });
      const planetReach = nearest ? Math.max(18, nearest.getBoundingClientRect().width * .78) : 0;

      // The RSS/Atom button wins at its center; a planet wins when the pointer is
      // clearly closer to its center than to the covered button's center.
      if (actualFeedControl) {
        const rect = actualFeedControl.getBoundingClientRect();
        const controlDistance = Math.hypot(event.clientX - (rect.left + rect.width / 2),
                                           event.clientY - (rect.top + rect.height / 2));
        if (nearest && nearestDistance <= planetReach && nearestDistance + 4 < controlDistance) {
          event.preventDefault(); event.stopImmediatePropagation();
          forwardingPlanetClick = true; nearest.click(); forwardingPlanetClick = false;
        }
        return;
      }

      const feedControlAtPoint = formatButtons.find(control => {
        const rect = control.getBoundingClientRect();
        return event.clientX >= rect.left && event.clientX <= rect.right &&
               event.clientY >= rect.top && event.clientY <= rect.bottom;
      });
      if (feedControlAtPoint && !actualFeedControl) {
        const rect = feedControlAtPoint.getBoundingClientRect();
        const controlDistance = Math.hypot(event.clientX - (rect.left + rect.width / 2),
                                           event.clientY - (rect.top + rect.height / 2));
        if (nearest && nearestDistance <= planetReach && nearestDistance + 4 < controlDistance) {
          event.preventDefault(); event.stopImmediatePropagation();
          forwardingPlanetClick = true; nearest.click(); forwardingPlanetClick = false;
        } else {
          event.preventDefault(); event.stopImmediatePropagation();
          forwardingPlanetClick = true; feedControlAtPoint.click(); forwardingPlanetClick = false;
        }
        return;
      }
      if (nearest && nearest !== actualPlanet && nearestDistance <= planetReach) {
        event.preventDefault(); event.stopImmediatePropagation();
        forwardingPlanetClick = true; nearest.click(); forwardingPlanetClick = false;
        return;
      }
      if (event.target.closest('#nwFeedCategoryList')) return;
      if (!stage.contains(event.target)) setOpen(false);
    }, true);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') setOpen(false);
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLatestPlanetsReveal, {once:true});
  } else {
    initLatestPlanetsReveal();
  }
})();
