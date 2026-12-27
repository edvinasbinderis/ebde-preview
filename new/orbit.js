(() => {
  "use strict";

  // The five original EBDE covers, each with the same 3:4 crop.
  const projects = [
    { id: "wite", title: "WITE", category: "Identity", description: "Visual identity", image: "/wite.webp", href: "/work/wite/" },
    { id: "rolandas", title: "Rolandas Mackevičius", category: "Art direction", description: "Personal brand and art direction", image: "/rolandas.webp" },
    { id: "hide", title: "HIDE — Tropic Affair", category: "Packaging", description: "Packaging design", image: "/hide.webp" },
    { id: "elta", title: "ELTA", category: "Digital", description: "Website design", image: "/elta.webp" },
    { id: "redbull", title: "Red Bull Zero", category: "Motion", description: "Campaign motion — still frame", image: "/redbull.webp" }
  ];
  const sequence = projects;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const mobile = matchMedia("(max-width: 700px)");
  let dispose = () => {};

  function listInto(element) {
    element.replaceChildren(...projects.map((p, i) => {
      const a = document.createElement("button");
      a.type = "button";
      a.className = "orbit-list-link";
      a.dataset.project = p.id;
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
    const description = root.querySelector(".orbit-hover-description");
    const dialog = root.querySelector(".orbit-dialog");
    const workDialog = root.querySelector(".orbit-work-dialog");
    let workReturn = null;
    const trigger = root.querySelector(".orbit-index-trigger");
    const disciplines = [...root.querySelectorAll(".orbit-disciplines button")];
    let filter = null, dialogReturn = trigger;
    const abort = new AbortController();
    const on = (el, event, fn, options = {}) => el.addEventListener(event, fn, { ...options, signal: abort.signal });
    listInto(root.querySelector(".orbit-dialog-list"));
    listInto(root.querySelector(".orbit-static"));
    const cards = sequence.map((p, i) => {
      const a = document.createElement("button");
      a.type = "button";
      a.className = "orbit-card";
      a.dataset.project = p.id;
      a.setAttribute("aria-label", p.title + " — " + p.category);
      const img = document.createElement("img");
      img.src = p.image;
      img.alt = "";
      img.draggable = false;
      img.decoding = "async";
      const crop = document.createElement("span");
      crop.className = "orbit-card-crop";
      crop.append(img);
      a.append(crop);
      holder.append(a);
      return a;
    });

    let width = 0, height = 0, baseWidth = 0, frame = 0, last = 0, angle = .12;
    let projection = { offsetX: 0, offsetY: 0, fit: 1 };
    let centerHalfWidth = 48, centerHalfHeight = 90;
    let speed = .20, hovered = null, focused = null, dragging = false;
    let pointer = null, startX = 0, prevX = 0, prevTime = 0, dragged = false, momentum = 0;
    let entrance = 1, entranceStart = 0;
    const highlights = cards.map(() => 0);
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
        ? Math.min(96, width * .19, height * .20)
        : Math.min(170, width * .105, height * .27);
      baseWidth = cardWidth;
      stage.style.setProperty("--card-width", cardWidth + "px");
      const centerBox = root.querySelector(".orbit-center").getBoundingClientRect();
      centerHalfWidth = centerBox.width / 2;
      centerHalfHeight = centerBox.height / 2;
      const small = mobile.matches;
      const rx = small ? width * .315 : Math.min(width * .225, height * .48);
      const ry = small ? height * .35 : Math.min(height * .30, width * .23);
      const tilt = small ? -.16 : -.28;
      const cs = Math.cos(tilt), sn = Math.sin(tilt);
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      for (let i = 0; i < 96; i++) {
        const t = i * Math.PI * 2 / 96;
        const u = Math.cos(t), v = Math.sin(t);
        const perspective = 1 / (1 - .38 * (.86 * u + .24 * v));
        const x = (rx * u * cs - ry * v * sn) * perspective;
        const y = (rx * u * sn + ry * v * cs) * perspective;
        const halfW = cardWidth * perspective / 2;
        const halfH = halfW * 4 / 3;
        minX = Math.min(minX, x - halfW);
        maxX = Math.max(maxX, x + halfW);
        minY = Math.min(minY, y - halfH);
        maxY = Math.max(maxY, y + halfH);
      }
      const fit = Math.min(1, (width - 16) / (maxX - minX), (height - 16) / (maxY - minY));
      projection = { offsetX: (minX + maxX) / 2, offsetY: (minY + maxY) / 2, fit };
    }
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    resize();

    function describe(index) {
      const p = index == null ? null : sequence[index];
      center.textContent = p ? p.title : "Selected work";
      kicker.textContent = p ? p.category : "EBDE / 001";
      description.textContent = p ? p.description : "";
      root.querySelector(".orbit-center").classList.toggle("is-project", Boolean(p));
      cards.forEach((card, i) => card.classList.toggle("is-highlighted", i === index));
    }
    cards.forEach((card, i) => {
      on(card, "pointerenter", e => {
        if (e.pointerType === "mouse" && !dragging) { hovered = i; describe(i); }
      });
      on(card, "pointerleave", () => {
        if (hovered === i) { hovered = null; describe(focused); }
      });
      on(card, "focus", () => {
        if (!mobile.matches || card.matches(":focus-visible")) { focused = i; describe(i); }
      });
      on(card, "blur", () => { focused = null; describe(hovered); });
    });
    // Keep project clicks on this page while the landing is being developed.
    on(root, "click", e => {
      const project = e.target.closest("[data-project]");
      if (!project) return;
      e.preventDefault();
      workReturn = project;
      workDialog.showModal();
    });
    on(root.querySelector(".orbit-work-close"), "click", () => workDialog.close());
    on(workDialog, "click", e => {
      if (e.target !== workDialog) return;
      const r = workDialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) workDialog.close();
    });
    on(workDialog, "close", () => {
      workReturn?.focus({ preventScroll: true });
      workReturn = null;
    });
    on(trigger, "click", () => { dialogReturn = trigger; dialog.showModal(); });
    on(root.querySelector(".orbit-close"), "click", () => dialog.close());
    on(dialog, "click", e => { if (e.target === dialog) dialog.close(); });
    on(dialog, "close", () => {
      listInto(root.querySelector(".orbit-dialog-list"));
      root.querySelector("#orbit-index-title").textContent = "Project index";
      dialogReturn?.focus({ preventScroll: true });
    });
    function filterCategory(category) {
      filter = category;
      cards.forEach((card, i) => {
        card.classList.toggle("is-filtered-out", Boolean(category && sequence[i].category !== category));
        card.classList.toggle("is-filtered-match", Boolean(category && sequence[i].category === category));
      });
    }
    disciplines.forEach(button => {
      const category = button.dataset.category;
      on(button, "pointerenter", e => { if (e.pointerType === "mouse") filterCategory(category); });
      on(button, "pointerleave", () => filterCategory(null));
      on(button, "focus", () => { if (!mobile.matches || button.matches(":focus-visible")) filterCategory(category); });
      on(button, "blur", () => filterCategory(null));
      on(button, "click", () => {
        dialogReturn = button;
        const list = root.querySelector(".orbit-dialog-list");
        listInto(list);
        [...list.children].forEach((a, i) => { a.hidden = sequence[i].category !== category; });
        if (!sequence.some(p => p.category === category)) {
          const message = document.createElement("p");
          message.className = "orbit-empty";
          message.textContent = "No projects in this selection.";
          list.append(message);
        }
        root.querySelector("#orbit-index-title").textContent = category;
        dialog.showModal();
      });
    });
    const avatarHost = root.querySelector(".orbit-avatar");
    if (avatarHost) {
      import("/ebde-avatar.js").then(({ avatar }) => {
        if (avatarHost.isConnected) avatar(avatarHost);
      }).catch(() => { /* Keep the original static chrome image as a fallback. */ });
    }
    on(stage, "pointerdown", e => {
      dragged = false;
      if (e.button !== 0 || !e.isPrimary || (e.target.closest("button") && !e.target.closest(".orbit-card"))) return;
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
      if (!dragging && !dialog.open && !workDialog.open) {
        momentum *= Math.exp(-2.1 * dt);
        const target = hovered != null || focused != null ? .035 : .20;
        speed += (target - speed) * (1 - Math.exp(-2.8 * dt));
        angle += (speed + momentum) * dt;
      }
      const small = mobile.matches;
      // A compact tilted ellipse projected from a single 3D plane.
      const rx = small ? width * .315 : Math.min(width * .225, height * .48);
      const ry = small ? height * .35 : Math.min(height * .30, width * .23);
      const tilt = small ? -.16 : -.28;
      const cs = Math.cos(tilt), sn = Math.sin(tilt);
      const cx = width * .5, cy = height * .5;
      cards.forEach((card, i) => {
        const active = hovered === i || focused === i;
        const filteredMatch = filter && sequence[i].category === filter;
        highlights[i] += ((active ? 1 : filteredMatch ? .25 : 0) - highlights[i]) * (1 - Math.exp(-12 * dt));
        const hover = highlights[i];
        // During the entrance each cover travels into place along the same orbit.
        const local = Math.max(0, Math.min(1, (entrance * 1.35 - i * .07) / 1.07));
        const arrival = 1 - Math.pow(1 - local, 3);
        const t = angle + i * Math.PI * 2 / cards.length
          + .045 * Math.sin(i * 2.4) - (1 - arrival) * 1.25;
        const u = Math.cos(t), v = Math.sin(t);
        const z = .86 * u + .24 * v;
        const perspective = 1 / (1 - .38 * z);
        const x = rx * u, y = ry * v;
        let px = cx + ((x * cs - y * sn) * perspective - projection.offsetX) * projection.fit;
        let py = cy + ((x * sn + y * cs) * perspective - projection.offsetY) * projection.fit;
        const scale = perspective * projection.fit * (1 + .18 * hover);
        const rotation = 2.2 * Math.sin(t + .5) * (1 - hover);
        if (small) {
          const halfW = baseWidth * scale / 2;
          const halfH = halfW * 4 / 3;
          const radians = Math.abs(rotation) * Math.PI / 180;
          const boundX = halfW * Math.cos(radians) + halfH * Math.sin(radians) + 3;
          const boundY = halfH * Math.cos(radians) + halfW * Math.sin(radians) + 3;
          // Keep the mobile discipline list clear as covers pass its corners.
          const dx = px - cx, dy = py - cy;
          const nx = Math.abs(dx) / (centerHalfWidth + boundX + 5);
          const ny = Math.abs(dy) / (centerHalfHeight + boundY + 5);
          const distance = Math.pow(Math.pow(nx, 6) + Math.pow(ny, 6), 1 / 6);
          if (distance > 0 && distance < 1) {
            px = cx + dx / distance;
            py = cy + dy / distance;
          }
          px = Math.max(boundX, Math.min(width - boundX, px));
          py = Math.max(boundY, Math.min(height - boundY, py));
        }
        card.style.transform = "translate3d(" + px.toFixed(2) + "px," + py.toFixed(2) + "px,0) translate(-50%,-50%) scale(" + scale.toFixed(4) + ") rotate(" + rotation.toFixed(2) + "deg)";
        card.style.zIndex = String(active ? 150 : 20 + Math.round((z + 1.2) * 35));
        card.style.setProperty("--card-opacity", String(arrival));
        card.style.setProperty("--hover-zoom", String(1 + .16 * hover));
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
      if (workDialog.open) workDialog.close();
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
