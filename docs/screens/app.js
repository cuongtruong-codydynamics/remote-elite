// Demo wiring: makes Stitch static screens behave like a real app.
// - Sidebar nav items navigate between screen pages by label.
// - "View" links open the session detail page.
// - Login form submits to the dashboard.
// - Bare buttons show a small "demo action" toast.

(function () {
  var PAGE_BY_LABEL = {
    "Dashboard": "dashboard.html",
    "Live Operations": "live-ops.html",
    "Command Center": "command-center.html",
    "KVM Connections": "kvm-grid.html",
    "Facilities": "facilities.html",
    "Scanners": "scanners.html",
    "Technologists": "technologists.html",
    "Time Tracking": "time-tracking.html",
    "Scanning Sessions": "sessions.html",
    "Reports": "reports.html",
    "User Management": "users.html",
    "Audit Logs": "audit-logs.html",
    "Settings": "settings.html"
  };

  function normalize(text) {
    return (text || "").replace(/\s+/g, " ").trim();
  }

  // Longest labels first so "Scanning Sessions" wins over "Sessions"-like tails.
  var LABELS = Object.keys(PAGE_BY_LABEL).sort(function (a, b) {
    return b.length - a.length;
  });

  function pageFor(text) {
    for (var i = 0; i < LABELS.length; i++) {
      if (text === LABELS[i] || text.endsWith(" " + LABELS[i])) return PAGE_BY_LABEL[LABELS[i]];
    }
    return null;
  }

  function wireAnchors() {
    document.querySelectorAll('a[href="#"], a:not([href])').forEach(function (a) {
      var label = normalize(a.textContent);
      var page = pageFor(label);
      if (page) {
        a.href = page;
      } else if (/view$/i.test(label)) {
        a.href = "session-detail.html";
      } else if (/remote elite|remotescan/i.test(label)) {
        a.href = "../index.html";
      } else {
        a.href = "javascript:void(0)";
      }
      a.style.cursor = "pointer";
    });
  }

  function wireLogin() {
    var form = document.getElementById("signin-form");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        window.location.href = "dashboard.html";
      });
    }
  }

  var toastTimer = null;
  function showToast(text) {
    var t = document.getElementById("demo-toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "demo-toast";
      t.className =
        "fixed bottom-6 left-1/2 -translate-x-1/2 z-[999] px-4 py-2.5 rounded-full " +
        "bg-slate-900/80 backdrop-blur-xl border border-cyan-400/30 text-cyan-200 " +
        "text-xs font-medium shadow-[0_8px_30px_rgba(0,0,0,0.5)] transition-all duration-300 " +
        "opacity-0 translate-y-3 pointer-events-none";
      document.body.appendChild(t);
    }
    t.textContent = text;
    requestAnimationFrame(function () {
      t.classList.remove("opacity-0", "translate-y-3");
    });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      t.classList.add("opacity-0", "translate-y-3");
    }, 1800);
  }

  // Buttons that should navigate instead of just toasting. Matched on the
  // trailing label ("add New session" -> "New session"), longest first.
  var BUTTON_ACTIONS = [
    ["Open console preview", "kvm-grid.html"],
    ["New session", "session-detail.html"],
    ["View", "session-detail.html"],
    ["Assign", "sessions.html"],
    ["NOC view", "command-center.html"]
  ];

  function actionFor(text) {
    for (var i = 0; i < BUTTON_ACTIONS.length; i++) {
      var k = BUTTON_ACTIONS[i][0];
      if (text === k || text.endsWith(" " + k)) return BUTTON_ACTIONS[i][1];
    }
    return null;
  }

  function wireButtons() {
    document.querySelectorAll("button").forEach(function (btn) {
      if (btn.type === "submit") return;
      if (btn.dataset.demoWired) return;
      btn.dataset.demoWired = "1";
      btn.addEventListener("click", function (e) {
        var label = normalize(btn.textContent) || "Action";
        var page = pageFor(label) || actionFor(label);
        if (page === "__fullscreen") {
          var el = document.documentElement;
          if (document.fullscreenElement) document.exitFullscreen();
          else if (el.requestFullscreen) el.requestFullscreen();
          return;
        }
        if (page) {
          window.location.href = page;
          return;
        }
        showToast("Demo: " + label.slice(0, 40));
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    wireAnchors();
    wireLogin();
    wireButtons();
  });
})();
