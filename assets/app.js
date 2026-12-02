/* Qyran Enbek — логика сайта (без сторонних библиотек, без сбора данных).
   Прогресс хранится только в localStorage браузера пользователя. */
(function () {
  "use strict";

  /* ---------------- Состояние ---------------- */
  var KEY = "qyran-enbek-v1";
  var DEFAULTS = {
    lang: "ru", theme: null, feathers: 0, done: {}, tasks: {}, owned: {},
    hints: 0, streak: { count: 0, last: null }, navCollapsed: false,
    games: {}, lives: 5, lifeTs: 0, freezeUntil: 0, x2Until: 0, skin: "classic", skins: { classic: true }
  };
  var S = load();

  function load() {
    var base = JSON.parse(JSON.stringify(DEFAULTS));
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var saved = JSON.parse(raw);
        for (var k in saved) if (Object.prototype.hasOwnProperty.call(saved, k)) base[k] = saved[k];
      }
    } catch (e) { /* хранилище недоступно — работаем в памяти */ }
    if (["ru", "kk", "en"].indexOf(base.lang) < 0) base.lang = "ru";
    if (!base.skins || typeof base.skins !== "object") base.skins = {};
    base.skins.classic = true;
    if (!base.games || typeof base.games !== "object") base.games = {};
    if (!base.skins[base.skin]) base.skin = "classic";
    if (typeof base.lives !== "number") base.lives = 5;
    return base;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  /* ---------------- Языки ---------------- */
  function L() { return QE[S.lang]; }
  function t(k) { var v = L().ui[k]; return v != null ? v : (QE.ru.ui[k] != null ? QE.ru.ui[k] : k); }
  function art(n) { return S.lang === "kk" ? n + t("article") : t("article") + " " + n; }
  function fmt(n, d) {
    var loc = S.lang === "en" ? "en-US" : "ru-RU";
    try { return Number(n).toLocaleString(loc, { maximumFractionDigits: d == null ? 0 : d, minimumFractionDigits: 0 }); }
    catch (e) { return String(Math.round(n)); }
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---------------- Иконки ---------------- */
  var I = {
    home: '<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>',
    rights: '<svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>',
    situations: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>',
    lessons: '<svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/><path d="M9 7h7M9 11h5"/></svg>',
    tasks: '<svg viewBox="0 0 24 24"><path d="M9 4h6v3H9z"/><path d="M7 5H5v16h14V5h-2"/><path d="M8.5 13l2.5 2.5 4.5-5"/></svg>',
    calc: '<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/></svg>',
    shop: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    help: '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    feather: '<svg viewBox="0 0 24 24"><path d="M20 4C11 4 6 9 5 18l-1 2M20 4c0 7-4 12-11 13M20 4l-9 9M13 6.5l1.5 3M9.5 10.5l3 1.5"/></svg>',
    eagle: '<svg viewBox="0 0 24 24"><path d="M2 13c4-1 7-3.5 10-8 3 4.5 6 7 10 8-3.5 1.2-7 .5-10-2-3 2.5-6.5 3.2-10 2z"/><path d="M12 11v8M9.5 19h5"/></svg>',
    scales: '<svg viewBox="0 0 24 24"><path d="M12 3v18M7 21h10M5 7h14"/><path d="M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/></svg>',
    award: '<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/></svg>',
    bulb: '<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>',
    snow: '<svg viewBox="0 0 24 24"><path d="M12 2v20M4 7l16 10M20 7L4 17"/><path d="M9 4l3 2 3-2M9 20l3-2 3 2"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    lock: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>',
    book: '<svg viewBox="0 0 24 24"><path d="M12 6c-2-1.5-5-2-8-1.5V19c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V4.5C17 4 14 4.5 12 6z"/><path d="M12 6v14.5"/></svg>',
    list: '<svg viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/></svg>',
    door: '<svg viewBox="0 0 24 24"><path d="M14 3H6v18h8"/><path d="M14 3l5 2v14l-5 2z"/></svg>',
    flame: '<svg viewBox="0 0 24 24"><path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2.5-4C7 9 5 11.5 5 15c0 4.2 3 7 7 7z"/></svg>'
  };
  var COIN = '<img class="coin" src="assets/coin.webp" alt="" width="20" height="20">';
  var LIFE = '<img class="coin" src="assets/items/life.webp" alt="" width="20" height="20">';
  function skinImg(id) { var sk = QE.skins.filter(function (x) { return x.id === (id || S.skin); })[0] || QE.skins[0]; return sk.img; }
  function mascot(cls, id) { return '<img class="mascot ' + (cls || "") + '" src="' + skinImg(id) + '" alt="Qyran" width="372" height="420">'; }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  var NAV = [
    { id: "home", icon: "home" }, { id: "rights", icon: "rights" }, { id: "situations", icon: "situations" },
    { sep: true },
    { id: "lessons", icon: "lessons" }, { id: "tasks", icon: "tasks" }, { id: "calc", icon: "calc" }, { id: "shop", icon: "shop" },
    { sep: true },
    { id: "help", icon: "help" }
  ];
  var LESSON_ICONS = { l1: "rights", l2: "book", l3: "calc", l4: "snow", l5: "feather", l6: "home", l7: "scales", l8: "door", l9: "door", l10: "help" };

  /* Ссылки на статьи законов: метки {TK 33}, {K 27}, {K2}, {PU}, {PD}, {YP 26} */
  function L_URL(key) {
    var u = QE.links[key] || "";
    if (u.indexOf("adilet.zan.kz/rus/") > -1) u = u.replace("/rus/", S.lang === "kk" ? "/kaz/" : S.lang === "en" ? "/eng/" : "/rus/");
    return u;
  }
  function textFrag(str) { return "#:~:text=" + encodeURIComponent(str).replace(/-/g, "%2D"); }
  function lawLink(kind, n) {
    var lg = S.lang, ad = "https://adilet.zan.kz/" + (lg === "kk" ? "kaz" : lg === "en" ? "eng" : "rus") + "/docs/";
    var kz = ad + "K2600000000";
    var art = function (num) { return lg === "kk" ? num + "-бап" : lg === "en" ? "Article " + num : "Статья " + num; };
    var url, label;
    if (kind === "TK") { url = ad + "K1500000414" + textFrag(art(n) + "."); label = lg === "kk" ? "ЕК " + n + "-бап" : lg === "en" ? "LC Art. " + n : "ст. " + n + " ТК"; }
    else if (kind === "K") { url = kz + textFrag(art(n)); label = lg === "kk" ? "Конституцияның " + n + "-бабы" : lg === "en" ? "Constitution Art. " + n : "ст. " + n + " Конституции"; }
    else if (kind === "K2") { url = kz + textFrag(lg === "kk" ? "II бөлім" : lg === "en" ? "Section II" : "Раздел II"); label = lg === "kk" ? "II бөлім (12–41-баптар)" : lg === "en" ? "Section II (Arts. 12–41)" : "раздел II (ст. 12–41)"; }
    else if (kind === "PU") { url = ad + "Z1400000211"; label = lg === "kk" ? "«Кәсіптік одақтар туралы» Заң" : lg === "en" ? "Law “On Trade Unions”" : "Закон «О профессиональных союзах»"; }
    else if (kind === "PD") { url = ad + "Z1300000094"; label = lg === "kk" ? "«Дербес деректер және оларды қорғау туралы» Заң" : lg === "en" ? "Law “On Personal Data and Its Protection”" : "Закон «О персональных данных и их защите»"; }
    else if (kind === "YP") { url = ad + "Z1800000176" + textFrag(art(n) + "."); label = lg === "kk" ? "«Адвокаттық қызмет және білікті заң көмегі туралы» Заңның " + n + "-бабы" : lg === "en" ? "Art. " + n + " of the Law “On Advocacy and Qualified Legal Assistance”" : "ст. " + n + " Закона «Об адвокатской деятельности и квалифицированной юридической помощи»"; }
    else return null;
    if ((kind === "TK" || kind === "K") && label.length < 26) label = label.replace(/ /g, "\u00a0");
    return '<a class="law-link" href="' + url + '" target="_blank" rel="noopener" title="' + esc(t("link_hint")) + '">' + esc(label) + "</a>";
  }
  /* Автоссылки на статьи, записанные обычным текстом: «ст. 113», «ст. 159, 160», «113-бап», «53, 56, 160-баптар», «Art. 113», «Arts. 108, 109» */
  var RE_CONST = /Конституц|Constitution/gi, RE_CODE = /кодекс|Labour Code|\bТК\b|\bLC\b|Code/gi;
  function lastIdx(str, re) { var m, i = -1; re.lastIndex = 0; while ((m = re.exec(str))) i = m.index; return i; }
  function lawKind(before, after, force) {
    if (force) return force;
    if (/^\s*(Конституци|of the Constitution)/i.test(after)) return "K";
    if (/^\s*(Трудового|Еңбек|of the Labour)/i.test(after)) return "TK";
    var b = before.slice(-60);
    return lastIdx(b, RE_CONST) > lastIdx(b, RE_CODE) ? "K" : "TK";
  }
  function numLink(kind, n, label) {
    var a = lawLink(kind, n);
    return a ? a.replace(/>[^<]*<\/a>$/, ">" + label + "</a>") : label;
  }
  function linkRefsPart(html, force) {
    // русский: ст. 113; ст. 159, 160; ст. 65 и 66; ст. 27, п. 4
    html = html.replace(/([Сс]т\.\s?)(\d+(?:-\d+)?(?:(?:,\s*п\.\s*\d+)|(?:\s*(?:,|и)\s*\d+(?:-\d+)?(?![\d.]*\s*(?:%|час|дн|мес|₸))))*)/g, function (m, pre, list, off, full) {
      var kind = lawKind(full.slice(0, off), full.slice(off + m.length), force);
      var first = true;
      return list.replace(/(п\.\s*)?(\d+(?:-\d+)?)/g, function (mm, pt, n) { if (pt) return mm; var lb = first ? pre.replace(/\s/g, "&nbsp;") + n : n; first = false; return numLink(kind, n, lb); });
    });
    // английский: Art. 113; Arts. 108, 109; Art. 27(4)
    html = html.replace(/(Arts?\.\s?)(\d+(?:-\d+)?(?:\(\d+\))?(?:\s*(?:,|and)\s*\d+(?:-\d+)?(?:\(\d+\))?)*)/g, function (m, pre, list, off, full) {
      var kind = lawKind(full.slice(0, off), full.slice(off + m.length), force);
      var first = true;
      return list.replace(/(\d+(?:-\d+)?)(\(\d+\))?/g, function (mm, n, pt) { var lb = first ? pre.replace(/\s/g, "&nbsp;") + n : n; first = false; return numLink(kind, n, lb) + (pt || ""); });
    });
    // казахский: 113-бап; 53, 56, 160-баптар; 65 және 66-баптар; 27-бап, 4-тармақ
    html = html.replace(/(\d+(?:,\s*\d+|\s+және\s+\d+)*)-(ба[пб][а-яәіңғүұқөһ]*)/g, function (m, list, suf, off, full) {
      var kind = lawKind(full.slice(0, off), full.slice(off + m.length), force);
      var nums = list.match(/\d+/g), last = nums[nums.length - 1];
      var head = list.slice(0, list.lastIndexOf(last)).replace(/\d+/g, function (n) { return numLink(kind, n, n); });
      return head + numLink(kind, last, last + "-" + suf);
    });
    // названия законов
    var lg = S.lang;
    var laws = lg === "kk" ? [["«Кәсіптік одақтар туралы»", "PU"], ["«Дербес деректер және оларды қорғау туралы»", "PD"]]
      : lg === "en" ? [["“On Trade Unions”", "PU"], ["“On Personal Data and Its Protection”", "PD"]]
      : [["«О профессиональных союзах»", "PU"], ["«О персональных данных и их защите»", "PD"]];
    laws.forEach(function (l) {
      html = html.split(l[0]).join(numLink(l[1], null, l[0]));
    });
    return html;
  }
  /* Ссылки на сервисы и названия законов в обычном тексте */
  function extLink(url, label) { return '<a class="law-link name-link" href="' + url + '" target="_blank" rel="noopener">' + label + "</a>"; }
  function linkNamesPart(html) {
    var lg = S.lang, ad = function (doc) { return "https://adilet.zan.kz/" + (lg === "kk" ? "kaz" : lg === "en" ? "eng" : "rus") + "/docs/" + doc; };
    var rules = [
      [/eOtinish/g, function () { return L_URL("eotinish"); }],
      [/eGov Mobile|eGov/g, function () { return L_URL("egov"); }],
      [/\bAitu\b/g, function () { return L_URL("aitu"); }],
      [/nationalbank\.kz/g, function () { return L_URL("nbk"); }],
      [/(^|[\s(«])(gov\.kz)(?=[\s.,;:)»]|$)/g, null]
    ];
    if (lg === "kk") rules.push([/Еңбек кодекс[а-яәіңғүұқөһ]*/g, function () { return ad("K1500000414"); }], [/Конституция(?!лық)[а-яәіңғүұқөһ]*/g, function () { return ad("K2600000000"); }]);
    else if (lg === "en") rules.push([/Labour Code(?: of (?:the Republic of )?Kazakhstan)?/g, function () { return ad("K1500000414"); }], [/Constitution(?!al)(?: of (?:the Republic of )?Kazakhstan)?/g, function () { return ad("K2600000000"); }]);
    else rules.push([/Трудов(?:ой|ого|ому|ым|ом) кодекс(?:а|е|у|ом)?(?: Республики Казахстан| РК)?/g, function () { return ad("K1500000414"); }], [/Конституци(?:я|и|ю|ей)(?: Республики Казахстан| РК)?/g, function () { return ad("K2600000000"); }]);
    rules.forEach(function (r) {
      html = splitAnchors(html, function (part) {
        if (!r[1]) return part.replace(r[0], function (m, pre, name) { return pre + extLink(L_URL("govkz"), name); });
        return part.replace(r[0], function (m) { return extLink(r[1](), m); });
      });
    });
    return html;
  }
  function splitAnchors(html, fn) {
    return html.split(/(<a\b[^>]*>[\s\S]*?<\/a>|<[^>]+>)/).map(function (part, i) { return i % 2 ? part : fn(part); }).join("");
  }
  function linkRefs(html, force) {
    return splitAnchors(splitAnchors(html, function (p) { return linkRefsPart(p, force); }), linkNamesPart);
  }
  function richK(text) { return linkRefs(esc(text), "K"); }
  function rich(text) {
    return linkRefs(esc(text).replace(/\{(TK|K|PU|PD|YP)\s?([0-9]+(?:-[0-9]+)?)?\}|\{K2\}/g, function (m, kind, n) {
      if (m === "{K2}") return lawLink("K2");
      return lawLink(kind, n) || m;
    }));
  }

  /* ---------------- DOM ---------------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var app = $("#app");
  var body = document.body;
  var mqMobile = window.matchMedia("(max-width: 900px)");

  function applyTheme() {
    var th = S.theme || (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "night" : "day");
    document.documentElement.setAttribute("data-theme", th);
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", th === "night" ? "#0C1A38" : "#0E7F80");
    var btn = $("#themeBtn");
    var label = th === "night" ? t("theme_to_day") : t("theme_to_night");
    btn.setAttribute("aria-label", label); btn.title = label;
  }
  function currentTheme() { return document.documentElement.getAttribute("data-theme"); }

  function renderChrome() {
    document.documentElement.lang = S.lang;
    document.title = "Qyran Enbek — " + t("tagline");
    $("#brandTag").textContent = t("tagline");
    $(".skip").textContent = S.lang === "en" ? "Skip to content" : (S.lang === "kk" ? "Мазмұнға өту" : "К содержанию");
    var tog = $("#navToggle"); tog.setAttribute("aria-label", t("menu")); tog.title = t("menu");
    var coins = $("#coins"); coins.title = t("feathers_title"); coins.setAttribute("aria-label", t("feathers_title") + ": " + S.feathers);
    $("#coinsNum").textContent = fmt(S.feathers);
    updateHud();
    [].forEach.call(document.querySelectorAll("#langSwitch button"), function (b) {
      b.setAttribute("aria-pressed", b.dataset.lang === S.lang ? "true" : "false");
    });
    $("#navList").setAttribute("aria-label", t("menu"));
    $("#navList").innerHTML = NAV.map(function (n) {
      if (n.sep) return '<div class="nav-sep" role="separator"></div>';
      return '<a href="#/' + n.id + '" data-id="' + n.id + '" title="' + esc(t("nav_" + n.id)) + '">' + I[n.icon] + "<span>" + esc(t("nav_" + n.id)) + "</span></a>";
    }).join("");
    applyTheme();
    renderFooter();
  }

  function renderFooter() {
    var src = QE.sources.map(function (s) {
      return '<li><a href="' + L_URL(s.key) + '" target="_blank" rel="noopener">' + esc(s[S.lang]) + "</a></li>";
    }).join("");
    $("#footer").innerHTML =
      '<div class="footer-inner">' +
      '<p class="disclaimer">' + esc(t("disclaimer")) + "</p>" +
      '<div class="footer-cols"><div><h4>' + esc(t("sources")) + "</h4><ul>" + src + "</ul></div>" +
      "<div><h4>Qyran Enbek</h4><ul>" +
      '<li><a href="#/privacy">' + esc(t("privacy")) + "</a></li>" +
      '<li><a href="#/help">' + esc(t("nav_help")) + "</a></li>" +
      "<li>" + esc(t("no_ads")) + "</li>" +
      "<li>" + esc(t("updated")) + "</li>" +
      "<li>© " + new Date().getFullYear() + " Qyran Enbek</li>" +
      "</ul></div></div></div>";
  }

  function highlightNav(name) {
    var map = { lesson: "lessons", cert: "shop" };
    var id = map[name] || name;
    [].forEach.call(document.querySelectorAll("#navList a"), function (a) {
      if (a.dataset.id === id) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }

  /* Боковая панель */
  function setNav(open) {
    if (mqMobile.matches) {
      body.classList.toggle("nav-open", open);
      $("#scrim").hidden = !open;
      $("#navToggle").setAttribute("aria-expanded", open ? "true" : "false");
    } else {
      S.navCollapsed = !open; save();
      body.classList.toggle("nav-collapsed", !open);
      $("#navToggle").setAttribute("aria-expanded", open ? "true" : "false");
    }
  }
  function syncNavMode() {
    body.classList.remove("nav-open"); $("#scrim").hidden = true;
    if (mqMobile.matches) { $("#navToggle").setAttribute("aria-expanded", "false"); }
    else { body.classList.toggle("nav-collapsed", !!S.navCollapsed); $("#navToggle").setAttribute("aria-expanded", S.navCollapsed ? "false" : "true"); }
  }

  /* ---------------- Награды и серия ---------------- */
  function addFeathers(n) {
    S.feathers += n; save();
    $("#coinsNum").textContent = fmt(S.feathers);
    var c = $("#coins"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
  }
  /* Жизни и бонусы */
  var MAXL = QE.config.maxLives, REGEN = QE.config.lifeRegenMin * 60000;
  function syncLives() {
    var now = Date.now(), changed = false;
    if (S.lives >= MAXL) { if (S.lives > MAXL) { S.lives = MAXL; changed = true; } }
    else {
      if (!S.lifeTs) { S.lifeTs = now; changed = true; }
      var n = Math.floor((now - S.lifeTs) / REGEN);
      if (n > 0) { S.lives = Math.min(MAXL, S.lives + n); S.lifeTs += n * REGEN; changed = true; }
    }
    if (changed) save();
  }
  function hasLives() { syncLives(); return S.lives > 0; }
  function freezeOn() { return S.freezeUntil > Date.now(); }
  function x2On() { return S.x2Until > Date.now(); }
  function nextLifeMs() { return S.lives >= MAXL ? 0 : Math.max(0, S.lifeTs + REGEN - Date.now()); }
  function loseLife() {
    if (freezeOn()) return "saved";
    syncLives();
    if (S.lives >= MAXL) S.lifeTs = Date.now();
    S.lives = Math.max(0, S.lives - 1); save(); updateHud();
    var el = $("#lives"); el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump");
    return "lost";
  }
  function lifeNote(res) {
    return '<div class="life-note ' + res + '">' + (res === "saved" ? '<img src="assets/items/freeze.webp" alt="" width="20" height="20"> ' + esc(t("life_saved")) : LIFE + " " + esc(t("life_lost"))) + "</div>";
  }
  function mmss(ms) { var s = Math.ceil(ms / 1000), m = Math.floor(s / 60); s = s % 60; return (m >= 60 ? Math.floor(m / 60) + ":" + String(m % 60).padStart(2, "0") : m) + ":" + String(s).padStart(2, "0"); }
  function updateHud() {
    syncLives();
    $("#livesNum").textContent = S.lives;
    var lv = $("#lives"); lv.title = t("lives_title"); lv.setAttribute("aria-label", t("lives") + ": " + S.lives + " / " + MAXL);
    var b = "";
    if (freezeOn()) b += '<span class="boost" title="' + esc(t("freeze_on")) + '"><img src="assets/items/freeze.webp" alt="" width="22" height="22">' + mmss(S.freezeUntil - Date.now()) + "</span>";
    if (x2On()) b += '<span class="boost" title="' + esc(t("x2_note")) + '"><img src="assets/items/x2.webp" alt="" width="22" height="22">' + mmss(S.x2Until - Date.now()) + "</span>";
    var bx = $("#boosts"); if (bx.innerHTML !== b) bx.innerHTML = b;
    var nl = $("#nlTimer"); if (nl) nl.textContent = S.lives >= MAXL ? "—" : mmss(nextLifeMs());
    [].forEach.call(document.querySelectorAll("[data-live-left]"), function (el) {
      var until = S[el.dataset.liveLeft]; el.textContent = until > Date.now() ? t("active_left") + " " + mmss(until - Date.now()) : "";
    });
  }
  function noLivesHtml() {
    return '<div class="lesson-card done-screen">' + mascot("cheer sad") + "<h1>" + esc(t("no_lives_title")) + "</h1>" +
      '<p class="muted" style="max-width:46ch;margin:0 auto 10px">' + esc(t("mascot_nolives")) + "</p>" +
      '<p class="small">' + esc(t("no_lives_text")) + "</p>" +
      '<p class="big-timer">' + LIFE + ' <span>' + esc(t("next_life")) + ' <b id="nlTimer">' + mmss(nextLifeMs()) + "</b></span></p>" +
      '<div class="btn-row" style="justify-content:center;margin-top:16px"><a class="btn" href="#/shop">' + esc(t("to_shop")) + '</a><a class="btn btn-ghost" href="#/lessons">' + esc(t("to_lessons")) + "</a></div></div>";
  }

  function dayKey(d) { d = d || new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function daysBetween(a, b) {
    var pa = a.split("-").map(Number), pb = b.split("-").map(Number);
    return Math.round((new Date(pb[0], pb[1] - 1, pb[2]) - new Date(pa[0], pa[1] - 1, pa[2])) / 86400000);
  }
  function touchStreak() {
    var today = dayKey();
    var st = S.streak;
    if (st.last === today) return;
    if (!st.last) st.count = 1;
    else {
      var gap = daysBetween(st.last, today);
      if (gap === 1) st.count += 1;
      else st.count = 1;
    }
    st.last = today; save();
  }
  function currentStreak() {
    var st = S.streak; if (!st.last) return 0;
    var gap = daysBetween(st.last, dayKey());
    if (gap <= 1) return st.count;
    return 0;
  }
  function toast(msg) {
    var el = $("#toast"); el.textContent = msg; el.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(function () { el.classList.remove("show"); }, 2600);
  }
  function featherTag(n) { return '<span class="price">' + COIN + "+" + n + "</span>"; }

  /* ---------------- Маршрутизация ---------------- */
  var routes = {
    home: renderHome, rights: renderRights, situations: renderSituations, lessons: renderLessons,
    lesson: renderLesson, tasks: renderTasks, calc: renderCalc, shop: renderShop, help: renderHelp,
    privacy: renderPrivacy, cert: renderCert
  };
  function go(path) { location.hash = "#/" + path; }
  function route() {
    var h = location.hash.replace(/^#\/?/, "") || "home";
    var parts = h.split("/");
    var fn = routes[parts[0]] || renderHome;
    fn(parts[1], parts[2]);
    highlightNav(routes[parts[0]] ? parts[0] : "home");
    if (mqMobile.matches) setNav(false);
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }

  /* ---------------- Главная ---------------- */
  function renderHome() {
    var h = L().home;
    var qIcons = { situations: "situations", lessons: "lessons", calc: "calc", help: "help" };
    var doneCount = Object.keys(S.done).length;
    var taskCount = Object.keys(S.tasks).length;
    app.innerHTML =
      '<section class="hero hero-split"><div>' +
      '<div class="eyebrow">' + esc(t("tagline")) + "</div>" +
      "<h1>" + esc(h.title) + "</h1>" +
      '<p class="lead">' + rich(h.lead) + "</p>" +
      '<div class="btn-row"><a class="btn" href="#/situations">' + esc(h.quick[0].title) + '</a><a class="btn btn-ghost" href="#/lessons">' + esc(h.quick[1].title) + "</a></div>" +
      "</div>" + mascot("hero-mascot") + "</section>" +
      "<h2>" + esc(t("quick")) + "</h2>" +
      '<div class="grid grid-2 quick">' + h.quick.map(function (q) {
        return '<a href="#/' + q.route + '"><div class="q-ico">' + I[qIcons[q.route]] + "</div><h3>" + esc(q.title) + "</h3><p>" + esc(q.text) + "</p></a>";
      }).join("") + "</div>" +
      "<h2>" + esc(t("for_whom")) + "</h2>" +
      '<div class="chips">' + h.sectors.map(function (s) { return '<span class="chip">' + esc(s) + "</span>"; }).join("") + "</div>" +
      '<p class="muted small" style="margin-top:14px;max-width:70ch">' + rich(h.sectors_note) + "</p>" +
      "<h2>" + esc(t("progress")) + "</h2>" +
      '<div class="card">' +
      '<div class="stats">' +
      '<div class="stat"><b>' + fmt(S.feathers) + "</b><span>" + esc(t("coins_label")) + "</span></div>" +
      '<div class="stat"><b>' + S.lives + " / " + MAXL + "</b><span>" + esc(t("lives")) + "</span></div>" +
      '<div class="stat"><b>' + currentStreak() + "</b><span>" + esc(t("streak")) + "</span></div>" +
      '<div class="stat"><b>' + doneCount + " " + esc(t("from")) + " " + L().lessons.length + "</b><span>" + esc(t("lessons_done")) + "</span></div>" +
      '<div class="stat"><b>' + taskCount + " " + esc(t("from")) + " " + L().tasks.length + "</b><span>" + esc(t("tasks_done")) + "</span></div>" +
      "</div>" +
      '<div class="skin-now">' + mascot("skin-thumb") + "<div><h3 style=\"margin:0\">" + esc(t("current_skin")) + '</h3><p class="muted small" style="margin:0 0 8px">' + esc(L().shop.skins[S.skin]) + '</p><a class="btn btn-sm btn-ghost" href="#/shop">' + esc(t("skins_title")) + "</a></div></div>" +
      '<div class="btn-row" style="margin-top:18px"><button class="btn btn-ghost btn-sm" id="resetBtn">' + esc(t("reset")) + "</button></div>" +
      "</div>";
    var armed = false;
    $("#resetBtn").addEventListener("click", function () {
      if (!armed) { armed = true; this.textContent = t("reset_confirm"); return; }
      var keep = { lang: S.lang, theme: S.theme, navCollapsed: S.navCollapsed };
      S = JSON.parse(JSON.stringify(DEFAULTS));
      S.lang = keep.lang; S.theme = keep.theme; S.navCollapsed = keep.navCollapsed;
      save(); renderChrome(); renderHome(); updateHud();
    });
  }

  /* ---------------- Мои права ---------------- */
  function renderRights() {
    var r = L().rights;
    app.innerHTML =
      '<div class="eyebrow">' + esc(t("nav_rights")) + "</div><h1>" + esc(t("rights_title")) + "</h1>" +
      '<p class="lead">' + rich(r.lead) + "</p>" +
      "<h2>" + rich(r.constTitle) + "</h2>" +
      '<p class="muted small">' + rich(r.constNote) + ' <a href="' + L_URL("constitution") + '" target="_blank" rel="noopener">' + esc(t("source_link")) + "</a></p>" +
      '<div class="card"><div class="law-list">' + r.constItems.map(function (c) {
        return '<div class="law-item"><div><span class="ref">' + richK(c.ref) + "</span></div><div>" + rich(c.text) + "</div></div>";
      }).join("") + "</div></div>" +
      "<h2>" + rich(r.codeTitle) + "</h2>" +
      '<div class="card"><ul class="ticks">' + r.codeItems.map(function (x) { return "<li>" + rich(x) + "</li>"; }).join("") + "</ul>" +
      '<p class="small" style="margin:12px 0 0"><a href="' + L_URL("code") + '" target="_blank" rel="noopener">' + esc(t("source_link")) + "</a></p></div>" +
      "<h2>" + rich(r.employerTitle) + "</h2>" +
      '<div class="card"><ul class="ticks">' + r.employerItems.map(function (x) { return "<li>" + rich(x) + "</li>"; }).join("") + "</ul></div>" +
      "<h2>" + esc(r.dataTitle) + "</h2>" +
      '<div class="card"><ul class="ticks">' + r.dataItems.map(function (x) { return "<li>" + rich(x) + "</li>"; }).join("") + "</ul>" +
      '<p class="small" style="margin:12px 0 0"><a href="' + L_URL("pdata") + '" target="_blank" rel="noopener">' + esc(t("source_link")) + "</a></p></div>";
  }

  /* ---------------- Моя ситуация ---------------- */
  var currentSit = null;
  function renderSituations() {
    var list = L().situations;
    if (!currentSit || !list.some(function (s) { return s.id === currentSit; })) currentSit = list[0].id;
    var s = list.filter(function (x) { return x.id === currentSit; })[0];
    function col(title, icon, items) {
      return '<div class="card"><h3>' + I[icon] + esc(title) + '</h3><ul class="ticks">' +
        items.map(function (i) { return "<li>" + rich(i) + "</li>"; }).join("") + "</ul></div>";
    }
    app.innerHTML =
      '<div class="eyebrow">' + esc(t("nav_situations")) + "</div><h1>" + esc(t("situations_title")) + "</h1>" +
      '<p class="lead">' + esc(t("situations_lead")) + "</p>" +
      '<div class="sit-picker" role="group">' + list.map(function (x) {
        return '<button data-sit="' + x.id + '" aria-pressed="' + (x.id === currentSit) + '">' + esc(x.title) + "</button>";
      }).join("") + "</div>" +
      "<h2 style=\"margin-top:0\">" + esc(s.title) + "</h2>" +
      '<div class="sit-cols">' + col(t("law"), "scales", s.law) + col(t("steps"), "list", s.steps) + col(t("where"), "help", s.where) + "</div>" +
      '<div class="btn-row" style="margin-top:22px"><a class="btn" href="#/help">' + esc(t("go_help")) + '</a><a class="btn btn-ghost" href="#/calc">' + esc(t("nav_calc")) + "</a></div>";
    [].forEach.call(app.querySelectorAll("[data-sit]"), function (b) {
      b.addEventListener("click", function () { currentSit = b.dataset.sit; renderSituations(); });
    });
  }

  /* ---------------- Путь уроков ---------------- */
  function isUnlocked(i) { var ls = L().lessons; return i === 0 || !!S.done[ls[i - 1].id]; }
  function renderLessons() {
    var ls = L().lessons;
    var firstOpen = -1;
    ls.forEach(function (l, i) { if (firstOpen < 0 && !S.done[l.id] && isUnlocked(i)) firstOpen = i; });
    app.innerHTML =
      '<div class="eyebrow">' + esc(t("nav_lessons")) + "</div><h1>" + esc(t("lessons_title")) + "</h1>" +
      '<p class="lead">' + esc(t("lessons_lead")) + "</p>" +
      '<div class="mascot-hero">' + mascot() + '<div class="bubble"><b>Qyran</b>' + esc(t("mascot_hi")) + "</div></div>" +
      '<div class="chips" style="margin-bottom:10px"><span class="chip">' + COIN + " " + esc(t("coins_label")) + ": <b>" + fmt(S.feathers) + "</b></span>" +
      '<span class="chip" title="' + esc(t("lives_title")) + '">' + LIFE + " " + esc(t("lives")) + ": <b>" + S.lives + " / " + MAXL + "</b></span>" +
      (freezeOn() ? '<span class="chip"><img class="coin" src="assets/items/freeze.webp" alt=""> ' + esc(t("freeze_on")) + ' <b data-live-left="freezeUntil"></b></span>' : "") +
      (x2On() ? '<span class="chip"><img class="coin" src="assets/items/x2.webp" alt=""> ' + esc(t("x2_note")) + ' <b data-live-left="x2Until"></b></span>' : "") +
      '<span class="chip">' + I.flame.replace("<svg", '<svg width="16" height="16"') + " " + esc(t("streak")) + ": <b>" + currentStreak() + "</b></span>" +
      '<span class="chip">' + esc(t("lessons_done")) + ": <b>" + Object.keys(S.done).length + " " + esc(t("from")) + " " + ls.length + "</b></span>" +
      '<span class="chip">' + I.bulb.replace("<svg", '<svg width="16" height="16"') + " " + esc(t("you_have")) + ": <b>" + S.hints + "</b> " + esc(t("hints_left")) + "</span></div>" +
      '<div class="path">' + ls.map(function (l, i) {
        var done = !!S.done[l.id], open = isUnlocked(i);
        var cls = done ? "is-done" : (open ? "is-open" : "is-locked");
        if (i === firstOpen) cls += " is-current";
        var ico = done ? I.check : (open ? I[LESSON_ICONS[l.id]] : I.lock);
        var href = open ? ' href="#/lesson/' + l.id + '"' : ' aria-disabled="true" title="' + esc(t("locked")) + '"';
        return '<a class="path-node ' + cls + '"' + href + '><div class="node-circle">' + ico + '</div><div class="node-text"><b>' +
          esc(t("lesson")) + " " + (i + 1) + ". " + esc(l.title) + "</b><span>" + esc(done ? t("done") + " · " + l.short : (open ? l.short : t("locked"))) + "</span></div></a>";
      }).join("") + "</div>";
    [].forEach.call(app.querySelectorAll(".path-node.is-locked"), function (a) {
      a.addEventListener("click", function (e) { e.preventDefault(); toast(t("mascot_locked")); });
    });
  }

  /* ---------------- Урок ---------------- */
  function renderLesson(id) {
    var ls = L().lessons;
    var idx = -1; ls.forEach(function (l, i) { if (l.id === id) idx = i; });
    if (idx < 0 || !isUnlocked(idx)) { go("lessons"); return; }
    if (!hasLives()) { app.innerHTML = noLivesHtml(); return; }
    var lesson = ls[idx];
    var total = lesson.questions.length;
    var phase = "theory", ti = 0, queue = lesson.questions.map(function (_, i) { return i; });
    var solved = 0, mistakes = 0, wrongOnce = {};

    function top(pct) {
      return '<div class="lesson-top"><a class="icon-btn" style="border-color:var(--line);color:var(--text)" href="#/lessons" aria-label="' + esc(t("back")) + '" title="' + esc(t("back")) + '"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></a>' +
        '<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(pct) + '"><i style="width:' + pct + '%"></i></div>' +
        '<span class="lesson-lives" title="' + esc(t("lives_title")) + '">' + (freezeOn() ? '<img class="coin" src="assets/items/freeze.webp" alt="">' : LIFE) + "<b>" + S.lives + "</b></span></div>";
    }

    function drawTheory() {
      var pct = (ti / (lesson.theory.length + total)) * 100;
      app.innerHTML = top(pct) + '<div class="lesson-card"><div class="eyebrow">' + esc(t("lesson")) + " " + (idx + 1) + " · " + esc(t("theory")) + "</div>" +
        "<h1>" + esc(lesson.title) + "</h1>" +
        '<div class="mascot-talk">' + mascot("talk") + '<div class="bubble big-bubble"><div class="theory-count">Qyran · ' + (ti + 1) + " / " + lesson.theory.length + "</div>" +
        (ti === 0 ? '<p class="small muted" style="margin:0 0 6px">' + esc(t("mascot_intro")) + " «" + esc(lesson.title) + "»</p>" : "") +
        '<p class="theory-point">' + rich(lesson.theory[ti]) + "</p></div></div>" +
        '<div class="lesson-actions">' + (ti > 0 ? '<button class="btn btn-ghost" id="prevT">' + esc(t("back")) + "</button>" : "<span></span>") +
        '<button class="btn" id="nextT">' + esc(ti < lesson.theory.length - 1 ? t("next") : t("start")) + "</button></div></div>";
      $("#nextT").addEventListener("click", function () {
        if (ti < lesson.theory.length - 1) { ti++; drawTheory(); } else { phase = "quiz"; drawQ(); }
      });
      if ($("#prevT")) $("#prevT").addEventListener("click", function () { ti--; drawTheory(); });
      $("#nextT").focus();
    }

    function drawQ() {
      if (!queue.length) { finish(); return; }
      var qi = queue[0], q = lesson.questions[qi];
      var pct = ((lesson.theory.length + solved) / (lesson.theory.length + total)) * 100;
      var prompt = q.type === "tf" ? t("tf_prompt") : (q.type === "match" ? t("match_prompt") : "");
      var qn = Math.min(solved + 1, total);
      var html = top(pct) + '<div class="lesson-card"><div class="eyebrow">' + esc(t("test_label")) + " · " + esc(t("lesson")) + " " + (idx + 1) + " · " + esc(t("q_of").replace("{n}", qn).replace("{m}", total)) + "</div>" +
        (prompt ? '<p class="small muted" style="margin:-4px 0 8px">' + esc(prompt) + "</p>" : "") + '<div class="q-title">' + esc(q.q) + "</div>";
      if (q.type === "match") {
        var right = q.pairs.map(function (p, i) { return i; });
        shuffle(right);
        html += '<div class="match"><div class="col">' + q.pairs.map(function (p, i) {
          return '<button class="opt" data-l="' + i + '">' + esc(p[0]) + "</button>";
        }).join("") + '</div><div class="col">' + right.map(function (i) {
          return '<button class="opt" data-r="' + i + '">' + esc(q.pairs[i][1]) + "</button>";
        }).join("") + "</div></div>";
      } else {
        var opts = q.type === "tf" ? [t("t_true"), t("t_false")] : q.options;
        html += '<div class="options" role="group">' + opts.map(function (o, i) {
          return '<button class="opt" data-i="' + i + '" aria-pressed="false">' + esc(o) + "</button>";
        }).join("") + "</div>";
      }
      html += '<div class="feedback" id="fb" aria-live="polite"></div><div class="lesson-actions">';
      html += (q.type === "choice" && q.options.length > 2) ?
        '<button class="btn btn-ghost btn-sm" id="hintBtn"' + (S.hints > 0 ? "" : " disabled") + ">" + I.bulb.replace("<svg", '<svg width="18" height="18"') + " " + esc(t("hint")) + " (" + S.hints + ")</button>" : "<span></span>";
      html += q.type === "match" ? '<button class="btn" id="goBtn" hidden>' + esc(t("next")) + "</button>" : '<button class="btn" id="goBtn" disabled>' + esc(t("check")) + "</button>";
      html += "</div></div>";
      app.innerHTML = html;

      var fb = $("#fb"), goBtn = $("#goBtn");
      function showFb(ok, lifeRes) {
        fb.className = "feedback show with-mascot " + (ok ? "ok" : "bad");
        fb.innerHTML = mascot("mini") + "<div><b>" + esc(pick(ok ? t("mascot_ok") : t("mascot_bad"))) + "</b>" + rich(q.why) + (ok ? "" : '<div class="small muted" style="margin-top:6px">' + esc(t("retry_later")) + "</div>" + lifeNote(lifeRes)) + "</div>";
        var ll = app.querySelector(".lesson-lives b"); if (ll) ll.textContent = S.lives;
      }
      function advance(ok) {
        queue.shift();
        if (ok) solved++; else queue.push(qi);
        if (!ok && S.lives <= 0) { app.innerHTML = noLivesHtml(); return; }
        drawQ();
      }

      if (q.type === "match") {
        var selL = null, matched = 0, hadError = false;
        [].forEach.call(app.querySelectorAll("[data-l]"), function (b) {
          b.addEventListener("click", function () {
            if (b.classList.contains("is-matched")) return;
            [].forEach.call(app.querySelectorAll("[data-l]"), function (x) { x.setAttribute("aria-pressed", "false"); });
            b.setAttribute("aria-pressed", "true"); selL = b.dataset.l;
          });
        });
        [].forEach.call(app.querySelectorAll("[data-r]"), function (b) {
          b.addEventListener("click", function () {
            if (selL == null || b.classList.contains("is-matched")) return;
            var lb = app.querySelector('[data-l="' + selL + '"]');
            if (b.dataset.r === selL) {
              lb.classList.add("is-matched"); b.classList.add("is-matched");
              lb.disabled = b.disabled = true; lb.setAttribute("aria-pressed", "false");
              selL = null; matched++;
              if (matched === q.pairs.length) {
                if (hadError && !wrongOnce[qi]) { wrongOnce[qi] = true; mistakes++; }
                fb.className = "feedback show ok with-mascot"; fb.innerHTML = mascot("mini") + "<div><b>" + esc(pick(t("mascot_ok"))) + "</b>" + rich(q.why) + "</div>";
                goBtn.hidden = false; goBtn.focus();
              }
            } else {
              if (!hadError) {
                var res = loseLife();
                fb.className = "feedback show bad"; fb.innerHTML = lifeNote(res);
                var ll = app.querySelector(".lesson-lives b"); if (ll) ll.textContent = S.lives;
                if (S.lives <= 0) { setTimeout(function () { app.innerHTML = noLivesHtml(); }, 900); }
              }
              hadError = true;
              b.classList.add("is-wrong"); lb.classList.add("is-wrong");
              setTimeout(function () { b.classList.remove("is-wrong"); lb.classList.remove("is-wrong"); }, 600);
            }
          });
        });
        goBtn.addEventListener("click", function () { queue.shift(); solved++; drawQ(); });
        return;
      }

      var picked = null, checked = false, lastOk = false;
      var optBtns = app.querySelectorAll("[data-i]");
      [].forEach.call(optBtns, function (b) {
        b.addEventListener("click", function () {
          if (checked) return;
          [].forEach.call(optBtns, function (x) { x.setAttribute("aria-pressed", "false"); });
          b.setAttribute("aria-pressed", "true"); picked = +b.dataset.i; goBtn.disabled = false;
        });
      });
      var hb = $("#hintBtn");
      if (hb) hb.addEventListener("click", function () {
        if (S.hints <= 0 || checked) return;
        var wrongs = [].filter.call(optBtns, function (b) { return +b.dataset.i !== q.a && !b.classList.contains("is-hidden"); });
        if (wrongs.length < 2) return;
        var w = wrongs[Math.floor(Math.random() * wrongs.length)];
        w.classList.add("is-hidden"); w.disabled = true;
        if (picked === +w.dataset.i) { picked = null; goBtn.disabled = true; w.setAttribute("aria-pressed", "false"); }
        S.hints--; save(); hb.disabled = true;
        hb.innerHTML = I.bulb.replace("<svg", '<svg width="18" height="18"') + " " + esc(t("hint")) + " (" + S.hints + ")";
      });
      goBtn.addEventListener("click", function () {
        if (!checked) {
          if (picked == null) return;
          checked = true; lastOk = picked === q.a;
          [].forEach.call(optBtns, function (b) {
            b.disabled = true;
            var i = +b.dataset.i;
            if (i === q.a && lastOk) b.classList.add("is-right");
            if (i === picked && !lastOk) b.classList.add("is-wrong");
          });
          if (!lastOk && !wrongOnce[qi]) { wrongOnce[qi] = true; mistakes++; }
          showFb(lastOk, lastOk ? null : loseLife());
          if (hb) hb.disabled = true;
          goBtn.textContent = t("next"); goBtn.focus();
        } else advance(lastOk);
      });
    }

    function finish() {
      var first = !S.done[lesson.id];
      var reward = first ? 10 + (mistakes === 0 ? 5 : 0) : 2;
      var doubled = x2On(); if (doubled) reward *= 2;
      S.done[lesson.id] = true; save();
      touchStreak();
      addFeathers(reward);
      var next = ls[idx + 1];
      app.innerHTML = top(100) + '<div class="lesson-card done-screen">' + mascot("cheer") +
        "<h1>" + esc(t("lesson_done")) + "</h1>" +
        '<p class="muted">' + esc(t("mascot_done")) + '</p><div class="big"><img class="coin coin-big" src="assets/coin.webp" alt="" width="56" height="56">+' + reward + "</div>" +
        (doubled ? '<p class="x2-tag"><img src="assets/items/x2.webp" alt="" width="28" height="28"> ' + esc(t("x2_note")) + "</p>" : "") +
        '<p class="muted small">' + (first ? (mistakes === 0 ? esc(t("perfect")) + " +5" : "") : esc(t("repeat_reward"))) + "</p>" +
        '<p class="small">' + I.flame.replace("<svg", '<svg width="16" height="16" style="vertical-align:-3px"') + " " + esc(t("streak")) + ": <b>" + currentStreak() + "</b></p>" +
        '<div class="btn-row" style="justify-content:center;margin-top:20px">' +
        (next ? '<a class="btn" href="#/lesson/' + next.id + '">' + esc(t("continue")) + "</a>" : "") +
        '<a class="btn ' + (next ? "btn-ghost" : "") + '" href="#/lessons">' + esc(t("to_lessons")) + "</a></div></div>";
    }

    drawTheory();
  }

  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }

  /* ================= ИГРЫ РАЗДЕЛА «ЗАДАЧИ» ================= */
  var GAME_IDS = ["swipe", "memory", "hero", "order", "sort"];
  var GAME_ICONS = {
    swipe: '<svg viewBox="0 0 48 48"><rect x="13" y="8" width="22" height="30" rx="4" transform="rotate(-8 24 23)"/><path d="M6 40l-4-4 4-4M42 40l4-4-4-4M2 36h12M34 36h12"/></svg>',
    memory: '<svg viewBox="0 0 48 48"><rect x="5" y="7" width="16" height="20" rx="3"/><rect x="27" y="7" width="16" height="20" rx="3"/><rect x="5" y="31" width="16" height="12" rx="3"/><rect x="27" y="31" width="16" height="12" rx="3"/><path d="M13 13v8M35 13l-3 8h6z"/></svg>',
    hero: '<svg viewBox="0 0 48 48"><circle cx="18" cy="15" r="7"/><path d="M5 42c1-9 6-14 13-14s12 5 13 14"/><path d="M32 8h12v9h-7l-4 4v-4h-1z"/></svg>',
    order: '<svg viewBox="0 0 48 48"><rect x="16" y="6" width="26" height="9" rx="2"/><rect x="16" y="20" width="26" height="9" rx="2"/><rect x="16" y="34" width="26" height="9" rx="2"/><path d="M7 8v6M5 22h4l-4 5h4M5 35h4l-2 3 2 3H5"/></svg>',
    sort: '<svg viewBox="0 0 48 48"><path d="M4 26h18l-2 16H6zM26 26h18l-2 16H28z"/><rect x="16" y="4" width="16" height="11" rx="2"/><path d="M24 15v6M20 18l4 4 4-4"/></svg>',
    cases: '<svg viewBox="0 0 48 48"><path d="M18 6h12v6H18z"/><path d="M14 9H8v33h32V9h-6"/><path d="M16 26l5 5 11-11"/></svg>'
  };
  function GU() { return L().games.ui; }
  function gameDone(g, lv) { return !!(S.games && S.games[g] && S.games[g][lv]); }
  function gameProgress(g) { var n = 0; for (var i = 0; i < 10; i++) if (gameDone(g, i)) n++; return n; }
  window._gameKey = null;
  document.addEventListener("keydown", function (e) { if (window._gameKey) window._gameKey(e); });

  function gameHeader(g, lv) {
    var les = L().lessons[lv];
    return '<div class="game-top"><a class="btn btn-ghost btn-sm" href="#/tasks/' + g + '">← ' + esc(GU().back_levels) + "</a>" +
      '<span class="lesson-lives" title="' + esc(t("lives_title")) + '">' + (freezeOn() ? '<img class="coin" src="assets/items/freeze.webp" alt="">' : LIFE) + '<b id="gLives">' + S.lives + "</b></span></div>" +
      '<div class="eyebrow">' + esc(GU()[g]) + " · " + esc(GU().level) + " " + (lv + 1) + "</div>" +
      "<h1 class=\"game-h1\">" + esc(les.title) + "</h1>";
  }
  function gameNoLives() {
    return noLivesHtml().replace('href="#/lessons">' + esc(t("to_lessons")), 'href="#/tasks">' + esc(GU().all_games));
  }
  function gameWrong(fb, extra) {
    var res = loseLife();
    var gl = $("#gLives"); if (gl) gl.textContent = S.lives;
    fb.className = "feedback show bad with-mascot";
    fb.innerHTML = mascot("mini") + "<div><b>" + esc(pick(t("mascot_bad"))) + "</b>" + (extra || "") + lifeNote(res) + "</div>";
    if (S.lives <= 0) setTimeout(function () { window._gameKey = null; app.innerHTML = gameNoLives(); }, 1300);
  }
  function finishGame(g, lv, mistakes, statsHtml) {
    window._gameKey = null;
    if (!S.games) S.games = {};
    if (!S.games[g]) S.games[g] = {};
    var first = !S.games[g][lv];
    var reward = first ? 10 + (mistakes === 0 ? 5 : 0) : 2;
    S.games[g][lv] = true; save(); touchStreak(); addFeathers(reward);
    app.innerHTML = '<div class="lesson-card done-screen">' + mascot("cheer") + "<h1>" + esc(GU().level_done) + "</h1>" +
      '<p class="muted">' + esc(GU()[g]) + " · " + esc(GU().level) + " " + (lv + 1) + "</p>" +
      '<div class="big"><img class="coin coin-big" src="assets/coin.webp" alt="" width="56" height="56">+' + reward + "</div>" +
      '<p class="muted small">' + (first ? (mistakes === 0 ? esc(GU().perfect) : "") : esc(t("repeat_reward"))) + "</p>" +
      (statsHtml || "") +
      '<div class="btn-row" style="justify-content:center;margin-top:20px">' +
      (lv < 9 ? '<a class="btn" href="#/tasks/' + g + "/" + (lv + 2) + '">' + esc(GU().next_level) + "</a>" : "") +
      '<a class="btn btn-ghost" href="#/tasks/' + g + "/" + (lv + 1) + '" id="againBtn">' + esc(GU().play_again) + "</a>" +
      '<a class="btn btn-ghost" href="#/tasks/' + g + '">' + esc(GU().back_levels) + "</a></div></div>";
    var ab = $("#againBtn"); if (ab) ab.addEventListener("click", function (e) { e.preventDefault(); renderTasks(g, String(lv + 1)); });
  }

  function renderTasks(g, lvArg) {
    window._gameKey = null;
    if (g === "cases") { renderCases(); return; }
    if (GAME_IDS.indexOf(g) > -1) {
      var lv = parseInt(lvArg, 10);
      if (lv >= 1 && lv <= 10) { playGame(g, lv - 1); return; }
      renderLevels(g); return;
    }
    var tiles = GAME_IDS.concat(["cases"]).map(function (id) {
      var prog = id === "cases" ? Object.keys(S.tasks).length + " / " + L().tasks.length : gameProgress(id) + " / 10";
      return '<a class="game-tile gt-' + id + '" href="#/tasks/' + id + '"><div class="gt-ico">' + GAME_ICONS[id] + "</div>" +
        "<div><h3>" + esc(GU()[id]) + "</h3><p>" + esc(GU()[id + "_d"]) + '</p><span class="chip">' + esc(prog) + "</span></div></a>";
    }).join("");
    app.innerHTML = '<div class="eyebrow">' + esc(t("nav_tasks")) + "</div><h1>" + esc(GU().title) + "</h1>" +
      '<div class="mascot-hero">' + mascot() + '<div class="bubble"><b>Qyran</b>' + esc(GU().lead) + "</div></div>" +
      '<div class="chips" style="margin-bottom:18px"><span class="chip">' + COIN + " " + esc(t("coins_label")) + ": <b>" + fmt(S.feathers) + '</b></span><span class="chip">' + LIFE + " " + esc(t("lives")) + ": <b>" + S.lives + " / " + MAXL + "</b></span></div>" +
      '<div class="game-grid">' + tiles + "</div>";
  }

  function renderLevels(g) {
    var ls = L().lessons;
    app.innerHTML = '<a class="btn btn-ghost btn-sm" href="#/tasks">← ' + esc(GU().all_games) + "</a>" +
      '<div class="game-intro"><div class="gt-ico big">' + GAME_ICONS[g] + '</div><div><div class="eyebrow" style="margin-top:14px">' + esc(t("nav_tasks")) + "</div><h1>" + esc(GU()[g]) + '</h1><p class="lead">' + esc(GU()[g + "_d"]) + "</p></div></div>" +
      '<div class="level-grid">' + ls.map(function (l, i) {
        var d = gameDone(g, i);
        return '<a class="level-tile' + (d ? " is-done" : "") + '" href="#/tasks/' + g + "/" + (i + 1) + '"><span class="lv-num">' + (d ? I.check : (i + 1)) + "</span>" +
          '<span class="lv-text"><small>' + esc(GU().level) + " " + (i + 1) + (d ? " · " + esc(GU().done) : "") + "</small><b>" + esc(l.title) + "</b></span></a>";
      }).join("") + "</div>";
  }

  function playGame(g, lv) {
    if (g !== "memory" && !hasLives()) { app.innerHTML = gameNoLives(); return; }
    ({ swipe: playSwipe, memory: playMemory, hero: playHero, order: playOrder, sort: playSort })[g](lv);
  }

  /* ---------- 1. Законно или нет? ---------- */
  function playSwipe(lv) {
    var cards = shuffle(L().games.swipe[lv].slice()), i = 0, mistakes = 0, right = 0;
    function draw() {
      if (i >= cards.length) {
        finishGame("swipe", lv, mistakes, '<p>' + esc(GU().score) + ": <b>" + right + " / " + cards.length + "</b></p>");
        return;
      }
      var c = cards[i], answered = false;
      app.innerHTML = gameHeader("swipe", lv) +
        '<div class="progress" style="margin-bottom:18px"><i style="width:' + (i / cards.length * 100) + '%"></i></div>' +
        '<p class="small muted">' + esc(GU().swipe_hint) + "</p>" +
        '<div class="swipe-stage"><div class="swipe-under"></div><div class="swipe-card" id="sc" tabindex="0">' +
        '<span class="stamp st-legal">' + esc(GU().legal) + '</span><span class="stamp st-illegal">' + esc(GU().illegal) + "</span>" +
        '<div class="sc-count">' + (i + 1) + " / " + cards.length + '</div><p class="sc-text">' + esc(c.t) + "</p>" +
        '<div class="sc-ref">' + rich(c.ref) + "</div></div></div>" +
        '<div class="swipe-btns"><button class="btn btn-ghost sw-no" id="swNo">← ' + esc(GU().illegal) + '</button><button class="btn sw-yes" id="swYes">' + esc(GU().legal) + " →</button></div>" +
        '<div class="feedback" id="fb" aria-live="polite"></div><div class="lesson-actions"><span></span><button class="btn" id="swNext" hidden>' + esc(t("next")) + "</button></div>";
      var card = $("#sc"), fb = $("#fb");
      function decide(saysLegal) {
        if (answered) return; answered = true;
        var ok = saysLegal === c.legal;
        card.style.transform = "";
        card.style.setProperty("--legal", saysLegal ? 1 : 0); card.style.setProperty("--illegal", saysLegal ? 0 : 1);
        card.classList.add(ok ? "res-ok" : "res-bad");
        $("#swNo").disabled = $("#swYes").disabled = true;
        var verdict = "<b>" + esc(c.legal ? GU().it_legal : GU().it_illegal) + ".</b> " + esc(c.why) + " " + rich(c.ref);
        if (ok) {
          right++;
          fb.className = "feedback show ok with-mascot";
          fb.innerHTML = mascot("mini") + "<div><b>" + esc(pick(t("mascot_ok"))) + "</b>" + verdict + "</div>";
        } else { mistakes++; gameWrong(fb, verdict); if (S.lives <= 0) return; }
        var nb = $("#swNext"); nb.hidden = false; nb.focus();
      }
      $("#swNo").addEventListener("click", function () { decide(false); });
      $("#swYes").addEventListener("click", function () { decide(true); });
      function next() { card.classList.add(card.style.getPropertyValue("--legal") == 1 ? "fly-right" : "fly-left"); setTimeout(function () { i++; draw(); }, 280); }
      $("#swNext").addEventListener("click", next);
      window._gameKey = function (e) {
        if (e.key === "ArrowLeft") decide(false);
        else if (e.key === "ArrowRight") decide(true);
        else if (e.key === "Enter" && answered && !$("#swNext").hidden) next();
      };
      var sx = null, dx = 0;
      card.addEventListener("pointerdown", function (e) {
        if (answered || e.target.closest("a")) return;
        sx = e.clientX; dx = 0; card.setPointerCapture(e.pointerId); card.classList.add("dragging");
      });
      card.addEventListener("pointermove", function (e) {
        if (sx === null) return;
        dx = e.clientX - sx;
        card.style.transform = "translateX(" + dx + "px) rotate(" + (dx / 18) + "deg)";
        card.style.setProperty("--legal", Math.max(0, Math.min(1, dx / 110)));
        card.style.setProperty("--illegal", Math.max(0, Math.min(1, -dx / 110)));
      });
      function end() {
        if (sx === null) return; sx = null; card.classList.remove("dragging");
        if (Math.abs(dx) > 90) { card.style.transform = ""; decide(dx > 0); }
        else { card.style.transform = ""; card.style.setProperty("--legal", 0); card.style.setProperty("--illegal", 0); }
      }
      card.addEventListener("pointerup", end); card.addEventListener("pointercancel", end);
    }
    draw();
  }

  /* ---------- 2. Найди пару ---------- */
  function playMemory(lv) {
    var pairs = L().games.pairs[lv];
    var deck = shuffle(pairs.reduce(function (acc, p, k) { acc.push({ id: k, kind: "a", text: p.a }, { id: k, kind: "b", text: p.b }); return acc; }, []));
    var open = [], matched = {}, moves = 0, misses = 0, busy = false;
    app.innerHTML = gameHeader("memory", lv) +
      '<p class="small muted">' + esc(GU().memory_d) + " " + esc(GU().memory_hint) + "</p>" +
      '<div class="chips" style="margin-bottom:14px"><span class="chip">' + esc(GU().moves) + ': <b id="mMoves">0</b></span><span class="chip">' + esc(GU().pairs_found) + ': <b id="mFound">0</b> / ' + pairs.length + "</span></div>" +
      '<div class="mem-grid">' + deck.map(function (c, k) {
        return '<button class="mem-card" data-k="' + k + '" aria-label="?"><span class="mem-inner"><span class="mem-back"><img src="assets/coin.webp" alt="" width="44" height="44"><small>Qyran</small></span>' +
          '<span class="mem-front ' + (c.kind === "a" ? "is-term" : "is-def") + '">' + esc(c.text) + "</span></span></button>";
      }).join("") + "</div>" +
      '<div class="mem-found" id="mList"></div>';
    var btns = app.querySelectorAll(".mem-card");
    [].forEach.call(btns, function (b) {
      b.addEventListener("click", function () {
        var k = +b.dataset.k, c = deck[k];
        if (busy || matched[c.id] || open.indexOf(k) > -1) return;
        b.classList.add("is-flipped"); b.setAttribute("aria-label", c.text); open.push(k);
        if (open.length < 2) return;
        moves++; $("#mMoves").textContent = moves;
        var a = deck[open[0]], d = deck[open[1]];
        if (a.id === d.id && a.kind !== d.kind) {
          matched[a.id] = true;
          open.forEach(function (x) { btns[x].classList.add("is-matched"); btns[x].disabled = true; });
          open = [];
          var p = pairs[a.id];
          $("#mList").insertAdjacentHTML("beforeend", '<div class="mem-pair"><b>' + esc(p.a) + "</b> — " + esc(p.b) + " " + rich(p.ref) + "</div>");
          var n = Object.keys(matched).length; $("#mFound").textContent = n;
          if (n === pairs.length) setTimeout(function () {
            var list = '<div class="mem-found" style="text-align:left">' + pairs.map(function (p) { return '<div class="mem-pair"><b>' + esc(p.a) + "</b> — " + esc(p.b) + " " + rich(p.ref) + "</div>"; }).join("") + "</div>";
            finishGame("memory", lv, misses > 2 ? 1 : 0, "<p>" + esc(GU().moves) + ": <b>" + moves + "</b></p>" + list);
          }, 700);
        } else {
          misses++; busy = true;
          setTimeout(function () { open.forEach(function (x) { btns[x].classList.remove("is-flipped"); btns[x].setAttribute("aria-label", "?"); }); open = []; busy = false; }, 950);
        }
      });
    });
  }

  /* ---------- 3. Помоги герою ---------- */
  function heroSVG(look, happy) {
    var s = look.skin, h = look.hair, o = look.outfit;
    var hair = look.style === "long" ? '<path d="M56 86c0-34 18-52 44-52s44 18 44 52v58h-16V92c-6-10-16-16-28-18-12 2-22 8-28 18v52H56z" fill="' + h + '"/>'
      : look.style === "bun" ? '<circle cx="100" cy="36" r="16" fill="' + h + '"/><path d="M58 88c0-30 18-48 42-48s42 18 42 48c-8-14-22-24-42-26-20 2-34 12-42 26z" fill="' + h + '"/>'
      : '<path d="M58 86c0-30 18-46 42-46s42 16 42 46c-6-10-14-16-24-18-6 6-24 8-40 4-8 4-16 8-20 14z" fill="' + h + '"/>';
    var acc = {
      glasses: '<g fill="none" stroke="#1F2937" stroke-width="3"><circle cx="84" cy="92" r="11"/><circle cx="116" cy="92" r="11"/><path d="M95 92h10"/></g>',
      stethoscope: '<path d="M78 150c0 22 10 34 22 34s22-12 22-34" fill="none" stroke="#455A64" stroke-width="4"/><circle cx="100" cy="186" r="7" fill="#90A4AE" stroke="#455A64" stroke-width="3"/>',
      laptop: '<rect x="66" y="178" width="68" height="34" rx="4" fill="#CFD8DC" stroke="#455A64" stroke-width="3"/><circle cx="100" cy="195" r="4" fill="#90A4AE"/>',
      headset: '<path d="M60 92c0-28 18-46 40-46s40 18 40 46" fill="none" stroke="#263238" stroke-width="5"/><rect x="54" y="86" width="12" height="20" rx="4" fill="#263238"/><rect x="134" y="86" width="12" height="20" rx="4" fill="#263238"/><path d="M60 106c4 14 16 18 26 18" fill="none" stroke="#263238" stroke-width="3"/>',
      book: '<rect x="72" y="176" width="56" height="36" rx="3" fill="#FFE082" stroke="#8D6E63" stroke-width="3"/><path d="M100 176v36" stroke="#8D6E63" stroke-width="3"/>',
      folder: '<path d="M66 180h26l6 6h36v28H66z" fill="#FFCA28" stroke="#8D6E63" stroke-width="3"/>',
      phone: '<rect x="122" y="168" width="22" height="38" rx="5" fill="#263238"/><rect x="126" y="173" width="14" height="26" rx="2" fill="#80DEEA"/>',
      helmet: '<path d="M56 80c0-26 20-42 44-42s44 16 44 42z" fill="#FBC02D" stroke="#F57F17" stroke-width="3"/><rect x="50" y="78" width="100" height="8" rx="4" fill="#F9A825"/>',
      pencil: '<path d="M140 62l12-22 6 4-12 22z" fill="#FFB300" stroke="#6D4C41" stroke-width="2"/>'
    }[look.acc] || "";
    var brows = happy ? '<path d="M74 76q10-6 20 0M106 76q10-6 20 0" stroke="#3E2723" stroke-width="3" fill="none" stroke-linecap="round"/>'
      : '<path d="M74 74l20 6M126 74l-20 6" stroke="#3E2723" stroke-width="3" fill="none" stroke-linecap="round"/>';
    var mouth = happy ? '<path d="M86 116q14 14 28 0" stroke="#5D4037" stroke-width="3.5" fill="#fff" stroke-linecap="round"/>'
      : '<path d="M88 120q12-8 24 0" stroke="#5D4037" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
    return '<svg class="hero-svg" viewBox="0 0 200 220" role="img" aria-hidden="true"><rect width="200" height="220" rx="24" fill="' + look.bg + '"/>' +
      '<circle cx="164" cy="38" r="14" fill="#fff" opacity=".6"/><circle cx="30" cy="60" r="8" fill="#fff" opacity=".5"/>' +
      '<path d="M30 220c4-46 32-72 70-72s66 26 70 72z" fill="' + o + '" stroke="rgba(0,0,0,.12)" stroke-width="2"/>' +
      (o.toUpperCase() === "#FFFFFF" ? '<path d="M88 150l12 26 12-26" fill="#4FC3F7"/>' : '<path d="M88 150l12 18 12-18" fill="#fff" opacity=".85"/>') +
      '<rect x="88" y="128" width="24" height="24" rx="8" fill="' + s + '"/>' +
      (look.style === "long" ? hair : "") +
      '<circle cx="100" cy="94" r="40" fill="' + s + '"/>' +
      '<circle cx="60" cy="98" r="7" fill="' + s + '"/><circle cx="140" cy="98" r="7" fill="' + s + '"/>' +
      (look.style !== "long" ? hair : "") +
      brows + '<circle cx="84" cy="92" r="4.5" fill="#2D1B12"/><circle cx="116" cy="92" r="4.5" fill="#2D1B12"/>' +
      '<circle cx="76" cy="108" r="6" fill="#F48FB1" opacity=".35"/><circle cx="124" cy="108" r="6" fill="#F48FB1" opacity=".35"/>' +
      mouth + acc + "</svg>";
  }
  function playHero(lv) {
    var h = L().games.hero[lv], look = QE.heroLooks[lv], mistakes = 0, done = false;
    var order = shuffle(h.options.map(function (_, k) { return k; }));
    app.innerHTML = gameHeader("hero", lv) +
      '<div class="hero-scene"><div class="hero-figure" id="heroFig">' + heroSVG(look, false) + '<div class="hero-name"><b>' + esc(h.name) + "</b><span>" + esc(h.role) + "</span></div></div>" +
      '<div class="bubble hero-bubble"><b>' + esc(h.name) + "</b>" + esc(h.story) + "</div></div>" +
      '<div class="hero-help">' + mascot("mini") + "<div><b>" + esc(GU().hero_helper) + "</b><span>" + esc(GU().hero_ask) + "</span></div></div>" +
      '<div class="options" role="group">' + order.map(function (k) { return '<button class="opt" data-i="' + k + '">' + esc(h.options[k]) + "</button>"; }).join("") + "</div>" +
      '<div class="feedback" id="fb" aria-live="polite"></div><div class="lesson-actions"><span></span><button class="btn" id="hNext" hidden>' + esc(t("finish")) + "</button></div>";
    var fb = $("#fb");
    [].forEach.call(app.querySelectorAll("[data-i]"), function (b) {
      b.addEventListener("click", function () {
        if (done) return;
        var k = +b.dataset.i;
        if (k === h.a) {
          done = true; b.classList.add("is-right");
          [].forEach.call(app.querySelectorAll("[data-i]"), function (x) { x.disabled = true; });
          $("#heroFig").firstChild.outerHTML = heroSVG(look, true);
          fb.className = "feedback show ok with-mascot";
          fb.innerHTML = mascot("mini") + "<div><b>" + esc(pick(t("mascot_ok"))) + "</b>" + rich(h.why) + "</div>";
          var n = $("#hNext"); n.hidden = false; n.focus();
        } else {
          mistakes++; b.classList.add("is-wrong"); b.disabled = true;
          gameWrong(fb, "");
        }
      });
    });
    $("#hNext").addEventListener("click", function () {
      finishGame("hero", lv, mistakes, '<div class="hero-thanks">' + heroSVG(look, true) + '<p>' + rich(h.why) + "</p></div>");
    });
  }

  /* ---------- 4. Правильный порядок ---------- */
  function playOrder(lv) {
    var data = L().games.order[lv], n = data.steps.length, mistakes = 0;
    var pool = shuffle(data.steps.map(function (_, k) { return k; }));
    if (pool.every(function (v, k) { return v === k; })) pool.reverse();
    var seq = [], marked = false;
    function draw() {
      app.innerHTML = gameHeader("order", lv) +
        '<div class="order-title">' + esc(data.title) + "</div>" +
        '<p class="small muted">' + esc(GU().order_hint) + "</p>" +
        '<div class="order-cols"><div><h3>' + esc(GU().steps_left) + '</h3><div class="order-pool">' +
        (pool.length ? pool.map(function (k) { return '<button class="opt order-step" data-p="' + k + '">' + esc(data.steps[k].t) + "</button>"; }).join("") : '<p class="muted small">—</p>') +
        '</div></div><div><h3>' + esc(GU().your_order) + '</h3><ol class="order-seq">' +
        seq.map(function (k, pos) { return '<li><button class="opt order-step' + (marked ? (k === pos ? " is-right" : " is-wrong") : "") + '" data-s="' + pos + '"><span class="ord-n">' + (pos + 1) + "</span>" + esc(data.steps[k].t) + "</button></li>"; }).join("") +
        Array.apply(null, Array(n - seq.length)).map(function (_, j) { return '<li class="ord-empty"><span class="ord-n">' + (seq.length + j + 1) + "</span></li>"; }).join("") +
        "</ol></div></div>" +
        '<div class="feedback" id="fb" aria-live="polite"></div>' +
        '<div class="lesson-actions"><button class="btn btn-ghost" id="oReset">' + esc(GU().reset) + '</button><button class="btn" id="oCheck"' + (seq.length < n ? " disabled" : "") + ">" + esc(GU().check) + "</button></div>";
      [].forEach.call(app.querySelectorAll("[data-p]"), function (b) {
        b.addEventListener("click", function () { var k = +b.dataset.p; pool.splice(pool.indexOf(k), 1); seq.push(k); marked = false; draw(); });
      });
      [].forEach.call(app.querySelectorAll("[data-s]"), function (b) {
        b.addEventListener("click", function () { var pos = +b.dataset.s; pool.push(seq[pos]); seq.splice(pos, 1); marked = false; draw(); });
      });
      $("#oReset").addEventListener("click", function () { pool = pool.concat(seq); seq = []; marked = false; draw(); });
      $("#oCheck").addEventListener("click", function () {
        var ok = seq.every(function (k, pos) { return k === pos; });
        if (ok) {
          var list = '<ol class="order-final">' + data.steps.map(function (st) { return "<li>" + esc(st.t) + (st.ref ? " " + rich(st.ref) : "") + "</li>"; }).join("") + "</ol>";
          finishGame("order", lv, mistakes, "<p><b>" + esc(GU().order_ok) + "</b></p>" + list);
        } else {
          mistakes++; marked = true; draw();
          gameWrong($("#fb"), esc(GU().order_bad));
        }
      });
    }
    draw();
  }

  /* ---------- 5. Сортировка ---------- */
  var BINS = ["emp", "insp", "union", "court"];
  var BIN_ICONS = { emp: "door", insp: "rights", union: "home", court: "scales" };
  function playSort(lv) {
    var items = shuffle(L().games.sort[lv].map(function (x, k) { return { k: k, it: x }; }));
    var placed = {}, sel = null, mistakes = 0;
    app.innerHTML = gameHeader("sort", lv) +
      '<p class="small muted">' + esc(GU().sort_hint) + "</p>" +
      '<div class="sort-items" id="sItems">' + items.map(function (o) { return '<button class="opt sort-item" draggable="true" data-k="' + o.k + '">' + esc(o.it.t) + "</button>"; }).join("") + "</div>" +
      '<div class="sort-bins">' + BINS.map(function (b) {
        return '<div class="sort-bin" data-bin="' + b + '" role="button" tabindex="0"><div class="bin-head">' + I[BIN_ICONS[b]] + "<b>" + esc(GU().bins[b]) + '</b></div><div class="bin-body"></div></div>';
      }).join("") + "</div>" +
      '<div class="feedback" id="fb" aria-live="polite"></div>' +
      '<p class="small muted" style="margin-top:14px">' + esc(GU().sort_note) + "</p>";
    var data = L().games.sort[lv], fb = $("#fb");
    function select(k) {
      sel = k;
      [].forEach.call(app.querySelectorAll(".sort-item"), function (x) { x.setAttribute("aria-pressed", +x.dataset.k === k ? "true" : "false"); });
    }
    function drop(bin, k) {
      if (k == null || placed[k]) return;
      var it = data[k], btn = app.querySelector('.sort-item[data-k="' + k + '"]'), binEl = app.querySelector('[data-bin="' + bin + '"]');
      if (it.bin === bin) {
        placed[k] = true; btn.remove(); sel = null;
        binEl.querySelector(".bin-body").insertAdjacentHTML("beforeend", '<div class="bin-item">' + I.check + "<span>" + esc(it.t) + " " + rich(it.ref) + "</span></div>");
        binEl.classList.add("pulse-ok"); setTimeout(function () { binEl.classList.remove("pulse-ok"); }, 500);
        fb.className = "feedback"; fb.innerHTML = "";
        if (Object.keys(placed).length === data.length) setTimeout(function () {
          var summary = '<div class="sort-summary">' + BINS.map(function (b) {
            return "<div><b>" + esc(GU().bins[b]) + "</b><ul>" + data.filter(function (x) { return x.bin === b; }).map(function (x) { return "<li>" + esc(x.t) + " " + rich(x.ref) + "</li>"; }).join("") + "</ul></div>";
          }).join("") + "</div>";
          finishGame("sort", lv, mistakes, summary);
        }, 600);
      } else {
        mistakes++;
        btn.classList.add("shake"); setTimeout(function () { btn.classList.remove("shake"); }, 500);
        gameWrong(fb, esc(it.t));
      }
    }
    [].forEach.call(app.querySelectorAll(".sort-item"), function (b) {
      b.addEventListener("click", function () { select(+b.dataset.k); });
      b.addEventListener("dragstart", function (e) { select(+b.dataset.k); try { e.dataTransfer.setData("text/plain", b.dataset.k); } catch (x) {} });
    });
    [].forEach.call(app.querySelectorAll(".sort-bin"), function (el) {
      el.addEventListener("click", function (e) { if (e.target.closest("a")) return; drop(el.dataset.bin, sel); });
      el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); drop(el.dataset.bin, sel); } });
      el.addEventListener("dragover", function (e) { e.preventDefault(); el.classList.add("drag-over"); });
      el.addEventListener("dragleave", function () { el.classList.remove("drag-over"); });
      el.addEventListener("drop", function (e) { e.preventDefault(); el.classList.remove("drag-over"); var k = sel; try { var d = e.dataTransfer.getData("text/plain"); if (d !== "") k = +d; } catch (x) {} drop(el.dataset.bin, k); });
    });
  }

  /* ---------------- Кейсы (прежние задачи) ---------------- */
  var taskTries = {};
  function renderCases() {
    var tasks = L().tasks;
    app.innerHTML = '<a class="btn btn-ghost btn-sm" href="#/tasks">← ' + esc(GU().all_games) + "</a>" +
      '<div class="eyebrow" style="margin-top:14px">' + esc(t("nav_tasks")) + "</div><h1>" + esc(GU().cases) + "</h1>" +
      '<p class="lead">' + esc(t("tasks_lead")) + "</p>" +
      '<div class="chips" style="margin-bottom:18px"><span class="chip" title="' + esc(t("lives_title")) + '">' + LIFE + " " + esc(t("lives")) + ': <b id="taskLives">' + S.lives + " / " + MAXL + "</b></span></div>" +
      '<div id="taskNoLives"></div>' +
      tasks.map(function (tk) {
        var solved = !!S.tasks[tk.id];
        return '<article class="card task" data-task="' + tk.id + '"><div class="task-head"><div class="who">' + esc(tk.who) + "</div>" +
          (solved ? '<span class="solved-tag">' + I.check + esc(t("solved")) + "</span>" : '<span class="small muted">' + esc(t("reward")) + ": " + featherTag(15) + "</span>") + "</div>" +
          '<p class="story">' + rich(tk.story) + "</p><p><b>" + esc(tk.q) + "</b></p>" +
          '<div class="options">' + tk.options.map(function (o, i) {
            return '<button class="opt" data-i="' + i + '">' + esc(o) + "</button>";
          }).join("") + '</div><div class="feedback" aria-live="polite"></div></article>';
      }).join("");
    [].forEach.call(app.querySelectorAll("[data-task]"), function (card) {
      var tk = tasks.filter(function (x) { return x.id === card.dataset.task; })[0];
      var fb = card.querySelector(".feedback");
      var btns = card.querySelectorAll(".opt");
      [].forEach.call(btns, function (b) {
        b.addEventListener("click", function () {
          if (!hasLives()) { showTaskNoLives(); return; }
          var i = +b.dataset.i, ok = i === tk.a;
          [].forEach.call(btns, function (x) { x.classList.remove("is-wrong"); });
          if (ok) {
            b.classList.add("is-right");
            [].forEach.call(btns, function (x) { x.disabled = true; });
            var msg = "";
            if (!S.tasks[tk.id]) {
              var r = taskTries[tk.id] ? 5 : 15;
              S.tasks[tk.id] = true; save(); touchStreak(); addFeathers(r);
              msg = " " + t("earned").toLowerCase() + " +" + r;
              var head = card.querySelector(".task-head span");
              if (head) head.outerHTML = '<span class="solved-tag">' + I.check + esc(t("solved")) + "</span>";
            }
            fb.className = "feedback show ok"; fb.innerHTML = "<b>" + esc(t("correct") + msg) + "</b>" + rich(tk.why);
          } else {
            taskTries[tk.id] = true;
            b.classList.add("is-wrong");
            var res = loseLife();
            $("#taskLives").textContent = S.lives + " / " + MAXL;
            fb.className = "feedback show bad"; fb.innerHTML = "<b>" + esc(t("wrong")) + "</b>" + lifeNote(res);
            if (S.lives <= 0) showTaskNoLives();
          }
        });
      });
    });
  }

  function showTaskNoLives() {
    var box = $("#taskNoLives"); if (!box) return;
    box.innerHTML = '<div class="note no-lives-note">' + mascot("mini sad") + "<div><b>" + esc(t("no_lives_title")) + "</b>" + esc(t("no_lives_text")) +
      '<div style="margin-top:10px" class="btn-row"><a class="btn btn-sm" href="#/shop">' + esc(t("to_shop")) + '</a><span class="small">' + esc(t("next_life")) + ' <b id="nlTimer">' + mmss(nextLifeMs()) + "</b></span></div></div></div>";
    box.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  /* ---------------- Калькулятор ---------------- */
  var calcTab = "ot";
  function num(id) { var v = parseFloat(String($(id).value).replace(",", ".").replace(/\s/g, "")); return isFinite(v) && v >= 0 ? v : 0; }
  function field(id, label, value, hint, attrs) {
    return '<div class="field"><label for="' + id + '">' + esc(label) + '</label><input id="' + id + '" inputmode="decimal" type="number" min="0" step="any" value="' + value + '"' + (attrs || "") + ">" +
      (hint ? "<small>" + rich(hint) + "</small>" : "") + "</div>";
  }
  function renderCalc() {
    var c = L().calc;
    var tabs = ["ot", "pen", "comp"];
    var body =
      '<div class="eyebrow">' + esc(t("nav_calc")) + "</div><h1>" + esc(t("calc_title")) + "</h1>" +
      '<p class="lead">' + rich(t("calc_lead")) + "</p>" +
      '<div class="tabs" role="tablist">' + tabs.map(function (k) {
        return '<button role="tab" data-tab="' + k + '" aria-selected="' + (k === calcTab) + '">' + esc(c.tabs[k]) + "</button>";
      }).join("") + '</div><div class="card" id="calcBody"></div>';
    app.innerHTML = body;
    [].forEach.call(app.querySelectorAll("[data-tab]"), function (b) {
      b.addEventListener("click", function () { calcTab = b.dataset.tab; renderCalc(); });
    });
    var box = $("#calcBody");
    var T = t("tenge");

    if (calcTab === "ot") {
      var o = c.ot;
      box.innerHTML = '<div class="calc-intro">' + rich(o.intro) + "</div>" +
        '<div class="note calc-limits">' + rich(o.limits) + "</div>" +
        '<div class="form grid grid-2">' +
        field("c_sal", o.salary, 400000) + field("c_norm", o.norm, 168) + field("c_h", o.hours, 8) +
        field("c_k", o.coef, 1.5, o.coefNote, ' min="1.5"') + "</div>" +
        '<p class="calc-warn" id="c_warn" role="alert" hidden>' + rich(o.warn) + "</p>" +
        '<div class="result" aria-live="polite"><div class="r-row"><span>' + esc(o.hourly) + '</span><b id="r1"></b></div>' +
        '<div class="r-row"><span>' + esc(o.total) + '</span><span class="r-main accent" id="r2"></span></div>' +
        '<div class="calc-formula"><small>' + esc(o.formula) + '</small><code id="r3"></code></div></div>' +
        '<p class="small muted" style="margin:16px 0 0">' + rich(o.note) + "</p>";
      var upd = function () {
        var sal = num("#c_sal"), norm = num("#c_norm"), h = num("#c_h"), hourly = norm > 0 ? sal / norm : 0;
        var k = Math.max(1.5, num("#c_k")), total = hourly * h * k;
        $("#r1").textContent = fmt(hourly, 2) + " " + T;
        $("#r2").textContent = fmt(total, 2) + " " + T;
        $("#r3").textContent = fmt(sal, 2) + " " + T + " ÷ " + fmt(norm, 2) + " " + t("hours") + " × " + fmt(h, 2) + " " + t("hours") + " × " + fmt(k, 2) + " = " + fmt(total, 2) + " " + T;
        $("#c_warn").hidden = !(h > 12);
      };
      box.addEventListener("input", upd); upd();
    }

    if (calcTab === "pen") {
      var p = c.pen;
      box.innerHTML = '<div class="form grid grid-2">' +
        field("p_amt", p.amount, 300000) + field("p_days", p.days, 15, p.daysNote) + field("p_rate", p.rate, 15.75, p.rateNote) + "</div>" +
        '<div class="result" aria-live="polite"><div class="r-row"><span>' + esc(p.total) + '</span><span class="r-main accent" id="p_r"></span></div>' +
        '<div class="calc-formula"><small>' + esc(p.formula) + '</small><code id="p_f"></code></div>' +
        '<p class="calc-done">' + rich(p.done) + "</p></div>" +
        '<p class="small muted" style="margin:16px 0 0">' + rich(p.note) + "</p>";
      var upd2 = function () {
        var amt = num("#p_amt"), rate = num("#p_rate"), days = num("#p_days");
        var pen = amt * (rate / 100) * 1.25 / 365 * days;
        $("#p_r").textContent = fmt(pen, 2) + " " + T;
        $("#p_f").textContent = fmt(amt, 2) + " " + T + " × " + fmt(rate, 2) + "% × 1,25 ÷ 365 × " + fmt(days, 0) + " = " + fmt(pen, 2) + " " + T;
        if (S.lang === "en") $("#p_f").textContent = $("#p_f").textContent.replace("1,25", "1.25");
      };
      box.addEventListener("input", upd2); upd2();
    }

    if (calcTab === "comp") {
      var m = c.comp;
      box.innerHTML = '<div class="form">' + field("m_avg", m.avg, 350000) +
        '<div class="field"><label for="m_r">' + esc(m.reason) + '</label><select id="m_r">' +
        '<option value="1">' + esc(m.r1) + '</option><option value="1b">' + esc(m.r2) + '</option><option value="2">' + esc(m.r3) + "</option></select></div></div>" +
        '<div class="result" aria-live="polite"><div class="r-row"><span>' + esc(m.total) + '</span><span class="r-main accent" id="m_out"></span></div></div>' +
        '<p class="small muted" style="margin:16px 0 0">' + rich(m.note) + "</p>";
      var upd3 = function () {
        var k = $("#m_r").value === "2" ? 2 : 1;
        $("#m_out").textContent = fmt(num("#m_avg") * k) + " " + T;
      };
      box.addEventListener("input", upd3); box.addEventListener("change", upd3); upd3();
    }

  }
  var KK_MONTHS = ["қаңтар", "ақпан", "наурыз", "сәуір", "мамыр", "маусым", "шілде", "тамыз", "қыркүйек", "қазан", "қараша", "желтоқсан"];
  var KK_DAYS = ["жексенбі", "дүйсенбі", "сейсенбі", "сәрсенбі", "бейсенбі", "жұма", "сенбі"];
  function fmtDate(dt, withDay) {
    if (S.lang === "kk") return dt.getFullYear() + " ж. " + dt.getDate() + " " + KK_MONTHS[dt.getMonth()] + (withDay ? ", " + KK_DAYS[dt.getDay()] : "");
    var o = { day: "numeric", month: "long", year: "numeric" }; if (withDay) o.weekday = "short";
    try { return dt.toLocaleDateString(S.lang === "en" ? "en-GB" : "ru-RU", o); } catch (e) { return dt.toDateString(); }
  }

  /* ---------------- Магазин ---------------- */
  function renderShop() {
    syncLives();
    var allDone = L().lessons.every(function (l) { return S.done[l.id]; });
    var sh = L().shop;
    function priceTag(p) { return '<span class="price">' + COIN + fmt(p) + "</span>"; }
    var skins = QE.skins.map(function (k) {
      var own = !!S.skins[k.id], sel = S.skin === k.id, btn;
      if (sel) btn = '<span class="solved-tag">' + I.check + esc(t("selected")) + "</span>";
      else if (own) btn = '<button class="btn btn-sm btn-ghost" data-skin="' + k.id + '">' + esc(t("select")) + "</button>";
      else btn = '<button class="btn btn-sm" data-buyskin="' + k.id + '"' + (S.feathers < k.price ? ' disabled title="' + esc(t("not_enough")) + '"' : "") + ">" + esc(t("buy")) + "</button>";
      return '<div class="card skin-card' + (sel ? " is-selected" : "") + '"><img class="skin-img" src="' + k.img + '" alt="' + esc(sh.skins[k.id]) + '" width="372" height="420" loading="lazy">' +
        "<h3>" + esc(sh.skins[k.id]) + '</h3><div class="shop-foot">' + (k.price ? (own ? "<span></span>" : priceTag(k.price)) : "<span></span>") + btn + "</div></div>";
    }).join("");
    function itemCard(m) {
      var info = sh[m.id], btn, extra = "";
      var visual = m.img ? '<img class="item-img" src="' + m.img + '" alt="" width="96" height="96">' : '<div class="badge-ico">' + I[m.icon] + "</div>";
      if (m.type === "cert" && S.owned.cert) btn = '<a class="btn btn-sm" href="#/cert">' + esc(t("open_cert")) + "</a>";
      else {
        var blocked = S.feathers < m.price, why = blocked ? t("not_enough") : "";
        if (m.type === "cert" && !allDone) { blocked = true; why = t("cert_need"); }
        if (m.type === "life" && S.lives >= MAXL) { blocked = true; why = t("lives_full"); }
        btn = '<button class="btn btn-sm" data-buy="' + m.id + '"' + (blocked ? " disabled" : "") + (why ? ' title="' + esc(why) + '"' : "") + ">" + esc(t("buy")) + "</button>";
      }
      if (m.type === "life") extra = '<p class="small"><b>' + esc(t("lives")) + ": " + S.lives + " / " + MAXL + "</b>" + (S.lives < MAXL ? " · " + esc(t("next_life")) + ' <b id="nlTimer">' + mmss(nextLifeMs()) + "</b>" : "") + "</p>";
      if (m.type === "boost") extra = '<p class="small active-left" data-live-left="' + m.boost + '"></p>';
      if (m.id === "hints") extra = '<p class="small"><b>' + esc(t("you_have")) + ": " + S.hints + "</b></p>";
      return '<div class="card shop-item">' + visual + "<h3>" + esc(info.name) + "</h3><p>" + esc(info.desc) + "</p>" + extra +
        '<div class="shop-foot">' + priceTag(m.price) + btn + "</div></div>";
    }
    app.innerHTML =
      '<div class="eyebrow">' + esc(t("nav_shop")) + "</div><h1>" + esc(t("shop_title")) + "</h1>" +
      '<p class="lead">' + esc(t("shop_lead")) + "</p>" +
      '<div class="chips" style="margin-bottom:8px"><span class="chip">' + COIN + " " + esc(t("coins_label")) + ": <b>" + fmt(S.feathers) + "</b></span>" +
      '<span class="chip">' + LIFE + " " + esc(t("lives")) + ": <b>" + S.lives + " / " + MAXL + "</b></span></div>" +
      "<h2>" + esc(t("skins_title")) + "</h2>" +
      '<div class="mascot-hero">' + mascot() + '<div class="bubble"><b>' + esc(t("current_skin")) + ": " + esc(sh.skins[S.skin]) + "</b>" + esc(t("skins_lead")) + "</div></div>" +
      '<div class="grid grid-3 skins">' + skins + "</div>" +
      "<h2>" + esc(t("boosts_title")) + "</h2>" +
      '<div class="grid grid-3">' + QE.shopMeta.filter(function (m) { return m.type !== "cert"; }).map(itemCard).join("") + "</div>" +
      "<h2>" + esc(t("other_title")) + "</h2>" +
      '<div class="grid grid-3">' + QE.shopMeta.filter(function (m) { return m.type === "cert"; }).map(itemCard).join("") + "</div>" +
      '<p class="note" style="margin-top:24px">' + esc(t("shop_note")) + "</p>";
    updateHud();
    [].forEach.call(app.querySelectorAll("[data-buy]"), function (b) {
      b.addEventListener("click", function () {
        var m = QE.shopMeta.filter(function (x) { return x.id === b.dataset.buy; })[0];
        if (S.feathers < m.price) { toast(t("not_enough")); return; }
        if (m.type === "life") { syncLives(); if (S.lives >= MAXL) { toast(t("lives_full")); return; } S.lives += 1; if (S.lives >= MAXL) S.lifeTs = 0; }
        else if (m.type === "boost") { S[m.boost] = Math.max(Date.now(), S[m.boost] || 0) + m.minutes * 60000; }
        else if (m.give) { if (m.give.hints) S.hints += m.give.hints; }
        else S.owned[m.id] = true;
        addFeathers(-m.price); save(); updateHud(); toast(sh[m.id].name + " ✓"); renderShop();
      });
    });
    [].forEach.call(app.querySelectorAll("[data-buyskin]"), function (b) {
      b.addEventListener("click", function () {
        var k = QE.skins.filter(function (x) { return x.id === b.dataset.buyskin; })[0];
        if (S.feathers < k.price) { toast(t("not_enough")); return; }
        S.skins[k.id] = true; S.skin = k.id; addFeathers(-k.price); save();
        toast(sh.skins[k.id] + " ✓"); renderShop();
      });
    });
    [].forEach.call(app.querySelectorAll("[data-skin]"), function (b) {
      b.addEventListener("click", function () { S.skin = b.dataset.skin; save(); renderShop(); });
    });
  }

  function renderCert() {
    if (!S.owned.cert) { go("shop"); return; }
    var date = fmtDate(new Date(), false);
    app.innerHTML = '<div class="cert">' + $(".brand-mark").outerHTML + "<div class=\"eyebrow\">Qyran Enbek</div>" +
      "<h1>" + esc(t("cert_title")) + "</h1>" +
      '<p style="font-size:1.15rem;max-width:46ch;margin:18px auto">' + esc(t("cert_text")) + "</p>" +
      '<div class="chips" style="justify-content:center;margin:18px 0">' + L().lessons.map(function (l) { return '<span class="chip">' + esc(l.title) + "</span>"; }).join("") + "</div>" +
      '<p class="muted">' + esc(date) + '</p><p class="small muted" style="margin-top:20px">' + esc(t("cert_note")) + "</p></div>" +
      '<div class="btn-row no-print" style="justify-content:center;margin-top:22px"><button class="btn" id="printBtn">' + esc(t("print")) + '</button><a class="btn btn-ghost" href="#/shop">' + esc(t("back")) + "</a></div>";
    $("#printBtn").addEventListener("click", function () { window.print(); });
  }

  /* ---------------- Куда обращаться ---------------- */
  function renderHelp() {
    var h = L().help;
    app.innerHTML =
      '<div class="eyebrow">' + esc(t("nav_help")) + "</div><h1>" + esc(t("help_title")) + "</h1>" +
      '<p class="lead">' + rich(h.lead) + "</p>" +
      '<div class="card"><div class="steps">' + h.steps.map(function (s) {
        return '<div class="step"><h3>' + esc(s.title) + "</h3><p>" + rich(s.text) +
          (s.link && rich(s.text).indexOf(L_URL(s.link)) < 0 ? ' <a href="' + L_URL(s.link) + '" target="_blank" rel="noopener">' + esc(s.linkText) + "</a>" : "") + "</p></div>";
      }).join("") + "</div></div>" +
      '<div class="note" style="margin-top:20px"><b>' + rich(h.deadlineTitle) + "</b>" + rich(h.deadlineText) + "</div>" +
      "<h2>" + esc(h.orgsTitle) + "</h2>" +
      '<div class="grid grid-2">' + h.orgs.map(function (o) {
        return '<div class="card"><h3>' + rich(o.name) + '</h3><p class="muted small">' + rich(o.text) + '</p><a class="btn btn-sm btn-ghost" href="' + L_URL(o.link) + '" target="_blank" rel="noopener">' + esc(t("open")) + " ↗</a></div>";
      }).join("") + "</div>";
  }

  function renderPrivacy() {
    var p = L().privacy;
    app.innerHTML = '<div class="eyebrow">Qyran Enbek</div><h1>' + esc(p.title) + '</h1><div class="card">' +
      p.paras.map(function (x) { return "<p>" + rich(x) + "</p>"; }).join("") +
      '<p style="margin:0"><a href="' + L_URL("pdata") + '" target="_blank" rel="noopener">' + esc(t("source_link")) + "</a></p></div>";
  }

  /* ---------------- События ---------------- */
  $("#navToggle").addEventListener("click", function () {
    if (mqMobile.matches) setNav(!body.classList.contains("nav-open"));
    else setNav(body.classList.contains("nav-collapsed"));
  });
  $("#scrim").addEventListener("click", function () { setNav(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && body.classList.contains("nav-open")) setNav(false); });
  if (mqMobile.addEventListener) mqMobile.addEventListener("change", syncNavMode); else if (mqMobile.addListener) mqMobile.addListener(syncNavMode);

  $("#themeBtn").addEventListener("click", function () {
    S.theme = currentTheme() === "night" ? "day" : "night"; save(); applyTheme();
  });
  [].forEach.call(document.querySelectorAll("#langSwitch button"), function (b) {
    b.addEventListener("click", function () {
      if (S.lang === b.dataset.lang) return;
      S.lang = b.dataset.lang; save(); renderChrome(); route();
    });
  });
  window.addEventListener("hashchange", route);

  renderChrome();
  syncNavMode();
  route();
  setInterval(updateHud, 1000);
})();
