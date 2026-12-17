/* Queen Tech – arcade invitation. */
(function () {
  "use strict";
  var AR = (window.QT_LANG || document.documentElement.lang) === "ar";
  function L(en, ar) { return AR ? ar : en; }
  var path = location.pathname, DAY = 864e5;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  if (/^\/games(\/|\.html)/.test(path)) set("qt-arcade-seen", "1");

  var css = document.createElement("style");
  css.textContent =
    "#qt-bored{position:fixed;z-index:58;bottom:18px;inset-inline-start:16px;max-width:340px;display:flex;align-items:center;gap:12px;padding:12px 12px 12px 14px;border-radius:14px;background:var(--surface);border:1px solid var(--gold);box-shadow:0 18px 50px -12px rgba(0,0,0,.8),0 0 22px color-mix(in srgb,var(--gold) 18%,transparent);color:var(--ink);font-family:" + (AR ? "'IBM Plex Sans Arabic'," : "") + "Figtree,system-ui,sans-serif;animation:qtin .35s cubic-bezier(.2,.8,.2,1)}" +
    "@keyframes qtin{from{opacity:0;transform:translateY(20px)}}" +
    "#qt-bored .e{font-size:1.9rem;line-height:1}" +
    "#qt-bored b{display:block;font-size:.98rem}" +
    "#qt-bored small{display:block;color:var(--muted);font-size:.82rem;margin-top:2px}" +
    "#qt-bored a{flex:none;background:var(--gold);color:var(--bg);text-decoration:none;font-weight:800;font-size:.9rem;padding:9px 14px;border-radius:999px}" +
    "#qt-bored .x{all:unset;cursor:pointer;color:var(--dim);font-size:1.2rem;padding:0 4px;align-self:flex-start}" +
    "@media (max-width:560px){#qt-bored{inset-inline-end:84px;max-width:none;bottom:14px}}" +
    "@media print{#qt-bored{display:none!important}}";
  document.head.appendChild(css);

  /* ---------------- "feeling bored?" arcade invite ---------------- */
  function bored() {
    if (/^\/(games|boq|account|offline)/.test(path) || /^\/games/.test(path)) return;
    if (get("qt-arcade-seen")) return;
    if (Date.now() < (+get("qt-bored-at") || 0) + 3 * DAY) return;
    var shown = false;
    function show() {
      if (shown || document.getElementById("qt-lp")) return;
      var qa = document.getElementById("qa"); if (qa && !qa.hidden) return;
      shown = true; set("qt-bored-at", String(Date.now()));
      var b = document.createElement("div"); b.id = "qt-bored"; b.setAttribute("role", "status"); b.setAttribute("translate", "no");
      b.innerHTML = '<span class="e" aria-hidden="true">😴</span><span><b>' + L("Feeling bored?", "زهقان؟") + '</b><small>' + L("Play our free games 🎮 no download", "العب ألعابنا المجانية 🎮 بدون تحميل") + '</small></span>' +
        '<a href="/games.html">' + L("Play", "العب") + '</a><button class="x" type="button" aria-label="' + L("Close", "إغلاق") + '">×</button>';
      document.body.appendChild(b);
      b.querySelector(".x").onclick = function () { b.remove(); };
      setTimeout(function () { if (b.parentNode) b.remove(); }, 20000);
    }
    setTimeout(show, 35000);
    var onScroll = function () {
      var h = document.documentElement, p = (h.scrollTop + innerHeight) / h.scrollHeight;
      if (p > 0.65 && performance.now() > 12000) { removeEventListener("scroll", onScroll); show(); }
    };
    addEventListener("scroll", onScroll, { passive: true });
  }
  bored();
})();
