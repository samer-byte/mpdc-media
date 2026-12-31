/* morepartiesdc.com custom layer v3 · source ~/CC/web-studio/sites/mpdc/media-repo/site/v2/mpdc.js
   Loaded from Squarespace Code Injection (footer). Everything degrades to the plain template if this fails.
   DATA: the FEED block below is written by ~/CC/web-studio/sites/mpdc/feed/build_feed.cjs from the app's price
   sheet and Posh. Never edit it by hand — change the source and re-run the build. */
/* 21+ age gate (carrier requirement for the table text line, 10/22). Date of birth is checked in the browser and
   never stored or sent; only a yes flag is kept on this device for 30 days. Shown before any page that collects contact details. */
(function () {
  "use strict";
  var KEY = "mpdc21", DAY = 864e5;
  try { var v = JSON.parse(localStorage.getItem(KEY) || "null"); if (v && v.ok && Date.now() - v.at < 30 * DAY) return; } catch (e) {}
  if (document.getElementById("mpdc-age")) return;
  var NO = false; try { NO = sessionStorage.getItem("mpdc21no") === "1"; } catch (e) {}
  var now = new Date(), yr = now.getFullYear(), opt = function (a, b, lab) { var o = ""; for (var i = a; a < b ? i <= b : i >= b; a < b ? i++ : i--) o += '<option value="' + i + '">' + (lab ? lab[i - 1] : i) + '</option>'; return o; };
  var MON = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  var g = document.createElement("div"); g.id = "mpdc-age"; g.setAttribute("role", "dialog"); g.setAttribute("aria-modal", "true"); g.setAttribute("aria-labelledby", "mpdc-age-h");
  g.innerHTML = '<form class="mpdc-age-box" novalidate><b class="mpdc-age-mark">More Parties DC</b><h2 id="mpdc-age-h">21+ only</h2>'
    + '<p>Enter your date of birth to continue.</p>'
    + '<div class="mpdc-age-dob"><label><span>Month</span><select name="m" required><option value="">Month</option>' + opt(1, 12, MON) + '</select></label>'
    + '<label><span>Day</span><select name="d" required><option value="">Day</option>' + opt(1, 31) + '</select></label>'
    + '<label><span>Year</span><select name="y" required><option value="">Year</option>' + opt(yr, yr - 100) + '</select></label></div>'
    + '<p class="mpdc-age-err" role="alert" aria-live="assertive"></p>'
    + '<button type="submit" class="mpdc-btn">Enter</button>'
    + '<p class="mpdc-age-fine">Your date of birth is not stored. <a href="https://app.morepartiesdc.com/privacy.html">Privacy</a> · <a href="https://app.morepartiesdc.com/terms.html">Terms</a></p></form>';
  var REFUSED = '<b class="mpdc-age-mark">More Parties DC</b><h2 id="mpdc-age-h" tabindex="-1">Sorry, you must be 21 or older.</h2><p>Our events are 21+.</p>';
  var html = document.documentElement; html.classList.add("mpdc-lock");
  /* everything behind the gate is out of reach of the keyboard and screen readers until it is passed */
  var held = []; Array.prototype.forEach.call(document.body.children, function (c) { if (!/^(SCRIPT|STYLE|LINK)$/.test(c.tagName) && !c.hasAttribute("inert")) { c.setAttribute("inert", ""); held.push(c); } });
  document.body.appendChild(g);
  var f = g.querySelector("form"), err = g.querySelector(".mpdc-age-err"), first = f.querySelector("select");
  if (NO) { f.innerHTML = REFUSED; return; }
  setTimeout(function () { first.focus(); }, 0);
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var y = +f.y.value, m = +f.m.value, d = +f.d.value;
    if (!y || !m || !d) { err.textContent = "Choose your month, day and year."; return; }
    var b = new Date(y, m - 1, d); if (b.getMonth() !== m - 1) { err.textContent = "That date does not exist."; return; }
    var age = yr - y - ((now.getMonth() < m - 1 || (now.getMonth() === m - 1 && now.getDate() < d)) ? 1 : 0);
    if (age < 21) { try { sessionStorage.setItem("mpdc21no", "1"); } catch (x) {} f.innerHTML = REFUSED; var rh = f.querySelector("h2"); if (rh) rh.focus(); return; }
    try { localStorage.setItem(KEY, JSON.stringify({ ok: 1, at: Date.now() })); } catch (x) {}
    held.forEach(function (c) { c.removeAttribute("inert"); });
    html.classList.remove("mpdc-lock"); g.remove();
    try { document.dispatchEvent(new Event("mpdc:age-ok")); } catch (x) {}
  });
  /* keep focus inside the gate */
  g.addEventListener("keydown", function (e) {
    if (e.key !== "Tab") return; var f2 = g.querySelectorAll("select,button,a[href]"), a = f2[0], z = f2[f2.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  });
})();
(function () {
  "use strict";
  var FEED = /*FEED_BEGIN*/{"pixel":"1289038476106844","nights":{"fri":{"2027-01-01":{"posh":"rosebar-fridays-2027-1-2-8-0-1"},"2027-01-08":{"posh":"rosebar-fridays-2027-1-9-8-0-1"},"2027-01-15":{"posh":"rosebar-fridays-2027-1-16-8-0-1"},"2027-01-22":{"posh":"rosebar-fridays-2027-1-23-8-0-1"},"2027-01-29":{"posh":"rosebar-fridays-2027-1-30-8-0-1"},"2027-02-05":{"posh":"rosebar-fridays-2027-2-6-8-0-1"},"2027-02-12":{"posh":"rosebar-fridays-2027-2-13-8-0-1"},"2027-02-19":{"posh":"rosebar-fridays-2027-2-20-8-0-1"},"2027-02-26":{"posh":"rosebar-fridays-2027-2-27-8-0-1"},"2027-03-05":{"posh":"rosebar-fridays-2027-3-6-8-0-1"},"2027-03-12":{"posh":"rosebar-fridays-2027-3-13-8-0-1"},"2027-03-19":{"posh":"rosebar-fridays-2027-3-20-7-0-1"},"2027-03-26":{"posh":"rosebar-fridays-2027-3-27-7-0-1"},"2027-04-02":{"posh":"rosebar-fridays-2027-4-3-7-0-1"},"2027-04-09":{"posh":"rosebar-fridays-2027-4-10-7-0-1"},"2027-04-16":{"posh":"rosebar-fridays-2027-4-17-7-0-1"},"2027-04-23":{"posh":"rosebar-fridays-2027-4-24-7-0-1"},"2027-04-30":{"posh":"rosebar-fridays-2027-5-1-7-0-1"},"2027-05-07":{"posh":"rosebar-fridays-2027-5-8-7-0-1"},"2027-05-14":{"posh":"rosebar-fridays-2027-5-15-7-0-1"},"2027-05-21":{"posh":"rosebar-fridays-2027-5-22-7-0-1"},"2027-05-28":{"posh":"rosebar-fridays-2027-5-29-7-0-1"},"2027-06-04":{"posh":"rosebar-fridays-2027-6-5-7-0-1"}},"sat":{"2027-01-02":{"posh":"sax-saturdays-2027-1-3-8-0"},"2027-01-09":{"posh":"sax-saturdays-2027-1-10-8-0"},"2027-01-16":{"posh":"sax-saturdays-2027-1-17-8-0"},"2027-01-23":{"posh":"sax-saturdays-2027-1-24-8-0"},"2027-01-30":{"posh":"sax-saturdays-2027-1-31-8-0"},"2027-02-06":{"posh":"sax-saturdays-2027-2-7-8-0"},"2027-02-13":{"posh":"sax-saturdays-2027-2-14-8-0"},"2027-02-20":{"posh":"sax-saturdays-2027-2-21-8-0"},"2027-02-27":{"posh":"sax-saturdays-2027-2-28-8-0"},"2027-03-06":{"posh":"sax-saturdays-2027-3-7-8-0"},"2027-03-13":{"posh":"sax-saturdays-2027-3-14-8-0"},"2027-03-20":{"posh":"sax-saturdays-2027-3-21-7-0"},"2027-03-27":{"posh":"sax-saturdays-2027-3-28-7-0"},"2027-04-03":{"posh":"sax-saturdays-2027-4-4-7-0"},"2027-04-10":{"posh":"sax-saturdays-2027-4-11-7-0"},"2027-04-17":{"posh":"sax-saturdays-2027-4-18-7-0"},"2027-04-24":{"posh":"sax-saturdays-2027-4-25-7-0"},"2027-05-01":{"posh":"sax-saturdays-2027-5-2-7-0"},"2027-05-08":{"posh":"sax-saturdays-2027-5-9-7-0"},"2027-05-15":{"posh":"sax-saturdays-2027-5-16-7-0"},"2027-05-22":{"posh":"sax-saturdays-2027-5-23-7-0"},"2027-05-29":{"posh":"sax-saturdays-2027-5-30-7-0"},"2027-06-05":{"posh":"sax-saturdays-2027-6-6-7-0"}},"sun":{"2027-01-03":{"posh":"rosebar-sundays-2027-1-4-8-0"},"2027-01-10":{"posh":"rosebar-sundays-2027-1-11-8-0"},"2027-01-17":{"posh":"rosebar-sundays-2027-1-18-8-0"},"2027-01-24":{"posh":"rosebar-sundays-2027-1-25-8-0"},"2027-01-31":{"posh":"rosebar-sundays-2027-2-1-8-0"},"2027-02-07":{"posh":"rosebar-sundays-2027-2-8-8-0"},"2027-02-14":{"posh":"rosebar-sundays-2027-2-15-8-0"},"2027-02-21":{"posh":"rosebar-sundays-2027-2-22-8-0"},"2027-02-28":{"posh":"rosebar-sundays-2027-3-1-8-0"},"2027-03-07":{"posh":"rosebar-sundays-2027-3-8-8-0"},"2027-03-14":{"posh":"rosebar-sundays-2027-3-15-7-0"},"2027-03-21":{"posh":"rosebar-sundays-2027-3-22-7-0"},"2027-03-28":{"posh":"rosebar-sundays-2027-3-29-7-0"},"2027-04-04":{"posh":"rosebar-sundays-2027-4-5-7-0"},"2027-04-11":{"posh":"rosebar-sundays-2027-4-12-7-0"},"2027-04-18":{"posh":"rosebar-sundays-2027-4-19-7-0"},"2027-04-25":{"posh":"rosebar-sundays-2027-4-26-7-0"},"2027-05-02":{"posh":"rosebar-sundays-2027-5-3-7-0"},"2027-05-09":{"posh":"rosebar-sundays-2027-5-10-7-0"},"2027-05-16":{"posh":"rosebar-sundays-2027-5-17-7-0"},"2027-05-23":{"posh":"rosebar-sundays-2027-5-24-7-0"},"2027-05-30":{"posh":"rosebar-sundays-2027-5-31-7-0"},"2027-06-06":{"posh":"rosebar-sundays-2027-6-7-7-0"}}},"holidays":["2026-10-16","2026-10-17","2026-10-30","2026-10-31","2026-11-27","2026-11-28"],"closed":["2027-12-25"],"from":{"fri":500,"sat":500,"sun":500},"fromHoliday":{"fri":750,"sat":2500,"sun":500},"dates":{"2026-10-17":{"doors":"22:00","deposit":"https://posh.vip/e/howard-hoco-2k26-sax-section-deposit-fee","entry":"general admission from $30","fee":"Section fee $500","price":30},"2026-10-18":{"doors":"22:00","free":"22:30","label":"Homecoming weekend"},"2026-12-26":{},"2026-10-31":{"doors":"22:00"},"2026-10-16":{"deposit":"https://posh.vip/e/howard-hoco-2k26-rosebar-section-fee","doors":"22:00","entry":"general admission from $30","fee":"Section fee $250, premium sections $500","price":30}},"hosts":{},"specials":[{"ends":"2027-05-27","url":"https://posh.vip/e/dreamhouse","name":"Dreamhouse Thursdays","when":"21+ · Every Thursday from Dec 10 · 11 PM to 2 AM · House of Flavors, Laurel MD · Free before 12 AM with RSVP","cta":"RSVP"},{"ends":"2026-12-31","url":"https://posh.vip/e/nye-at-sax","name":"New Year's Eve at SAX","when":"21+ · Thursday, Dec 31 · 9 PM to 3 AM · Black tie · Open bar 9 PM to 12 AM · Hors d'oeuvres · Sections available","cta":"Get tickets","packages":{"title":"New Year's Eve at SAX: bottle packages","source":"Ton's guest menu, 12/8/2026; Juice R-mpdc-20261209-f51f","items":[["Midnight Toast","1x Clase Azul Reposado, 1x Don Julio Reposado, 1x Moët Ice","$1,725","$225","$1,500"],["1942 Countdown","1x Don Julio 1942, 1x Don Julio Reposado, 1x Moët Nectar Rosé, 1x Moët Ice","$2,275","$275","$2,000"],["Clase & 1942","1x Don Julio 1942, 1x Clase Azul Reposado, 1x Moët Nectar Rosé, 1x Moët Ice","$2,800","$300","$2,500"],["Ace of Spades VIP","1x Armand de Brignac, 1x Don Julio 1942, 1x Don Julio Reposado, 1x Moët Nectar Rosé, 1x Moët Ice","$3,375","$375","$3,000"],["Dom & 1942 Reserve","1x Dom Pérignon, 1x Don Julio 1942, 1x Clase Azul Reposado, 1x Don Julio Reposado, 1x Moët Nectar Rosé, 1x Moët Ice","$4,525","$525","$4,000"],["Grand NYE Showcase","1x Dom Pérignon, 1x Don Julio 1942, 2x Clase Azul Reposado, 1x Don Julio Reposado, 1x Veuve Clicquot, 1x Moët Nectar Rosé","$5,600","$600","$5,000"],["Magnum Showcase","1x Don Julio 1942 Magnum (1.75L), 1x Armand de Brignac, 1x Clase Azul Reposado, 1x Don Julio Reposado, 1x Moët Nectar Rosé, 1x Moët Ice","$5,675","$675","$5,000"]],"fine":["A 20% service fee will be added to all guest checks and is not a tip.","If a credit card is used for payment, an additional 3.5% processing fee will be added to the bill.","The two $5,000 packages are alternatives."]}}],"recaps":[{"id":"sun-1213","until":"2027-01-12","dir":"2026-12-13","night_key":"sun","night_date":"2026-12-13","night":"Rosebar Sundays","date":"Sunday, Dec 13","title":"Rosebar Sundays, Dec 13.","line":"Photos from Sunday night at Rosebar.","photos":[["sun-1","A guest smiles in front of the red rose wall while a friend poses behind her"],["sun-2","A packed crowd in front of the rose wall, phones up"],["sun-3","A group posing together in front of the rose wall and gold mirror"],["sun-4","Guests in front of the rose wall, one in a green jacket smiling"],["sun-5","A guest in glasses and a blue jersey in front of the rose wall"],["sun-6","A guest laughing in front of the rose wall with a drink in hand"]]},{"id":"sax-1128","until":"2026-12-28","dir":"2026-11-28","night_key":"sat","night_date":"2026-11-28","night":"SAX Saturdays","date":"Saturday, Nov 28","title":"SAX Saturdays, Nov 28.","line":"Photos from Saturday night at SAX.","photos":[["sax-1","An aerialist performing inside a lit ring above the bar at SAX"],["sax-2","The dance floor under LED lights and raised light-up signs at SAX"],["sax-3","Lit X and spade signs raised over the crowd at SAX"],["sax-4","Two friends posing together in the crowd at SAX"],["sax-5","A guest smiling by a gold-framed wall at SAX"],["sax-6","Two friends posing together by a gold-framed wall at SAX"]]},{"id":"sax-1121","until":"2026-12-21","dir":"2026-11-21","night_key":"sat","night_date":"2026-11-21","night":"SAX Saturdays","date":"Saturday, Nov 21","title":"SAX Saturdays, Nov 21.","line":"Photos and video from Saturday night at SAX.","photos":[["sax-1","A bottle raised over the crowd as bubbles fall at SAX"],["sax-2","Three friends posing together in the gold lounge at SAX"],["sax-3","A performer in a lit LED suit under green lasers at SAX"],["sax-4","Two guests posing by a gold-framed wall at SAX"],["sax-5","Two More Parties DC cups raised in a toast at SAX"],["sax-6","Three friends posing together at SAX"]],"clip":{"file":"sax-clip","label":"SAX Saturdays, Nov 21"}}],"record":[{"name":"G Herbo","night":"SAX Saturdays","date":"2026-09-26"},{"name":"PARTYNEXTDOOR","night":"SAX Saturdays","date":"2026-09-26"},{"name":"Soulja Boy","night":"Rosebar Sundays","date":"2026-09-13"},{"name":"Latto","night":"SAX Saturdays","date":"2026-09-05"},{"name":"Big Swave","night":"SAX Saturdays","date":"2026-08-29"},{"name":"Loe Shimmy","night":"Rosebar Sundays","date":"2026-08-09"},{"name":"3ohBlack","night":"SAX Saturdays","date":"2026-08-01"},{"name":"Raphael Solo","night":"SAX Saturdays","date":"2026-08-01"}]}/*FEED_END*/;
  document.body.classList.add("mpdc-ready");   /* releases the first-screen hold in mpdc.css (same task as the insert below: no paint in between) */
  var BASE = "https://samer-byte.github.io/mpdc-media/";
  var M = BASE + "v2/", CODE = BASE + "site/v2/";
  var PHONE = "+17712136543", PHONE_TXT = "(771) 213-6543";   /* texts and calls both go to the table line. Juice 11/14, after the carriers approved texting */
  var LINE = "+17712136543", LINE_TXT = "(771) 213-6543";   /* table line: AI booking assistant, calls and texts */
  var GROUP = "https://posh.vip/g/more-parties-dc";
  var APP_WEB = "https://app.morepartiesdc.com", APP_STORE = "https://apps.apple.com/us/app/more-parties-dc/id6812600981", APP_PLAY = "https://play.google.com/store/apps/details?id=com.morepartiesdc.app";
  var mm = function (q) { return !!(window.matchMedia && matchMedia(q).matches); };
  var RM = mm("(prefers-reduced-motion: reduce)"), MOBILE = mm("(max-width: 767px)");
  var SAVE_DATA = !!(navigator.connection && navigator.connection.saveData);

  function el(html) { var t = document.createElement("template"); t.innerHTML = html.trim(); return t.content; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  /* where the visitor came from: links we hand out end ?src=<label> (ig, linktree, ads, text …). It rides in the text message
     ("Ref: ig.") so whoever answers can see which channel sent the table, and on the pixel's Lead event. */
  var SRC = (function () { try { var m = /[?&](?:src|utm_source)=([a-z0-9_-]{1,24})(?:&|$)/i.exec(location.search); if (m) sessionStorage.setItem("mpdc_src", m[1].toLowerCase()); return sessionStorage.getItem("mpdc_src") || ""; } catch (e) { return ""; } })();
  /* links into the app carry src=site, or src=site-<SRC> when the visitor came in with one, so the app can count bookings
     that started here (R-mpdc-20261217-f3a3; app rule: lowercase letters, digits, - and _, 24 characters at most).
     Store links can't carry it. */
  var APP_SRC = ("site" + (SRC ? "-" + SRC.toLowerCase().replace(/[^a-z0-9_-]/g, "") : "")).slice(0, 24);
  function tagApp(u) {
    try { var x = new URL(u, location.href); if (x.hostname !== "app.morepartiesdc.com") return u; x.searchParams.set("src", APP_SRC); return x.toString(); } catch (e) { return u; }
  }
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest && e.target.closest("a[href]"); if (a && /^https:\/\/app\.morepartiesdc\.com(\/|$|\?)/.test(a.href)) a.href = tagApp(a.href);
  }, true);
  function sms(body) { return "sms:" + PHONE + "?&body=" + encodeURIComponent(body + (SRC ? " Ref: " + SRC + "." : "")); }
  var SMS = sms("Hi — table for ___ people on ___ (Fri/Sat/Sun). Name: ___");
  function money(n) { return "$" + Number(n).toLocaleString("en-US"); }

  /* ---------- time: everything is DC wall-clock, whatever the visitor's own timezone ---------- */
  function etParts(d) {
    var o = {}; new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hour12: false })
      .formatToParts(d).forEach(function (p) { o[p.type] = p.value; });
    return { date: o.year + "-" + o.month + "-" + o.day, hour: +o.hour % 24 };
  }
  function addDays(ymd, n) { var d = new Date(ymd + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function etOffset(ymd) { /* "-04:00" in daylight time, "-05:00" in standard time, for that date in DC */
    var hh = +new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "2-digit", hour12: false }).format(new Date(ymd + "T17:00:00Z"));
    return (hh === 13) ? "-04:00" : "-05:00";
  }
  function at(ymd, hhmm) { return new Date(ymd + "T" + hhmm + ":00" + etOffset(ymd)); }
  /* the "night date": until 3am (close) the night that started yesterday is still tonight */
  function nightToday(now) { var p = etParts(now || new Date()); return p.hour < 3 ? addDays(p.date, -1) : p.date; }
  function fmtDate(ymd, opt) { return new Date(ymd + "T12:00:00Z").toLocaleDateString("en-US", Object.assign({ timeZone: "UTC" }, opt || { weekday: "short", month: "short", day: "numeric" })); }

  var NIGHTS = [
    { key: "fri", path: "/rosebar-fri", name: "Rosebar Fridays", day: "Friday", doors: "22:00", doorsTxt: "10pm", free: ["23:00", 0], freeTxt: "11pm", end: "03:00", venue: "Rosebar Lounge", addr: "1215 Connecticut Ave NW, Washington, DC 20036" },
    { key: "sat", path: "/sax-sat", name: "SAX Saturdays", day: "Saturday", doors: "23:00", doorsTxt: "11pm", free: ["00:00", 1], freeTxt: "midnight", end: "03:00", venue: "SAX", addr: "734 11th St NW, Washington, DC 20001" },
    { key: "sun", path: "/rosebar-sundays", name: "Rosebar Sundays", day: "Sunday", doors: "23:00", doorsTxt: "11pm", free: ["00:00", 1], freeTxt: "midnight", end: "03:00", venue: "Rosebar Lounge", addr: "1215 Connecticut Ave NW, Washington, DC 20036" }
  ];
  function night(key) { return NIGHTS.filter(function (n) { return n.key === key; })[0]; }
  var closed = FEED.closed || [], holidays = FEED.holidays || [], DATES = FEED.dates || {};
  function clock(hhmm) { var h = +hhmm.slice(0, 2), m = hhmm.slice(3); return (h % 12 || 12) + (m === "00" ? "" : ":" + m) + (h < 12 ? "am" : "pm"); }
  /* a night's own facts: doors can move on a special date (feed `dates`, each with a source on file); free entry is only
     promised on regular weeks — a holiday or special night says nothing about free entry unless the feed does */
  function doorsOf(n, date) { return (DATES[date] && DATES[date].doors) || n.doors; }
  // a date can carry its own free-entry cutoff (notes.json "free": "HH:MM"); before noon means after midnight
  function freeOf(n, date) { var f = DATES[date] && DATES[date].free; return f ? [f, f < "12:00" ? 1 : 0] : n.free; }
  function freeTxtOf(n, date) { var f = DATES[date] && DATES[date].free; return f ? (f === "00:00" ? "midnight" : clock(f)) : n.freeTxt; }
  function freeOn(nx) { return !nx.holiday && !nx.title; }

  /* next n dates for a night, from the feed; closed dates never show */
  function upcoming(key, n, now) {
    var from = nightToday(now), rows = (FEED.nights || {})[key] || {};
    return Object.keys(rows).sort().filter(function (d) { return d >= from && closed.indexOf(d) < 0; }).slice(0, n || 1).map(function (d) {
      return { key: key, date: d, url: "https://posh.vip/e/" + rows[d].posh + "?t=website", title: rows[d].title || null, host: (FEED.hosts || {})[d] || null, holiday: holidays.indexOf(d) >= 0, fee: (DATES[d] && DATES[d].fee) || null, entry: (DATES[d] && DATES[d].entry) || null, price: (DATES[d] && DATES[d].price != null) ? DATES[d].price : null, deposit: (DATES[d] && DATES[d].deposit) ? DATES[d].deposit + "?t=website" : null, label: (DATES[d] && DATES[d].label) || null };
    });
  }
  function nextNight(key, now) { return upcoming(key, 1, now)[0] || { key: key, date: null, url: GROUP, title: null, host: null, holiday: false }; }
  function noteFor(nx) { return nx.date ? (nx.host ? fmtDate(nx.date) + ": hosted by " + nx.host : nx.title ? fmtDate(nx.date) + ": " + nx.title : nx.label ? fmtDate(nx.date) + ": " + nx.label : nx.holiday ? fmtDate(nx.date) + ": holiday weekend" : "") : ""; }
  /* the app publishes a public page per night for the next three weeks */
  function appNight(key, date) {
    var days = Math.round((new Date(date + "T12:00:00Z") - new Date(nightToday() + "T12:00:00Z")) / 864e5);
    return (days >= 0 && days <= 20) ? APP_WEB + "/n/" + { fri: "rosebar-fridays", sat: "sax-saturdays", sun: "rosebar-sundays" }[key] + "-" + date + "/" : APP_WEB;
  }

  /* what the room is doing right now: before doors · free entry · on until 3am · over */
  function nightState(n, date, now, noFree) {
    var doors = at(date, doorsOf(n, date)), next = addDays(date, 1);
    var fo = freeOf(n, date), free = at(fo[1] ? next : date, fo[0]), end = at(next, n.end);
    now = now || new Date();
    return now < doors ? { s: "pre", until: doors } : (!noFree && now < free) ? { s: "free", until: free } : now < end ? { s: "on", until: end } : { s: "over", until: null };
  }
  function left(ms, secs) {
    var t = Math.max(0, Math.floor(ms / 1000)), d = Math.floor(t / 86400), h = Math.floor(t % 86400 / 3600), m = Math.floor(t % 3600 / 60), s = t % 60;
    return d ? d + "d " + h + "h" : h ? h + "h " + (m < 10 ? "0" : "") + m + "m" : secs ? m + "m " + (s < 10 ? "0" : "") + s + "s" : Math.max(1, m) + "m";
  }
  /* the one night to talk about: the soonest that is not over */
  function current(now) {
    var best = null;
    NIGHTS.forEach(function (n) {
      upcoming(n.key, 2, now).some(function (nx) {
        var st = nightState(n, nx.date, now); if (st.s === "over") return false;
        if (!best || nx.date < best.nx.date) best = { n: n, nx: nx, st: st };
        return true;
      });
    });
    return best;
  }
  function liveLine(c, now) {
    now = now || new Date();
    var free = freeOn(c.nx), st = nightState(c.n, c.nx.date, now, !free), ms = st.until ? st.until - now : 0;
    if (st.s === "pre") return "Doors open in <b>" + left(ms, !RM) + "</b>" + (free ? " · free before " + freeTxtOf(c.n, c.nx.date) + " with RSVP" : " · doors " + clock(doorsOf(c.n, c.nx.date)) + (c.nx.entry ? " · " + c.nx.entry : c.nx.holiday ? " · holiday table pricing" : ""));
    if (st.s === "free") return "Doors are open · free entry for another <b>" + left(ms, !RM) + "</b> with RSVP";
    if (st.s === "on") return "Doors are open · text " + PHONE_TXT + " for a table";
    return "";
  }
  function dayLabel(date, now) {
    var t = nightToday(now);
    return date === t ? "Tonight" : date === addDays(t, 1) ? "Tomorrow" : fmtDate(date, { weekday: "long", month: "short", day: "numeric" });
  }
  var tickers = [];
  function tick() { var now = new Date(); tickers = tickers.filter(function (f) { return f(now) !== false; }); }
  function startTicking() { if (!startTicking.on) { startTicking.on = true; setInterval(tick, RM ? 30000 : 1000); document.addEventListener("visibilitychange", function () { if (!document.hidden) tick(); }); } }

  /* muted loops play only while on screen */
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) { if (v.dataset.src && !v.src) { v.src = v.dataset.src; } var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      else if (!v.paused) v.pause();
    });
  }, { threshold: 0.25 }) : null;
  function loop(src, poster, alt) {
    if (RM || SAVE_DATA || !io) return '<img src="' + poster + '" alt="' + alt + '" loading="lazy" decoding="async">';
    return '<video class="mpdc-loop" muted loop playsinline preload="none" poster="' + poster + '" data-src="' + src + '" aria-label="' + alt + '"></video>';
  }

  /* scroll reveal: content rises in once, then the helper classes come off so hover states behave */
  var rv = (!RM && "IntersectionObserver" in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var t = e.target; rv.unobserve(t); t.classList.add("is-in");
      setTimeout(function () { t.classList.remove("mpdc-rv", "is-in"); t.style.transitionDelay = ""; }, 1100);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }) : null;
  function reveal(root) {
    if (!rv) return;
    var i = 0, lastParent = null;
    root.querySelectorAll(".mpdc-wrap > h2, .mpdc-wrap > .mpdc-sub, .mpdc-card, .mpdc-reel, .mpdc-recap-head, .mpdc-recap-ph, .mpdc-cols > div, .mpdc-rec-card, .mpdc-app, .mpdc-floor-ui").forEach(function (n) {
      if (n.classList.contains("mpdc-rv") || n.getBoundingClientRect().top < innerHeight * 0.9) return;   /* never hide what is already on screen */
      if (n.parentNode !== lastParent) { i = 0; lastParent = n.parentNode; }
      n.classList.add("mpdc-rv"); n.style.transitionDelay = Math.min(i++, 6) * 70 + "ms"; rv.observe(n);
    });
  }
  /* pointer spotlight on cards (mouse only) */
  function spotlight(root) {
    if (RM || !mm("(hover: hover)")) return;
    root.querySelectorAll(".mpdc-card, .mpdc-rec-card").forEach(function (c) {
      c.addEventListener("pointermove", function (e) { var r = c.getBoundingClientRect(); c.style.setProperty("--mx", (e.clientX - r.left) + "px"); c.style.setProperty("--my", (e.clientY - r.top) + "px"); });
    });
  }
  function words(text) { return text.split(" ").map(function (w, i) { return '<span class="mpdc-w" style="--i:' + i + '">' + esc(w) + '</span>'; }).join(" "); }

  /* lazy parts: the floor map and the visits list load only on pages that show them */
  var loaded = {};
  function part(file, cb) {
    if (loaded[file]) return loaded[file].push(cb);
    loaded[file] = [cb];
    var s = document.createElement("script"); s.src = CODE + file; s.async = true;
    s.onload = function () { loaded[file].forEach(function (f) { try { f(); } catch (e) {} }); loaded[file] = { push: function (f) { f(); } }; };
    s.onerror = function () { loaded[file].forEach(function (f) { try { f(new Error("load")); } catch (e) {} }); delete loaded[file]; };
    document.head.appendChild(s);
  }
  function mountFloor(host, opts) {
    part("floor.js", function (err) {
      if (err || !window.MPDC.floor) { host.innerHTML = '<p class="mpdc-sub">The floor map did not load. Text ' + PHONE_TXT + ' and we will send the layout.</p><div class="mpdc-actions"><a class="mpdc-btn" href="' + SMS + '">Text for a table</a></div>'; host.style.minHeight = "0"; return; }
      window.MPDC.floor.mount(host, opts);
    });
  }

  /* lightbox for any photo grid: Esc / click closes, arrows move through the set */
  var lb = null, lbSet = [], lbAt = 0, lbFrom = null;
  function lbShow(i) {
    lbAt = (i + lbSet.length) % lbSet.length; var a = lbSet[lbAt], img = lb.querySelector("img");
    img.src = a.dataset.full; img.alt = (a.querySelector("img") || {}).alt || "";
    lb.querySelector(".mpdc-lb-n").textContent = lbSet.length > 1 ? (lbAt + 1) + " / " + lbSet.length : "";
  }
  function lbClose() { if (lb) { lb.classList.remove("open"); document.documentElement.classList.remove("mpdc-lock"); if (lbFrom) lbFrom.focus(); } }
  function lightbox(root) {
    root.querySelectorAll("a[data-full]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        if (!lb) {
          lb = document.createElement("div"); lb.className = "mpdc-lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Photo");
          lb.innerHTML = '<button type="button" class="mpdc-lb-x" aria-label="Close">×</button><button type="button" class="mpdc-lb-prev" aria-label="Previous photo">‹</button><img alt=""><button type="button" class="mpdc-lb-next" aria-label="Next photo">›</button><span class="mpdc-lb-n"></span>';
          document.body.appendChild(lb);
          lb.addEventListener("click", function (ev) {
            var c = ev.target.classList;
            if (c.contains("mpdc-lb-prev")) lbShow(lbAt - 1); else if (c.contains("mpdc-lb-next")) lbShow(lbAt + 1);
            else if (ev.target === lb || c.contains("mpdc-lb-x")) lbClose();
          });
          document.addEventListener("keydown", function (ev) {
            if (!lb.classList.contains("open")) return;
            if (ev.key === "Escape") lbClose(); else if (ev.key === "ArrowLeft") lbShow(lbAt - 1); else if (ev.key === "ArrowRight") lbShow(lbAt + 1);
            else if (ev.key === "Tab") { ev.preventDefault(); var b = [].slice.call(lb.querySelectorAll("button")).filter(function (x) { return x.offsetParent; }); b[(b.indexOf(document.activeElement) + (ev.shiftKey ? -1 : 1) + b.length) % b.length].focus(); }
          });
        }
        var group = a.closest("[data-lb]") || a.parentNode;
        lbSet = [].slice.call(group.querySelectorAll("a[data-full]")); lbFrom = a;
        lb.classList.toggle("one", lbSet.length < 2); lbShow(lbSet.indexOf(a));
        lb.classList.add("open"); document.documentElement.classList.add("mpdc-lock"); lb.querySelector(".mpdc-lb-x").focus();
      });
    });
  }

  /* Meta pixel (off unless the feed carries an id: feed/notes.json "pixel"). PageView on every page, and one Lead per
     booking action: content_name "table" = text for a table, pay a table deposit, or book a table in the app (any
     app link with book=1, and a later date picked on the floor map); "call" = a tap on a phone number;
     "rsvp" = any other tap out to Posh. Fired on tap, before the browser leaves. */
  (function pixel() {
    if (!FEED.pixel) return;
    try {
      if (!window.fbq) { var n = window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!window._fbq) window._fbq = n; n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
        var t = document.createElement("script"); t.async = true; t.src = "https://connect.facebook.net/en_US/fbevents.js"; document.head.appendChild(t); }
      window.fbq("init", FEED.pixel); window.fbq("track", "PageView");
      document.addEventListener("click", function (e) {
        var a = e.target.closest && e.target.closest("a[href]"); if (!a) return;
        var h = a.getAttribute("href"), kind = null, how = "";
        if (/^sms:/.test(h)) { kind = "table"; how = "text"; }
        else if (/posh\.vip\/e\/[^?#]*(deposit|section-fee)/.test(h)) { kind = "table"; how = "posh deposit"; }
        else if (/app\.morepartiesdc\.com/.test(h) && (a.closest(".mpdc-fd") || /[?&]book=1/.test(h))) { kind = "table"; how = "app"; }
        else if (/^tel:/.test(h)) { kind = "call"; how = "phone"; }
        else if (/posh\.vip\/(e|g)\//.test(h)) { kind = "rsvp"; how = "posh"; }
        if (kind) window.fbq("track", "Lead", SRC ? { content_name: kind, content_category: how, source: SRC } : { content_name: kind, content_category: how });
      }, true);
    } catch (e) {}
  })();

  window.MPDC = { feed: FEED, base: BASE, media: M, phoneTxt: PHONE_TXT, sms: sms, money: money, esc: esc, el: el, nights: NIGHTS, night: night, upcoming: upcoming, nextNight: nextNight,
    nightToday: nightToday, nightState: nightState, current: current, fmtDate: fmtDate, appNight: appNight, appWeb: APP_WEB, tagApp: tagApp, appStore: APP_STORE, reveal: reveal, spotlight: spotlight, lightbox: lightbox, rm: RM };

  var path = location.pathname.replace(/\/$/, "") || "/";
  var isHome = document.body.classList.contains("homepage") || path === "/" || path === "/home";

  /* 0a) The template's Organization data still carries the old (443) line: publish Dave's line instead.
         Belongs in the Squarespace editor; this holds until it is fixed there. */
  (function hygiene() {
    try {
      document.querySelectorAll('script[type="application/ld+json"]').forEach(function (sc) {
        if (sc.id !== "mpdc-events-ld" && /443-?673-?9234/.test(sc.textContent)) sc.textContent = sc.textContent.replace(/\+?1?-?443-673-9234/g, "+1-771-213-6543");
      });
      /* the guest-appearances link in the template still points at a page that no longer exists */
      document.querySelectorAll('a[href$="/celebritypics"],a[href$="/celebritypics/"]').forEach(function (a) { a.setAttribute("href", "/sax-celebs"); });
    } catch (e) {}
  })();

  /* 0) header backing after the first screen of scroll (all pages) */
  var lastY = window.scrollY;
  var onScroll = function () {
    var y = window.scrollY, b = document.body;
    b.classList.toggle("mpdc-scrolled", y > 60); b.classList.toggle("mpdc-past-hero", y > innerHeight * 0.55);
    if (Math.abs(y - lastY) > 6) { b.classList.toggle("mpdc-hide-header", y > lastY && y > 400 && !b.classList.contains("header--menu-open")); lastY = y; }
  };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  function clearHeader(node) { /* pad a first section so the transparent template header never floats over it */
    var hdr = document.querySelector("header#header, header.header, header");
    function go() { if (node && hdr) node.style.paddingTop = Math.max(72, Math.round(hdr.getBoundingClientRect().height) + 36) + "px"; }
    go(); window.addEventListener("resize", go);
  }

  /* 1) Footer identity: replace the template placeholder "Site Title" */
  document.querySelectorAll("footer *").forEach(function (n) {
    if (n.children.length === 0 && n.textContent.trim() === "Site Title" && !n.closest(".mpdc-footer-brand")) {
      var d = document.createElement("div"); d.className = "mpdc-footer-brand";
      d.innerHTML = '<b>More Parties DC</b><span>For sections DM <a href="https://instagram.com/morepartiesdc">@morepartiesdc</a> · <a href="' + SMS + '">' + PHONE_TXT + '</a> · <a href="mailto:morepartiesdc@gmail.com">morepartiesdc@gmail.com</a></span><span>Book a table by text or call, any hour: <a href="tel:' + LINE + '">' + LINE_TXT + '</a></span><span>Washington, DC · <a href="' + GROUP + '">Events &amp; tables on Posh</a> · <a href="/table-reservation">Floor maps</a> · <a href="/sax-celebs">Recent visits</a> · <a href="' + APP_WEB + '">The app</a> · <a href="https://app.morepartiesdc.com/privacy.html">Privacy</a> · <a href="https://app.morepartiesdc.com/terms.html">Terms</a></span><span>21+ only. Msg &amp; data rates may apply to texts; reply STOP to opt out.</span>';
      (n.closest("p,h1,h2,h3,div") || n).replaceWith(d);
    }
  });

  /* 1c) Event structured data — DC wall-clock times with the right offset (Googlebot renders in UTC, so
         setHours() published 10pm as 6pm). Home lists all three nights; a night page lists only its night. */
  (function schema() {
    try {
      var list = NIGHTS.filter(function (n) { return isHome || path === n.path; });
      if (!list.length) return;
      var out = [];
      list.forEach(function (n) {
        upcoming(n.key, 4).forEach(function (nx) {
          var d = nx.date, endDay = addDays(d, 1);
          out.push({ "@context": "https://schema.org", "@type": "Event", "name": nx.title || (n.name + (nx.host ? " hosted by " + nx.host : "")),
            "startDate": d + "T" + doorsOf(n, d) + ":00" + etOffset(d), "endDate": endDay + "T" + n.end + ":00" + etOffset(endDay),
            "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode", "eventStatus": "https://schema.org/EventScheduled",
            "description": n.name + " at " + n.venue + ", " + n.addr + ". Doors " + clock(doorsOf(n, d)) + ". 21+." + (freeOn(nx) ? " Free before " + freeTxtOf(n, d) + " with RSVP." : nx.entry ? " " + nx.entry.charAt(0).toUpperCase() + nx.entry.slice(1) + "." : ""),
            "image": [M + "card-" + { fri: "rosebar-fridays", sat: "sax-saturdays", sun: "rosebar-sundays" }[n.key] + ".jpg"],
            "location": { "@type": "Place", "name": n.venue, "address": { "@type": "PostalAddress", "streetAddress": n.addr.split(",")[0], "addressLocality": "Washington", "addressRegion": "DC", "postalCode": (n.addr.match(/\d{5}/) || [""])[0], "addressCountry": "US" } },
            "organizer": { "@type": "Organization", "name": "More Parties DC", "url": "https://morepartiesdc.com/" },
            "url": "https://morepartiesdc.com" + n.path, "typicalAgeRange": "21+" });
          /* an offer is only published with a real price: 0 on free-RSVP nights, the Posh general-admission price when the feed
             carries one. A night with no known price publishes no offer (Google flags an offer that has no price). */
          var ev = out[out.length - 1];
          if (freeOn(nx)) ev.offers = { "@type": "Offer", "url": nx.url.split("?")[0], "price": "0", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "name": "Free RSVP" };
          else if (nx.price != null) ev.offers = { "@type": "Offer", "url": nx.url.split("?")[0], "price": String(nx.price), "priceCurrency": "USD", "availability": "https://schema.org/InStock", "name": "General admission" };
        });
      });
      var sc = document.createElement("script"); sc.type = "application/ld+json"; sc.id = "mpdc-events-ld"; sc.text = JSON.stringify(out);
      document.head.appendChild(sc);
      /* the template header still writes its own Event list using the visitor's clock (a crawler in UTC reads 10pm doors
         as 5pm). One correct list only: drop the old one. Belongs in the Squarespace editor; this holds until then. */
      document.querySelectorAll('script[type="application/ld+json"]').forEach(function (o) {
        if (o.id !== "mpdc-events-ld" && /"@type":\s*"Event"/.test(o.textContent) && /"startDate":\s*"[^"]+Z"/.test(o.textContent)) o.remove();
      });
    } catch (e) {}
  })();

  /* 1d) Night pages: a real H1 + the night's facts + the floor map. Facts from ~/CC/shared/VENUE_TERMS.md. */
  var from = FEED.from || {};
  var INTRO = {
    fri: { day: "Every Friday", h1: "Rosebar Fridays at Rosebar Lounge, DC",
      p: "Friday nights at Rosebar Lounge, 1215 Connecticut Ave NW near Dupont Circle. Doors open at 10pm, entry is free before 11pm with an RSVP (capacity permitting), and it's 21+. Hip-hop and Top 100 all night — fashionable attire.",
      facts: ["Doors 10pm · 21+", "Free before 11pm with RSVP", "Tables from " + money(from.fri || 500) + " on regular weeks · $500 deposit on every table", "Deposits are non-refundable and go toward your minimum", "Arrive by 12:30am or the table can be released", "30% service fee and tax on the final bill", "Extra guests $40 each"] },
    sat: { day: "Every Saturday", h1: "SAX Saturdays at SAX, Downtown DC",
      p: "Saturday nights at SAX, 734 11th St NW in downtown DC. Doors at 11pm (earlier on holidays and hosted nights), 21+, and entry is free before midnight with an RSVP. Hip-hop and Top 100 — fashionable attire.",
      facts: ["Doors 11pm · 21+ (earlier on holidays and hosted nights)", "Free before midnight with RSVP", "Tables from " + money(from.sat || 500) + " on regular weeks · $500 deposit on every table", "Arrive by 12:30am or the table can be released", "32% service fee and tax on the final bill", "Deposits are non-refundable", "Extra guests $40 each"] },
    sun: { day: "Every Sunday", h1: "Rosebar Sundays (#SundayService), DC",
      p: "Sunday nights at Rosebar Lounge, 1215 Connecticut Ave NW. Doors at 11pm, 21+, and entry is free before midnight with an RSVP. Hip-hop and Top 100.",
      facts: ["Doors 11pm · 21+", "Free before midnight with RSVP", "Tables from " + money(from.sun || 500) + " on regular weeks", "Deposits are non-refundable"] }
  };
  function liveEl(n, nx) { /* a line that counts down to doors for one night */
    var p = document.createElement("p"); p.className = "mpdc-live";
    function draw(now) { if (!p.isConnected && draw.seen) return false; draw.seen = true; var t = nx.date ? liveLine({ n: n, nx: nx }, now) : ""; p.innerHTML = t ? '<i class="mpdc-dot' + (nightState(n, nx.date, now, !freeOn(nx)).s !== "pre" ? " on" : "") + '"></i><span>' + dayLabel(nx.date, now) + " · " + t + '</span>' : ""; p.hidden = !t; }
    draw(new Date()); tickers.push(draw); startTicking(); return p;
  }
  (function nightPage() {
    var n = NIGHTS.filter(function (x) { return x.path === path; })[0];
    if (!n || document.getElementById("mpdc-night-intro")) return;
    var first = document.querySelector("main section.page-section") || document.querySelector(".page-section");
    if (!first) return;
    var c = INTRO[n.key], nx = nextNight(n.key), note = noteFor(nx);
    first.before(el('<section class="mpdc-info" id="mpdc-night-intro" aria-labelledby="mpdc-night-h1"><div class="mpdc-wrap">'
      + '<span class="mpdc-day">' + c.day + '</span><h1 id="mpdc-night-h1">' + c.h1 + '</h1><p class="mpdc-sub">' + c.p + '</p>'
      + (note ? '<p class="mpdc-note">' + esc(note) + '</p>' : '') + '<div id="mpdc-live-slot"></div>'
      + '<div class="mpdc-actions"><a class="mpdc-btn" href="' + nx.url + '">' + (freeOn(nx) ? 'RSVP free' : 'RSVP') + (nx.date ? ' · ' + fmtDate(nx.date) : '') + '</a><a class="mpdc-btn mpdc-btn--ghost" href="#floor">Pick a table</a><a class="mpdc-link" href="/">All nights</a></div>'
      + '<ul class="mpdc-facts">' + c.facts.map(function (f) { return '<li>' + f + '</li>'; }).join("") + '</ul>'
      + '</div></section>'
      + '<section class="mpdc-info mpdc-info--alt" id="floor" aria-labelledby="mpdc-floor-h"><div class="mpdc-wrap"><h2 id="mpdc-floor-h">Pick your table.</h2><p class="mpdc-sub">Tap a table to see its minimum, how many guests it covers and how to hold it.</p><div class="mpdc-floor-host"></div></div></section>'));
    var intro = document.getElementById("mpdc-night-intro");
    document.getElementById("mpdc-live-slot").replaceWith(liveEl(n, nx));
    clearHeader(intro);
    mountFloor(document.querySelector("#floor .mpdc-floor-host"), { night: n.key, lock: true });
    /* Rosebar bottle menu (Juice 11/15): Rosebar's own prices, from bottles.js (feed/build_bottles.cjs). No menu file, no section. */
    if (n.key === "fri" || n.key === "sun") part("bottles.js", function (err) {
      var B = window.MPDC_BOTTLES; if (err || !B || !B.cats || !B.cats.length || document.getElementById("bottles")) return;
      var fl = document.getElementById("floor"); if (!fl) return;
      fl.after(el('<section class="mpdc-info" id="bottles" aria-labelledby="mpdc-bottles-h"><div class="mpdc-wrap"><h2 id="mpdc-bottles-h">Bottle menu</h2>'
        + '<p class="mpdc-sub">Rosebar prices per bottle. Tap a group to open it.</p><div class="mpdc-bt">'
        + B.cats.map(function (c) {
          var lo = Math.min.apply(null, c.items.map(function (i) { return i[1]; }));
          return '<details class="mpdc-bt-cat"><summary><b>' + esc(c.name) + '</b><span>' + (c.items.length === 1 ? money(lo) : c.items.length + ' bottles · from ' + money(lo)) + '</span></summary><ul>'
            + c.items.map(function (i) { return '<li><span>' + esc(i[0]) + '</span><b>' + money(i[1]) + '</b></li>'; }).join("") + '</ul></details>';
        }).join("")
        + '</div><p class="mpdc-fine">' + B.service + '% service fee and tax are added to every bottle. Rosebar sets these prices and can change them; the menu at your table is final.</p></div></section>'));
    });
    /* hide the template's stale fact lines — the intro above carries the canonical terms (VENUE_TERMS 9/24) */
    (function fixEventbrite() { var w = document.createTreeWalker(document.querySelector("main"), NodeFilter.SHOW_TEXT), t; while ((t = w.nextNode())) if (/FOLLOW OUR EVENTBRITE/i.test(t.nodeValue)) t.nodeValue = t.nodeValue.replace(/FOLLOW OUR EVENTBRITE/i, "FOLLOW @MOREPARTIESDC"); })();
    var stale = [/^TABLE MINIMUMS\s*\$/i, /23%\s*GRATUITY/i, /^HOURS:/i, /TABLE CAN BE TAKEN/i];
    if (n.key === "fri") stale.push(/^FREE BEFORE 12\s*AM/i);
    document.querySelectorAll("main p").forEach(function (pp) {
      if (pp.closest(".mpdc-info")) return;
      var t = pp.textContent.trim();
      if (stale.some(function (re) { return re.test(t); })) pp.style.display = "none";
    });
  })();

  /* 1e) Table reservations page: the floor map for every night */
  if (path === "/table-reservation" && !document.getElementById("floor")) {
    var tfirst = document.querySelector("main section.page-section") || document.querySelector(".page-section");
    if (tfirst) {
      tfirst.before(el('<section class="mpdc-info" id="floor" aria-labelledby="mpdc-floor-h"><div class="mpdc-wrap"><span class="mpdc-day">Tables</span><h1 id="mpdc-floor-h" class="mpdc-h1">Pick your table.</h1>'
        + '<p class="mpdc-sub">Choose a night, tap a table, and see its minimum before you text. Every table holds with a deposit that goes toward your minimum.</p><div class="mpdc-floor-host"></div></div></section>'));
      clearHeader(document.getElementById("floor"));
      var want = (location.search.match(/[?&]night=(fri|sat|sun)/) || [])[1];
      mountFloor(document.querySelector("#floor .mpdc-floor-host"), { night: want || (current() || { n: NIGHTS[0] }).n.key, lock: false });
      document.querySelectorAll("main a[href^='tel:'], main a[href^='sms:']").forEach(function (a) { if (/443/.test(a.textContent)) { a.textContent = PHONE_TXT; a.href = SMS; } });
    }
  }

  /* 1f) Recent visits: every artist who has come through (lives on the existing /sax-celebs page) */
  if (path === "/sax-celebs" && !document.getElementById("record")) {
    var rfirst = document.querySelector("main section.page-section") || document.querySelector(".page-section");
    if (rfirst) {
      rfirst.before(el('<section class="mpdc-info" id="record"><div class="mpdc-wrap"><div class="mpdc-record-host"></div></div></section>'));
      clearHeader(document.getElementById("record"));
      part("record.js", function (err) { if (!err && window.MPDC.record) window.MPDC.record.mount(document.querySelector(".mpdc-record-host")); });
    }
  }

  if (!isHome || document.getElementById("this-weekend")) return;
  var hero = document.querySelector("main section.page-section") || document.querySelector(".page-section");
  if (!hero) return;

  /* 2) Hero video: our cut replaces the template background loop */
  var bg = hero.querySelector(".section-background");
  if (bg) {
    var hsrc = MOBILE ? M + "hero-mobile.mp4" : M + "hero-desktop.mp4";
    var hposter = MOBILE ? M + "hero-mobile.webp" : M + "hero-desktop.webp";
    var hm = document.createElement("div"); hm.className = "mpdc-hero-media";
    var SLOW = (function () { var c = navigator.connection; return !!(c && /(^|-)[23]g$/.test(c.effectiveType || "")); })();
    hm.innerHTML = '<img src="' + hposter + '" alt="Rosebar Fridays crowd" fetchpriority="high">';
    bg.querySelectorAll("video").forEach(function (v) { if (!v.closest(".mpdc-hero-media")) { try { v.pause(); v.removeAttribute("src"); v.querySelectorAll("source").forEach(function (s) { s.remove(); }); v.load(); } catch (e) {} } });
    bg.appendChild(hm); hero.classList.add("mpdc-hero-host");
    if (!(RM || SAVE_DATA || SLOW)) {
      var startVideo = function () {
        if (hm.querySelector("video")) return;
        var hv = document.createElement("video"); hv.muted = true; hv.loop = true; hv.playsInline = true;
        hv.setAttribute("muted", ""); hv.setAttribute("playsinline", ""); hv.setAttribute("aria-hidden", "true"); hv.preload = "auto"; hv.src = hsrc;
        hv.addEventListener("playing", function () { hm.classList.add("is-playing"); }, { once: true });
        hm.appendChild(hv); var pp = hv.play(); if (pp && pp.catch) pp.catch(function () {});
      };
      var afterLoad = function () { if (document.readyState === "complete") setTimeout(startVideo, 0); else window.addEventListener("load", function () { setTimeout(startVideo, 0); }, { once: true }); };
      if (document.getElementById("mpdc-age")) document.addEventListener("mpdc:age-ok", afterLoad, { once: true }); else afterLoad();
    }
  }

  /* 2b) This-weekend strip: pinned to the bottom of the hero, counts down to doors */
  (function strip() {
    var c = current(); if (!c) return;
    var a = document.createElement("a"); a.className = "mpdc-strip"; a.id = "mpdc-strip"; a.href = c.nx.url;
    a.innerHTML = '<i class="mpdc-dot"></i><span class="mpdc-strip-what"></span><span class="mpdc-strip-msg"></span><span class="mpdc-strip-cta">RSVP free</span>';
    /* a one-night special (New Year's Eve) is not a Friday, Saturday or Sunday: on its night it leads, not "Tomorrow · Rosebar" */
    function specialTonight(now) { var t = nightToday(now); return (FEED.specials || []).filter(function (e) { return e.ends === t; })[0]; }
    function draw(now) {
      var sp = specialTonight(now);
      if (sp) {
        a.href = sp.url;
        a.querySelector(".mpdc-strip-cta").textContent = sp.cta || "RSVP";
        a.querySelector(".mpdc-dot").classList.add("on");
        a.querySelector(".mpdc-strip-what").textContent = "Tonight · " + sp.name;
        a.querySelector(".mpdc-strip-msg").textContent = String(sp.when || "").split(" · ").filter(function (x) { return /^21\+$/.test(x) || /\d ?[AP]M to /i.test(x) && !/bar/i.test(x); }).join(" · ");
        return;
      }
      var cur = current(now); if (!cur) { a.hidden = true; return; }
      var free = freeOn(cur.nx), stt = nightState(cur.n, cur.nx.date, now, !free).s, live = stt !== "pre";
      a.href = stt === "on" ? SMS : cur.nx.url;
      a.querySelector(".mpdc-strip-cta").textContent = stt === "on" ? "Text for a table" : free ? "RSVP free" : "RSVP";
      a.querySelector(".mpdc-dot").classList.toggle("on", live);
      a.querySelector(".mpdc-strip-what").textContent = (live ? "Live now" : dayLabel(cur.nx.date, now)) + " · " + (cur.nx.title || cur.n.name + (cur.nx.host ? " hosted by " + cur.nx.host : ""));
      a.querySelector(".mpdc-strip-msg").innerHTML = liveLine(cur, now);
    }
    draw(new Date()); hero.appendChild(a); tickers.push(draw); startTicking();
  })();

  /* 3) Information layer */
  var FH = FEED.fromHoliday || {};
  var cardCopy = {
    fri: { media: loop(M + "card-rosebar-fridays.mp4", M + "card-rosebar-fridays.webp", "Rosebar Fridays — bottles, sparklers and the crowd"), where: '<strong>Rosebar Lounge</strong> · 1215 Connecticut Ave NW', vibe: 'Hip-hop + Top 100 · fashionable attire' },
    /* v3 clips: the curse-word bottle signs cut out (2026-11-17) */
    sat: { media: loop(BASE + "v3/card-sax-saturdays.mp4", M + "card-sax-saturdays.webp", "SAX Saturdays fire performers"), where: '<strong>SAX</strong> · 734 11th St NW', vibe: 'Hip-hop + Top 100 · fashionable attire' },
    sun: { media: loop(BASE + "v3/card-rosebar-sundays.mp4", M + "card-rosebar-sundays.webp", "Rosebar Sundays — the Rosebar sign and bottle parade"), where: '<strong>Rosebar Lounge</strong> · 1215 Connecticut Ave NW', vibe: '#SundayService · Hip-hop + Top 100' }
  };
  /* every line on a card is about the date printed on it: doors, free entry and the lowest table follow that night */
  function cardLines(n, nx) {
    var low = (nx.date && DATES[nx.date] && DATES[nx.date].from) || (nx.holiday ? (FH[n.key] || from[n.key]) : from[n.key]);   /* a night with its own minimums (feed dates.<d>.from) */
    return '<li>' + cardCopy[n.key].where + '</li><li>Doors <strong>' + clock(nx.date ? doorsOf(n, nx.date) : n.doors) + '</strong> · 21+</li>'
      + (freeOn(nx) ? '<li><strong>Free before ' + freeTxtOf(n, nx.date) + '</strong> with RSVP</li>' : '<li>' + (nx.entry ? esc(nx.entry.charAt(0).toUpperCase() + nx.entry.slice(1)) : 'RSVP on Posh') + '</li>')
      + '<li>Tables from <strong>' + money(low || 500) + '</strong>' + (nx.holiday ? ' · holiday pricing' : '') + '</li><li>' + cardCopy[n.key].vibe + '</li>';
  }
  /* cards run in calendar order from tonight, so the next night is always first */
  var order = NIGHTS.map(function (n) { return { n: n, nx: nextNight(n.key) }; }).sort(function (a, b) { return (a.nx.date || "9") < (b.nx.date || "9") ? -1 : 1; });
  var cards = order.map(function (o) {
    var n = o.n, nx = o.nx, note = noteFor(nx);
    return '<article class="mpdc-card"><div class="mpdc-card-media">' + cardCopy[n.key].media + '</div><span class="mpdc-day">' + n.day + (nx.date ? ' · ' + fmtDate(nx.date, { month: "short", day: "numeric" }) : '') + (nx.holiday ? ' · holiday' : '') + '</span><h3>' + n.name + '</h3>'
      + (note ? '<p class="mpdc-note">' + esc(note) + '</p>' : '') + '<ul>' + cardLines(n, nx) + '</ul>'
      + '<div class="mpdc-actions"><a class="mpdc-btn" href="' + nx.url + '">' + (freeOn(nx) ? 'RSVP free' : 'RSVP') + '</a><a class="mpdc-btn mpdc-btn--ghost" href="/table-reservation?night=' + n.key + '">Pick a table</a><a class="mpdc-link" href="' + n.path + '">' + n.day + ' details</a></div></article>';
  }).join("");

  var reels = [
    { file: "reel-announcement", title: "The announcement", sub: "Rosebar Fridays · July 2026", ig: "https://www.instagram.com/reel/DagKlVdSU4t/" },
    { file: "reel-rosebar-fridays", title: "Rosebar Fridays", sub: "Night one · July 2026", ig: "https://www.instagram.com/reel/Da5SZtfucaD/" },
    { file: "reel-like-clockwork", title: "Like clockwork", sub: "Rosebar Fridays · 11:58pm → 2:38am", ig: "https://www.instagram.com/reel/DcjyvJAyAXT/" },
    { file: "reel-sax-bubble", title: "SAX Saturdays", sub: "Bubbles · August 2026", ig: "https://www.instagram.com/reel/DbzC_nuyiNL/" },
    { file: "reel-sax-fire", title: "SAX Saturdays", sub: "Fire · August 2026", ig: "https://www.instagram.com/reel/DcFIOliuTBT/" },
    { file: "reel-tattoo", title: "Who's asking?", sub: "More Parties DC · August 2026", ig: "https://www.instagram.com/reel/DcMwHRAy8Gv/" }
  ];
  var reelHtml = reels.map(function (r, i) {
    return '<figure class="mpdc-reel" data-reel="' + i + '"><div class="mpdc-reel-frame"><img src="' + M + r.file + '.webp" alt="' + r.title + ' — ' + r.sub + '" loading="lazy" decoding="async"><button class="mpdc-play" type="button" aria-label="Play ' + r.title + ', ' + r.sub + '"><span></span></button></div><figcaption><b>' + r.title + '</b><span>' + r.sub + '</span><a href="' + r.ig + '" target="_blank" rel="noopener">Watch on Instagram</a></figcaption></figure>';
  }).join("");

  /* specials hide themselves the morning after they end */
  var tonight = nightToday();
  var upcomingSpecials = (FEED.specials || []).filter(function (e) { return e.ends >= tonight; }).map(function (e) {
    return '<a class="mpdc-event" href="' + esc(e.url) + '"><div><b>' + esc(e.name) + '</b><span>' + esc(e.when) + '</span></div><span>' + esc(e.cta || "RSVP") + '</span></a>';
  }).join("");
  /* a special's package menu (feed `packages`, word for word from the venue's own menu), shown under Coming up while the special is live */
  var packHtml = (FEED.specials || []).filter(function (e) { return e.ends >= tonight && e.packages && e.packages.items && e.packages.items.length; }).map(function (e) {
    var P = e.packages;
    return '<div class="mpdc-packs"><h3>' + esc(P.title) + '</h3><div class="mpdc-pack-grid">' + P.items.map(function (k) {
      return '<div class="mpdc-pack"><div class="mpdc-pack-top"><b>' + esc(k[0]) + '</b><strong>' + esc(k[4]) + '</strong></div><p>' + esc(k[1]) + '</p><span>A la carte ' + esc(k[2]) + ' · You save ' + esc(k[3]) + '</span></div>';
    }).join("") + '</div>' + (P.fine || []).map(function (f) { return '<p class="mpdc-fine">' + esc(f) + '</p>'; }).join("")
      + '<div class="mpdc-actions"><a class="mpdc-btn" href="' + sms("Hi — " + e.name + " bottle package: ___. Name: ___") + '">Text ' + PHONE_TXT + ' to book</a><a class="mpdc-btn mpdc-btn--ghost" href="' + esc(e.url) + '">' + esc(e.cta || "Get tickets") + '</a></div></div>';
  }).join("");

  /* recaps: photos + clip from our photographer; newest weekend first, and inside a weekend Friday, Saturday, Sunday (OJ 10/12); each hides itself after `until` */
  var R = M + "recap/";
  var RORD = { fri: 0, sat: 1, sun: 2 };
  function recapWeekend(r) { return addDays(r.night_date || r.dir, -(RORD[r.night_key] || 0)); }
  var liveRecaps = (FEED.recaps || []).filter(function (r) { return r.until >= tonight; }).sort(function (a, b) {
    var wa = recapWeekend(a), wb = recapWeekend(b), ka = RORD[a.night_key] || 0, kb = RORD[b.night_key] || 0;
    return wa !== wb ? (wa < wb ? 1 : -1) : ka - kb;
  });
  var recapHtml = liveRecaps.map(function (r) {
    var dir = R + r.dir + "/";
    return '<article class="mpdc-recap" id="recap-' + esc(r.id) + '"><div class="mpdc-recap-head"><span class="mpdc-day">' + esc(r.night) + ' · ' + esc(r.date) + '</span><h3>' + esc(r.title) + '</h3><p>' + esc(r.line) + '</p></div>'
      + '<div class="mpdc-recap-body">' + (r.clip ? '<figure class="mpdc-reel mpdc-recap-clip" data-src="' + dir + r.clip.file + '.mp4" data-poster="' + dir + r.clip.file + '.webp" data-label="' + esc(r.clip.label) + '" data-sub="' + esc(r.night + " · " + r.date) + '"><div class="mpdc-reel-frame"><img src="' + dir + r.clip.file + '.webp" alt="' + esc(r.clip.label) + '" loading="lazy" decoding="async"><button class="mpdc-play" type="button" aria-label="Play ' + esc(r.clip.label) + '"><span></span></button></div></figure>' : '')
      + '<div class="mpdc-recap-grid" data-lb>' + r.photos.map(function (ph) {
          return '<a href="' + dir + ph[0] + '.webp" class="mpdc-recap-ph" data-full="' + dir + ph[0] + '.webp"><img src="' + dir + ph[0] + '-sm.webp" srcset="' + dir + ph[0] + '-xs.webp 260w, ' + dir + ph[0] + '-sm.webp 520w" sizes="(max-width:640px) 30vw, 140px" alt="' + esc(ph[1]) + '" loading="lazy" decoding="async" width="520" height="780"></a>';
        }).join("") + '</div></div></article>';
  }).join("");
  /* "Last weekend" only when it is: otherwise the heading says what it is */
  var newest = liveRecaps.map(function (r) { return r.night_date || r.dir; }).sort().pop();
  var dow = new Date(tonight + "T12:00:00Z").getUTCDay(), sinceFri = (dow + 2) % 7;   /* Fri 0 · Sat 1 · Sun 2 · Mon 3 … Thu 6 */
  var lastFri = addDays(tonight, -(sinceFri <= 2 ? sinceFri + 7 : sinceFri));   /* Fri–Sun: "last weekend" is the one before this one */
  var recapTitle = (newest && newest >= lastFri) ? "Last weekend." : "Recent nights.";

  /* Recent visits teaser: the newest names, straight from the same list the full page uses */
  var rec = (FEED.record || []).slice(0, 8);
  var recHtml = rec.map(function (e) {
    return '<a class="mpdc-rec-chip" href="/sax-celebs"><b>' + esc(e.name) + '</b><span>' + esc(e.night) + ' · ' + fmtDate(e.date.length > 7 ? e.date : e.date + "-15", e.date.length > 7 ? { month: "short", day: "numeric", year: "numeric" } : { month: "short", year: "numeric" }) + '</span></a>';
  }).join("");

  var html = ''
    + '<section class="mpdc-info" id="this-weekend" aria-labelledby="mpdc-h1"><div class="mpdc-wrap">'
    + '<h1 id="mpdc-h1" class="mpdc-h1 mpdc-words" aria-label="DC nightlife, every weekend.">' + words("DC nightlife, every weekend.") + '</h1><p class="mpdc-sub">Rosebar Fridays, SAX Saturdays and Rosebar Sundays. RSVP is free; tables hold with a deposit.</p>'
    + '<div class="mpdc-cards">' + cards + '</div></div></section>'
    + (recapHtml ? '<section class="mpdc-info mpdc-info--alt" id="last-weekend" aria-labelledby="mpdc-hlw"><div class="mpdc-wrap">'
    + '<h2 id="mpdc-hlw">' + recapTitle + '</h2><p class="mpdc-sub">Tap a clip to play. Tap a photo to open it.</p>'
    + recapHtml + '</div></section>' : '')
    + (recHtml ? '<section class="mpdc-info" id="record-teaser" aria-labelledby="mpdc-hrec"><div class="mpdc-wrap">'
    + '<h2 id="mpdc-hrec">Recent visits.</h2><p class="mpdc-sub">Artists who have come through our rooms.</p>'
    + '<div class="mpdc-rec-chips">' + recHtml + '</div><div class="mpdc-actions"><a class="mpdc-btn mpdc-btn--ghost" href="/sax-celebs">See all visits</a></div></div></section>' : '')
    + '<section class="mpdc-info mpdc-info--alt" id="watch" aria-labelledby="mpdc-hw"><div class="mpdc-wrap">'
    + '<div class="mpdc-headrow"><div><h2 id="mpdc-hw">Watch the nights.</h2><p class="mpdc-sub">Tap to play with sound.</p></div>'
    + '<button type="button" class="mpdc-btn mpdc-btn--ghost" id="mpdc-playall">Play them all</button></div>'
    + '<div class="mpdc-reels">' + reelHtml + '</div></div></section>'
    + '<section class="mpdc-info" id="tables" aria-labelledby="mpdc-h2"><div class="mpdc-wrap">'
    + '<h2 id="mpdc-h2">Tables.</h2><p class="mpdc-sub">What a section costs and how it works.</p>'
    + '<div class="mpdc-cols"><div><h3>How it works</h3><p>Pick your night, pick your table on the floor map, and hold it with a deposit that is applied in full to your minimum. On holidays and hosted nights a section fee holds the table instead, and it does not count toward the minimum. You get a confirmation text with your table and arrival time.</p></div>'
    + '<div><h3>What it costs</h3><p>Tables start at ' + money(Math.min(from.fri || 500, from.sat || 500, from.sun || 500)) + ' on regular weekends; premium sections, holidays and hosted nights run higher. Every table is held with a $500 deposit on regular nights. Service fee and tax are added to the final bill: 30% at Rosebar, 32% at SAX.</p></div>'
    + '<div><h3>Arrive on time</h3><p>Tables not claimed by 12:30am can be released. Prices change on holidays and hosted nights. Your confirmation text has the final price.</p></div></div>'
    + '<div class="mpdc-actions"><a class="mpdc-btn" href="/table-reservation">See the floor maps</a><a class="mpdc-btn mpdc-btn--ghost" href="' + SMS + '">Text ' + PHONE_TXT + '</a><a class="mpdc-link" href="tel:' + LINE + '">Or call the same number, any hour</a></div>'
    + '<p class="mpdc-fine">Deposits are non-refundable. All nights 21+. Fashionable attire — no slides or athletic wear.</p>'
    + '<div class="mpdc-app"><div><h3>The More Parties app</h3><p>Book and pay for a table, RSVP and keep your nights in one place. Same tables, same prices as this site.</p></div>'
    + '<div class="mpdc-actions"><a class="mpdc-btn mpdc-btn--ghost" href="' + APP_STORE + '">Get it for iPhone</a><a class="mpdc-btn mpdc-btn--ghost" href="' + APP_PLAY + '">Get it for Android</a><a class="mpdc-link" href="' + APP_WEB + '">Open in your browser</a></div></div>'
    + '</div></section>'
    + (upcomingSpecials ? '<section class="mpdc-info mpdc-info--alt" id="coming-up" aria-labelledby="mpdc-h3"><div class="mpdc-wrap">'
    + '<h2 id="mpdc-h3">Coming up.</h2><p class="mpdc-sub">Specials on top of the weekly nights.</p>'
    + '<div class="mpdc-events">' + upcomingSpecials + '</div>'
    + packHtml
    + '<div class="mpdc-actions"><a class="mpdc-btn mpdc-btn--ghost" href="' + GROUP + '">All events on Posh</a></div>'
    + '</div></section>' : '');
  hero.after(el(html));

  /* template "SPECIAL EVENTS" poster section: hidden (it shows a passed flyer; specials now live in Coming up) */
  document.querySelectorAll("main section.page-section").forEach(function (sec) {
    var hd = sec.querySelector("h1,h2,h3");
    if (hd && /^\s*special events\s*$/i.test(hd.textContent)) sec.remove();
  });

  if (io) document.querySelectorAll(".mpdc-loop").forEach(function (v) { io.observe(v); });
  var layer = document.querySelector("main"); reveal(layer); spotlight(layer); lightbox(layer);
  if (rv) { var h1 = document.getElementById("mpdc-h1"); if (h1) { h1.classList.add("mpdc-words-wait"); new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { h1.classList.remove("mpdc-words-wait"); o.disconnect(); } }, { threshold: 0.4 }).observe(h1); } }

  /* clips: tap to play with sound, one at a time (reels and recap clips share this) */
  var active = null;
  function clipOf(fig) {
    if (fig.dataset.src) return { src: fig.dataset.src, poster: fig.dataset.poster, label: fig.dataset.label, sub: fig.dataset.sub || "" };
    var r = reels[+fig.dataset.reel]; return { src: M + r.file + ".mp4", poster: M + r.file + ".webp", label: r.title, sub: r.sub };
  }
  function stopActive() { if (active) { var ov = active.querySelector("video"); if (ov) ov.pause(); active.classList.remove("is-playing"); active = null; } }
  document.querySelectorAll(".mpdc-reel").forEach(function (fig) {
    fig.querySelector(".mpdc-play").addEventListener("click", function () {
      if (active !== fig) stopActive();
      var c = clipOf(fig), frame = fig.querySelector(".mpdc-reel-frame"), v = frame.querySelector("video");
      if (!v) {
        v = document.createElement("video"); v.setAttribute("playsinline", ""); v.controls = true; v.preload = "auto";
        v.poster = c.poster; v.src = c.src; v.setAttribute("aria-label", c.label + (c.sub ? " — " + c.sub : ""));
        v.addEventListener("ended", function () { fig.classList.remove("is-playing"); });
        frame.appendChild(v);
      }
      fig.classList.add("is-playing"); active = fig;
      var p = v.play(); if (p && p.catch) p.catch(function () {}); v.focus();
    });
  });

  /* stories mode: every clip back to back, full screen, with sound */
  (function stories() {
    var btn = document.getElementById("mpdc-playall"); if (!btn) return;
    var list = [].slice.call(document.querySelectorAll(".mpdc-reel")).map(clipOf), box = null, v, at2 = 0;
    function show(i) {
      if (i >= list.length) return close(); at2 = Math.max(0, i);
      var c = list[at2];
      box.querySelectorAll(".mpdc-st-bar i").forEach(function (b, k) { b.style.width = k < at2 ? "100%" : "0%"; });
      box.querySelector(".mpdc-st-cap b").textContent = c.label; box.querySelector(".mpdc-st-cap span").textContent = c.sub;
      v.poster = c.poster; v.src = c.src; var p = v.play(); if (p && p.catch) p.catch(function () {});
    }
    function close() { if (!box) return; v.pause(); v.removeAttribute("src"); v.load(); box.classList.remove("open"); document.documentElement.classList.remove("mpdc-lock"); btn.focus(); }
    btn.addEventListener("click", function () {
      stopActive();
      if (!box) {
        box = document.createElement("div"); box.className = "mpdc-stories"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Watch the nights");
        box.innerHTML = '<div class="mpdc-st-frame"><div class="mpdc-st-bar">' + list.map(function () { return "<span><i></i></span>"; }).join("") + '</div>'
          + '<video playsinline></video><div class="mpdc-st-cap"><b></b><span></span></div>'
          + '<button type="button" class="mpdc-st-prev" aria-label="Previous clip"></button><button type="button" class="mpdc-st-next" aria-label="Next clip"></button></div>'
          + '<button type="button" class="mpdc-lb-x" aria-label="Close">×</button>';
        document.body.appendChild(box); v = box.querySelector("video");
        v.addEventListener("ended", function () { show(at2 + 1); });
        v.addEventListener("error", function () { if (v.getAttribute("src")) show(at2 + 1); });
        v.addEventListener("timeupdate", function () { var b = box.querySelectorAll(".mpdc-st-bar i")[at2]; if (b && v.duration) b.style.width = (v.currentTime / v.duration * 100) + "%"; });
        box.querySelector(".mpdc-st-prev").addEventListener("click", function () { show(at2 - 1); });
        box.querySelector(".mpdc-st-next").addEventListener("click", function () { show(at2 + 1); });
        box.querySelector(".mpdc-lb-x").addEventListener("click", close);
        box.addEventListener("click", function (e) { if (e.target === box) close(); });
        document.addEventListener("keydown", function (e) {
          if (!box.classList.contains("open")) return;
          if (e.key === "Escape") close(); else if (e.key === "ArrowRight") show(at2 + 1); else if (e.key === "ArrowLeft") show(at2 - 1);
          else if (e.key === " ") { e.preventDefault(); if (v.paused) v.play(); else v.pause(); }
          else if (e.key === "Tab") { e.preventDefault(); var b = [].slice.call(box.querySelectorAll("button")); b[(b.indexOf(document.activeElement) + (e.shiftKey ? -1 : 1) + b.length) % b.length].focus(); }
        });
      }
      box.classList.add("open"); document.documentElement.classList.add("mpdc-lock"); box.querySelector(".mpdc-lb-x").focus(); show(0);
    });
  })();
})();
