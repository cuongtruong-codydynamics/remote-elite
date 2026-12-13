// Live simulation for the Command Center wallboard (demo only — no backend).
// - Ops clock ticks in real time (UTC)
// - "waiting Nm" / "Nm" elapsed counters increment every 30s
// - A new alert slides into the feed every ~25s from a rotating pool
// - Stat tile numbers jitter ±1 occasionally with a cyan flash
// Honors prefers-reduced-motion.

(function () {
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ── Ops clock ──────────────────────────────────────────────────────────
  function tickClock() {
    var now = new Date();
    var hh = String(now.getUTCHours()).padStart(2, "0");
    var mm = String(now.getUTCMinutes()).padStart(2, "0");
    var ss = String(now.getUTCSeconds()).padStart(2, "0");
    var t = hh + ":" + mm + ":" + ss;
    document.querySelectorAll("*").forEach(function (el) {
      if (el.children.length === 0 && /Ops clock \d{2}:\d{2}:\d{2} UTC/.test(el.textContent)) {
        el.textContent = "Ops clock " + t + " UTC";
      }
    });
  }
  setInterval(tickClock, 1000);
  tickClock();

  if (reduced) return;

  // ── Elapsed "Nm" counters (waiting times, session durations) ──────────
  function bumpElapsed() {
    document.querySelectorAll("*").forEach(function (el) {
      if (el.children.length > 0) return;
      var t = el.textContent;
      var m = t.match(/^(\d+)(m)$/);
      if (!m || parseInt(m[1], 10) >= 480) return;
      var ctx = el;
      for (var d = 0; d < 3 && ctx; d++) {
        if (/waiting|·|\bidle\b|session/i.test(ctx.textContent)) {
          el.textContent = (parseInt(m[1], 10) + 1) + "m";
          return;
        }
        ctx = ctx.parentElement;
      }
    });
  }
  setInterval(bumpElapsed, 30000);

  // ── Alerts feed: slide in a new item periodically ──────────────────────
  var ALERTS = [
    ["rose", "kvm.link.degraded", "KVM-008 jitter > 60ms"],
    ["amber", "session.waiting", "SES-2422 unassigned >5m"],
    ["mint", "kvm.recovered", "KVM-005 link restored"],
    ["rose", "auth.failed", "MFA challenge failed"],
    ["cyan", "session.started", "SES-2420 on MRI-2"],
    ["amber", "scanner.maintenance", "US-1 scheduled window"],
    ["mint", "session.ended", "SES-2411 completed 28m"],
    ["cyan", "tech.clockin", "Kai Ito clocked in"],
  ];
  var DOT = {
    rose: "bg-rose-400", amber: "bg-amber-400", mint: "bg-emerald-400", cyan: "bg-cyan-400",
  };
  var alertIdx = 0;

  function findAlertsList() {
    // The panel headed "Alerts" — its feed is the .flex-1 flex-col container.
    var h2s = document.querySelectorAll("h2");
    for (var i = 0; i < h2s.length; i++) {
      if (h2s[i].textContent.trim() === "Alerts") {
        var panel = h2s[i].closest("div.glass-panel") || h2s[i].parentElement.parentElement;
        return panel.querySelector("div.flex-1") || null;
      }
    }
    return null;
  }

  function nowHHMM() {
    var d = new Date();
    return String(d.getUTCHours()).padStart(2, "0") + ":" + String(d.getUTCMinutes()).padStart(2, "0");
  }

  function pushAlert() {
    var stack = findAlertsList();
    if (!stack) return;
    var a = ALERTS[alertIdx++ % ALERTS.length];
    var li = document.createElement("div");
    li.className =
      "flex items-start gap-2 py-1 border-b border-white/5 " +
      "transition-all duration-500 opacity-0 -translate-y-2";
    li.innerHTML =
      '<span class="w-1.5 h-1.5 rounded-full ' + DOT[a[0]] + ' mt-1.5 shrink-0"></span>' +
      '<div class="leading-snug">' +
      '<span class="font-mono text-slate-400 mr-1.5">' + nowHHMM() + "</span>" +
      '<span class="text-slate-200"><span class="text-slate-400">' + a[1] + "</span> — " + a[2] + "</span>" +
      "</div>";
    stack.prepend(li);
    requestAnimationFrame(function () {
      li.classList.remove("opacity-0", "-translate-y-2");
    });
    while (stack.children.length > 7) stack.removeChild(stack.lastChild);
  }
  setTimeout(pushAlert, 8000);
  setInterval(pushAlert, 25000);

  // ── Stat tile jitter: pick a big number, nudge ±1, flash cyan ──────────
  function jitter() {
    var nums = Array.prototype.slice.call(document.querySelectorAll("*")).filter(function (el) {
      return el.children.length === 0 && /^\d{1,2}$/.test(el.textContent.trim());
    });
    if (!nums.length) return;
    var el = nums[Math.floor(Math.random() * nums.length)];
    var v = parseInt(el.textContent, 10);
    var nv = Math.max(0, v + (Math.random() < 0.5 ? -1 : 1));
    if (nv === v) return;
    el.textContent = String(nv);
    el.style.transition = "color .3s";
    var old = el.style.color;
    el.style.color = "#0FB5D8";
    setTimeout(function () { el.style.color = old; }, 600);
  }
  setInterval(jitter, 12000);
})();
