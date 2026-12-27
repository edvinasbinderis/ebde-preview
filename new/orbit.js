(() => {
  "use strict";

  // The six covers and the WITE detail images come from the existing EBDE site.
  const projects = [
    { id: "wite", title: "WITE", category: "Identity", description: "Visual identity", image: "/wite.webp", href: "/work/wite/" },
    { id: "rolandas", title: "Rolandas Mackevičius", category: "Art direction", description: "Personal brand and art direction", image: "/rolandas.webp" },
    { id: "hide", title: "HIDE — Tropic Affair", category: "Packaging", description: "Packaging design", image: "/hide.webp" },
    { id: "elta", title: "ELTA", category: "Digital", description: "Website design", image: "/elta.webp" },
    { id: "redbull", title: "Red Bull Zero", category: "Motion", description: "Campaign motion — still frame", image: "/redbull.webp" },
    { id: "lettering", title: "One More Time", category: "Lettering", description: "Original hand lettering", image: "/one-more-time.webp" }
  ];
  const details = [
    "WITE fractal glass texture",
    "WITE logotype construction",
    "WITE insurance website",
    "WITE key visual campaigns",
    "WITE color palette",
    "WITE typography"
  ].map((title, index) => ({
    ...projects[0], title, image: "/new/media/wite-detail-" + (index + 1) + ".webp", detail: true
  }));
  const sequence = [
    projects[0], projects[1], details[0], projects[2], details[1], projects[3],
    details[2], projects[4], details[3], projects[5], details[4], details[5]
  ];
  const hrefFor = p => p.href || "/new/project.html?id=" + encodeURIComponent(p.id);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const mobile = matchMedia("(max-width: 700px)");
  let dispose = () => {};

  function listInto(element) {
    element.replaceChildren(...projects.map((p, i) => {
      const a = document.createElement("a");
      a.className = "orbit-list-link";
      a.href = hrefFor(p);
      const n = document.createElement("span");
      n.className = "orbit-mono";
      n.textContent = String(i + 1).padStart(2, "0");
      const title = document.createElement("span");
      title.textContent = p.title;
      const category = document.createElement("small");
      category.textContent = p.category;
      a.append(n, title, category);
      return a;
    }));
  }

  function mountOrbit(root) {
    const stage = root.querySelector(".orbit-stage");
    const holder = root.querySelector(".orbit-cards");
    const center = root.querySelector(".orbit-center h1");
    const kicker = root.querySelector(".orbit-center p");
    const dialog = root.querySelector(".orbit-dialog");
    const trigger = root.querySelector(".orbit-index-trigger");
    const pause = root.querySelector(".orbit-pause");
    const abort = new AbortController();
    const on = (el, event, fn, options = {}) => el.addEventListener(event, fn, { ...options, signal: abort.signal });
    listInto(root.querySelector(".orbit-dialog-list"));
    listInto(root.querySelector(".orbit-static"));
    const cards = sequence.map((p, i) => {
      const a = document.createElement("a");
      a.className = "orbit-card";
      a.href = hrefFor(p);
      a.setAttribute("aria-label", p.title + " — " + p.category);
      a.style.setProperty("--card-ratio", p.detail ? "4 / 3" : "3 / 4");
      const img = document.createElement("img");
      img.src = p.image;
      img.alt = "";
      img.draggable = false;
      img.decoding = "async";
      a.append(img);
      holder.append(a);
      return a;
    });

    let width = 0, height = 0, baseWidth = 0, frame = 0, last = 0, angle = .12;
    let speed = .20, paused = false, hovered = null, focused = null, dragging = false;
    let pointer = null, startX = 0, prevX = 0, prevTime = 0, dragged = false, momentum = 0;
    let entrance = 1, entranceStart = 0;
    try {
      if (!sessionStorage.getItem("ebde-intro-seen")) {
        entrance = 0;
        sessionStorage.setItem("ebde-intro-seen", "1");
      }
    } catch (_) {}
    function resize() {
      const box = stage.getBoundingClientRect();
      width = box.width;
      height = box.height;
      const cardWidth = mobile.matches
        ? Math.min(105, width * .19, height * .21)
        : Math.min(190, width * .105, height * .29);
      baseWidth = cardWidth;
      stage.style.setProperty("--card-width", cardWidth + "px");
    }
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    resize();

    function describe(index) {
      const p = index == null ? null : sequence[index];
      center.textContent = p ? p.title : "Selected work";
      kicker.textContent = p ? p.category : "EBDE / 001";
      cards.forEach((card, i) => card.classList.toggle("is-highlighted", i === index));
    }
    cards.forEach((card, i) => {
      on(card, "pointerenter", e => {
        if (e.pointerType === "mouse" && !dragging) { hovered = i; describe(i); }
      });
      on(card, "pointerleave", () => {
        if (hovered === i) { hovered = null; describe(focused); }
      });
      on(card, "focus", () => { focused = i; describe(i); });
      on(card, "blur", () => { focused = null; describe(hovered); });
    });
    on(trigger, "click", () => dialog.showModal());
    on(root.querySelector(".orbit-close"), "click", () => dialog.close());
    on(dialog, "click", e => { if (e.target === dialog) dialog.close(); });
    on(dialog, "close", () => trigger.focus({ preventScroll: true }));
    on(pause, "click", () => {
      paused = !paused;
      pause.textContent = paused ? "Resume motion" : "Pause motion";
      pause.setAttribute("aria-pressed", String(paused));
    });
    on(stage, "pointerdown", e => {
      if (e.button !== 0 || !e.isPrimary || e.target.closest("button")) return;
      pointer = e.pointerId;
      startX = prevX = e.clientX;
      prevTime = e.timeStamp;
      dragged = false;
      momentum = 0;
    });
    on(window, "pointermove", e => {
      if (pointer !== e.pointerId) return;
      const dx = e.clientX - prevX;
      if (!dragging && Math.abs(e.clientX - startX) > 5) {
        dragging = dragged = true;
        stage.classList.add("is-dragging");
        stage.setPointerCapture(e.pointerId);
        hovered = null;
        describe(focused);
      }
      if (dragging) {
        const elapsed = Math.max(8, e.timeStamp - prevTime);
        angle += dx * .006;
        momentum = Math.max(-2.2, Math.min(2.2, dx * 6 / elapsed));
      }
      prevX = e.clientX;
      prevTime = e.timeStamp;
    });
    function release(e) {
      if (pointer !== e.pointerId) return;
      if (e.timeStamp - prevTime > 90) momentum = 0;
      if (dragging && stage.hasPointerCapture(e.pointerId)) stage.releasePointerCapture(e.pointerId);
      pointer = null;
      dragging = false;
      stage.classList.remove("is-dragging");
    }
    on(window, "pointerup", release);
    on(window, "pointercancel", release);
    on(stage, "click", e => {
      if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; }
    }, { capture: true });
    function syncMotion() {
      root.classList.toggle("is-static", reduce.matches);
      if (reduce.matches) { cancelAnimationFrame(frame); frame = 0; last = 0; }
      else { resize(); if (!frame) frame = requestAnimationFrame(render); }
    }
    function render(time) {
      frame = 0;
      if (!root.isConnected || reduce.matches) return;
      const dt = last ? Math.min(.05, (time - last) / 1000) : 0;
      last = time;
      if (!entranceStart) entranceStart = time;
      if (entrance < 1) entrance = Math.min(1, (time - entranceStart) / 1250);
      const ease = 1 - Math.pow(1 - entrance, 3);
      if (!dragging && !paused && !dialog.open) {
        momentum *= Math.exp(-2.1 * dt);
        const target = hovered != null || focused != null ? .035 : .20;
        speed += (target - speed) * (1 - Math.exp(-2.8 * dt));
        angle += (speed + momentum) * dt;
      }
      const small = mobile.matches;
      const rx = width * (small ? .26 : .305);
      const ry = height * (small ? .345 : .325);
      const tilt = (small ? -.11 : -.20) + (1 - ease) * .27;
      const cs = Math.cos(tilt), sn = Math.sin(tilt);
      const cx = width * .48, cy = height * (small ? .48 : .50);
      cards.forEach((card, i) => {
        // Uneven angular offsets keep the ring from reading as a rigid grid.
        const t = angle + i * Math.PI * 2 / cards.length + .065 * Math.sin(i * 2.4);
        const u = Math.cos(t), v = Math.sin(t);
        const z = small ? .65 * u + .55 * v : .86 * u + .20 * v;
        const perspective = 1 / (1 - (small ? .23 : .30) * z);
        const x = rx * u, y = ry * v;
        let px = cx + (x * cs - y * sn) * perspective * (.66 + .34 * ease);
        let py = cy + (x * sn + y * cs) * perspective * (.66 + .34 * ease);
        const emphasis = (hovered === i || focused === i) ? 1.035 : 1;
        const scale = perspective * (.83 + .17 * ease) * emphasis;
        const rotation = (small ? 2.2 : 3.2) * Math.sin(t + .5);
        if (small) {
          const halfW = baseWidth * scale / 2;
          const halfH = halfW * (sequence[i].detail ? .75 : 4 / 3);
          const radians = Math.abs(rotation) * Math.PI / 180;
          const boundX = halfW * Math.cos(radians) + halfH * Math.sin(radians) + 4;
          const boundY = halfH * Math.cos(radians) + halfW * Math.sin(radians) + 4;
          px = Math.max(boundX, Math.min(width - boundX, px));
          py = Math.max(boundY, Math.min(height - boundY, py));
        }
        card.style.transform = "translate3d(" + px.toFixed(2) + "px," + py.toFixed(2) + "px,0) translate(-50%,-50%) scale(" + scale.toFixed(4) + ") rotate(" + rotation.toFixed(2) + "deg)";
        card.style.zIndex = String(20 + Math.round((z + 1.3) * 35));
        card.style.setProperty("--card-opacity", String(ease));
      });
      frame = requestAnimationFrame(render);
    }
    on(reduce, "change", syncMotion);
    on(document, "visibilitychange", () => { last = 0; });
    on(window, "pageshow", () => { last = 0; if (!frame && !reduce.matches) frame = requestAnimationFrame(render); });
    on(window, "pagehide", () => { cancelAnimationFrame(frame); frame = 0; last = 0; });
    syncMotion();
    return () => {
      abort.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
      if (dialog.open) dialog.close();
    };
  }

  function mountProject(root, url) {
    const id = new URL(url, location.href).searchParams.get("id");
    const p = projects.find(item => item.id === id);
    if (!p) {
      root.querySelector(".orbit-project-title").textContent = "Project unavailable";
      root.querySelector(".orbit-project-image").hidden = true;
      return () => {};
    }
    root.querySelector(".orbit-project-category").textContent = p.category;
    root.querySelector(".orbit-project-title").textContent = p.title;
    root.querySelector(".orbit-project-description").textContent = p.description;
    const image = root.querySelector(".orbit-project-image");
    image.src = p.image;
    image.alt = p.title;
    document.title = p.title + " — EBDE";
    return () => {};
  }

  function mount(root = document.querySelector(".orbit-page"), url = location.href) {
    dispose();
    if (!root) return;
    if (root.querySelector(".orbit-stage")) {
      document.title = "Selected work — EBDE / Orbit";
      dispose = mountOrbit(root);
    } else {
      dispose = mountProject(root, url);
    }
  }

  mount();
  // Only the experimental routes participate. Existing EBDE pages keep their own lifecycle.
  if (!window.barba || !window.gsap) return;
  const mask = document.createElement("div");
  mask.setAttribute("aria-hidden", "true");
  Object.assign(mask.style, {
    position: "fixed", inset: "0", background: "#fff", zIndex: "9999",
    pointerEvents: "none", visibility: "hidden", transform: "scaleY(0)", transformOrigin: "bottom"
  });
  document.body.append(mask);
  const animate = vars => new Promise(resolve => window.gsap.to(mask, { ...vars, onComplete: resolve }));
  window.barba.init({
    preventRunning: true,
    prevent: ({ el, href }) => {
      const url = new URL(href || el.href, location.href);
      return url.origin !== location.origin || !["/new/", "/new/index.html", "/new/project.html"].includes(url.pathname);
    },
    transitions: [{
      name: "orbit-mask",
      async leave() {
        dispose();
        if (reduce.matches) return;
        window.gsap.set(mask, { visibility: "visible", scaleY: 0, transformOrigin: "bottom" });
        await animate({ scaleY: 1, duration: .22, ease: "power2.inOut" });
      },
      enter({ next }) {
        mount(next.container, next.url.href);
        window.scrollTo(0, 0);
        if (reduce.matches) return;
        window.gsap.set(mask, { transformOrigin: "top" });
        return animate({ scaleY: 0, duration: .32, ease: "power2.inOut" });
      },
      after() { window.gsap.set(mask, { visibility: "hidden", scaleY: 0 }); }
    }]
  });
})();
