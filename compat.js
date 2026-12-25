(function() {
  var W = window, A = Array.prototype, E = Element.prototype;
  function say(t) {
    var p = document.getElementById("wait");
    if (p && !W.__sky) p.textContent = t;
  }
  W.__errs = [];
  addEventListener("error", function(e) {
    if (!e.message || W.__sky) return;
    W.__errs.push(e.message);
    say("Any Sky could not start on this device. Updating the iPad, phone or browser may fix it. (" + e.message + ")");
  });
  addEventListener("unhandledrejection", function(e) {
    if (W.__sky) return;
    var m = String(e.reason && e.reason.message || e.reason);
    W.__errs.push(m);
    say("Any Sky could not start on this device. Updating the iPad, phone or browser may fix it. (" + m + ")");
  });
  setTimeout(function() {
    if (!W.__errs.length) say("Still loading. A slow connection can take a minute…");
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
