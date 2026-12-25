(function() {
  var W = window, A = Array.prototype, E = Element.prototype;
  function say(t) {
    var p = document.getElementById("wait");
    if (p && !W.__sky) p.textContent = t;
  }
  W.__errs = [];
  var touch = navigator.maxTouchPoints > 1 || W.matchMedia && matchMedia("(pointer: coarse)").matches, now = Date.now(), old = {}, ver = (/(?:Version|Chrome|Firefox|CriOS)\/[\d.]+/.exec(navigator.userAgent) || [""])[0], gone = false;
  try {
    old = JSON.parse(localStorage.getItem("sky-gentle")) || {};
  } catch (e) {
  }
  if (!(now - old.at < 6e8)) old = {};
  W.SKY_TIER = Math.min(3, (touch ? 1 : 0) + (old.n || 0));
  W.__at = "opening";
  W.skyLost = function(asleep) {
    if (gone) return;
    gone = true;
    var p = document.getElementById("wait"), tries = 0;
    if (!p) {
      p = document.createElement("p");
      p.id = "wait";
      p.style.zIndex = 30;
      document.body.appendChild(p);
    }
    try {
      var s2 = JSON.parse(sessionStorage.getItem("sky-lost")) || {};
      tries = now - s2.at < 12e4 ? s2.n : 0;
      sessionStorage.setItem("sky-lost", JSON.stringify({ n: asleep ? tries : tries + 1, at: now }));
      if (!asleep) localStorage.setItem("sky-gentle", JSON.stringify({ n: Math.min(3, (old.n || 0) + 1), at: now }));
    } catch (e) {
      tries = 9;
    }
    if (tries >= 3) {
      p.textContent = "This device ran out of graphics memory. Close other tabs and apps, then reload this page. (" + [ver, "level " + W.SKY_TIER, W.__at, innerWidth + "x" + innerHeight].join(", ") + ")";
      return;
    }
    p.textContent = asleep ? "Welcome back. One moment…" : "Making this lighter for your device…";
    setTimeout(function() {
      location.reload();
    }, asleep ? 300 : 1800);
  };
  function broke(m) {
    if (gone || W.__sky || !m) return;
    W.__errs.push(m);
    say("Any Sky could not start on this device. Updating the iPad, phone or browser may fix it. (" + [m, ver, W.__at].join(", ") + ")");
  }
  addEventListener("error", function(e) {
    broke(e.message);
  });
  addEventListener("unhandledrejection", function(e) {
    broke(String(e.reason && e.reason.message || e.reason));
  });
  setTimeout(function() {
    if (!W.__errs.length && !gone) say("Still loading. A slow connection can take a minute…");
  }, 12e3);
  if (!A.at) [Array, String, Uint8Array, Float32Array].forEach(function(C) {
    Object.defineProperty(C.prototype, "at", { configurable: true, writable: true, value: function(i) {
      i = Math.trunc(i) || 0;
      return this[i < 0 ? this.length + i : i];
    } });
  });
  if (!Object.fromEntries) Object.fromEntries = function(l) {
    var o = {};
    Array.from(l).forEach(function(e) {
      o[e[0]] = e[1];
    });
    return o;
  };
  if (!E.replaceChildren) E.replaceChildren = function() {
    this.textContent = "";
    this.append.apply(this, arguments);
  };
  if (!W.ResizeObserver) W.ResizeObserver = function(f) {
    this.observe = function() {
      setTimeout(f, 0);
      setTimeout(f, 600);
      addEventListener("resize", function() {
        setTimeout(f, 60);
      });
    };
    this.disconnect = this.unobserve = function() {
    };
  };
  if (!W.createImageBitmap) W.createImageBitmap = function(b) {
    return new Promise(function(ok, no) {
      var i = new Image(), u = URL.createObjectURL(b);
      i.onload = function() {
        i.close = function() {
          URL.revokeObjectURL(u);
        };
        ok(i);
      };
      i.onerror = function() {
        URL.revokeObjectURL(u);
        no(new Error("picture"));
      };
      i.src = u;
    });
  };
  var d = document.createElement("dialog");
  if (d.showModal) return;
  var s = document.createElement("style");
  s.textContent = "dialog{display:none;position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:20;overflow:auto;box-shadow:0 0 0 200vmax #040817aa}dialog[open]{display:block}";
  document.head.appendChild(s);
  A.forEach.call(document.querySelectorAll("dialog"), function(g) {
    Object.defineProperty(g, "open", { get: function() {
      return g.hasAttribute("open");
    }, set: function(v) {
      v ? g.setAttribute("open", "") : g.removeAttribute("open");
    } });
    g.showModal = g.show = function() {
      g.setAttribute("open", "");
    };
    g.close = function(v) {
      if (!g.hasAttribute("open")) return;
      if (v !== void 0) g.returnValue = v;
      g.removeAttribute("open");
      g.dispatchEvent(new Event("close"));
    };
    A.forEach.call(g.querySelectorAll("form[method=dialog]"), function(f) {
      f.addEventListener("submit", function(e) {
        e.preventDefault();
        g.close();
      });
    });
  });
  addEventListener("keydown", function(e) {
    if (e.key === "Escape") A.forEach.call(document.querySelectorAll("dialog[open]"), function(g) {
      g.close();
    });
  });
  document.addEventListener("pointerdown", function(e) {
    A.forEach.call(document.querySelectorAll("dialog[open]"), function(g) {
      if (!g.contains(e.target)) {
        e.preventDefault();
        e.stopPropagation();
        g.close();
      }
    });
  }, true);
})();
