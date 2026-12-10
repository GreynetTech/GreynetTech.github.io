// Matinee public site: animated walkthroughs ("see it in action"), built from real screens of the app
// with a made-up demo library. Each demo is a list of steps: show a screen, move the pointer, tap, type, wait.
// Scripture taken from the New King James Version®. Copyright © 1982 by Thomas Nelson. Used by permission. All rights reserved.
// "Your word is a lamp to my feet And a light to my path." (Psalm 119:105)
(() => {
  const DEMOS = {
    watch: {
      label: "Pick and play",
      panes: { s: "desk" },
      steps: [
        { pane: "s", src: "demo/home.jpg?v=7", cap: "Home shows the day's picks, each with a reason, what you were watching and rows for your house.", cursor: [62, 60] },
        { wait: 900 },
        { pane: "s", cursor: [12.1, 29.2], click: true },
        { pane: "s", src: "demo/title.jpg?v=7", cap: "Every title has its own page: details, Play on TV, My List, ratings and More like this.", cursor: [12.1, 29.2] },
        { wait: 1200 },
        { pane: "s", cursor: [7.8, 60.3], click: true },
        { pane: "s", src: "demo/player.jpg?v=7", cap: "Press Play. Next time it picks up right where you stopped.", cursor: [56, 42] },
        { wait: 2800 }
      ]
    },
    search: {
      label: "Search",
      panes: { s: "desk" },
      steps: [
        { pane: "s", src: "demo/home.jpg?v=7", cap: "Looking for something? Start typing.", cursor: [55, 30] },
        { wait: 700 },
        { pane: "s", cursor: [74.2, 9.1], click: true },
        { pane: "s", type: { x: 68.7, y: 9.1, text: "light", size: 1.0, bg: "#231b13", w: 9 } },
        { pane: "s", src: "demo/search.jpg?v=7", cap: "Titles turn up as you type, with ones you could request below them.", clearType: true },
        { wait: 1200 },
        { pane: "s", cursor: [9.9, 45.8] },
        { wait: 2200 }
      ]
    },
    browse: {
      label: "Browse",
      panes: { s: "desk" },
      steps: [
        { pane: "s", src: "demo/lib-all.jpg?v=7", cap: "Each library is a wall of posters, A to Z.", cursor: [50, 55] },
        { wait: 1000 },
        { pane: "s", cursor: [14.8, 24.7], click: true },
        { pane: "s", src: "demo/lib-drama.jpg?v=7", cap: "Filter by genre, or sort by newest, recently added or top rated." },
        { wait: 900 },
        { pane: "s", cursor: [87.7, 17.5] },
        { wait: 2400 }
      ]
    },
    pair: {
      label: "Pair a TV",
      panes: { tv: "tv", ph: "phone" },
      steps: [
        { pane: "tv", src: "shots/roku-pair.jpg?v=6" },
        { pane: "ph", src: "demo/phone-home.jpg?v=7", cap: "The TV shows a short code. Grab your phone.", cursor: [55, 55] },
        { wait: 900 },
        { pane: "ph", cursor: [90.1, 4.0], click: true },
        { pane: "ph", src: "demo/phone-menu.jpg?v=7", cap: "Open your profile menu and choose Pair a TV." },
        { wait: 500 },
        { pane: "ph", cursor: [13.5, 54.2], click: true },
        { pane: "ph", src: "demo/phone-pair.jpg?v=7", cap: "Enter the code from the TV." },
        { pane: "ph", cursor: [50, 31.8], click: true },
        { pane: "ph", type: { x: 8.5, y: 31.8, text: "NAV 7B2", size: 5.3, spacing: ".2em", bg: "#111213", w: 34 } },
        { pane: "ph", src: "demo/phone-pair-typed.jpg?v=7", clearType: true },
        { pane: "ph", cursor: [14.2, 49.9], click: true },
        { pane: "tv", badge: "TV paired", cap: "Done. The TV signs in, no passwords typed with a remote." },
        { wait: 3000 }
      ]
    }
  };

  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function build(host, demo) {
    host.classList.add("demo-stage", demo.panes.tv ? "has-tv" : "solo");
    const panes = {};
    for (const [id, kind] of Object.entries(demo.panes)) {
      const p = document.createElement("div");
      p.className = "demo-pane " + kind;
      p.innerHTML = '<div class="demo-screen"><img class="a" alt=""><img class="b" alt=""><span class="demo-type"></span><div class="demo-badge"></div><div class="demo-cursor"><i></i></div></div>';
      host.appendChild(p);
      panes[id] = { el: p, front: p.querySelector("img.a"), back: p.querySelector("img.b"), cur: p.querySelector(".demo-cursor"), type: p.querySelector(".demo-type"), badge: p.querySelector(".demo-badge") };
    }
    const cap = document.createElement("p");
    cap.className = "demo-cap";
    cap.setAttribute("aria-live", "polite");
    host.appendChild(cap);
    return { panes, cap };
  }

  async function show(p, src) {
    if (p.front.getAttribute("src") === src) return;
    p.back.src = src;
    await p.back.decode().catch(() => {});
    p.back.classList.add("on"); p.front.classList.remove("on");
    [p.front, p.back] = [p.back, p.front];
    await sleep(reduce ? 0 : 450);
  }

  async function run(ctl) {
    const { demo, ui } = ctl;
    const token = ++ctl.token;
    const alive = () => ctl.token === token && ctl.playing;
    // reset
    for (const p of Object.values(ui.panes)) { p.badge.classList.remove("on"); p.type.textContent = ""; p.cur.classList.remove("on"); }
    for (const st of demo.steps) {
      if (!alive()) return;
      const p = st.pane ? ui.panes[st.pane] : null;
      if (st.cap) ui.cap.textContent = st.cap;
      if (p && st.clearType) p.type.textContent = "";
      if (p && st.src) await show(p, st.src);
      if (p && st.cursor) {
        p.cur.classList.add("on");
        p.cur.style.left = st.cursor[0] + "%"; p.cur.style.top = st.cursor[1] + "%";
        await sleep(reduce ? 0 : 950);
      }
      if (p && st.click) { p.cur.classList.remove("tap"); void p.cur.offsetWidth; p.cur.classList.add("tap"); await sleep(380); }
      if (p && st.type) {
        const t = st.type; p.type.style.left = t.x + "%"; p.type.style.top = t.y + "%";
        p.type.style.fontSize = t.size + "cqw"; p.type.style.letterSpacing = t.spacing || "normal";
        p.type.style.background = t.bg || "transparent"; p.type.style.minWidth = t.w ? t.w + "cqw" : "0";
        for (let i = 1; i <= t.text.length; i++) { if (!alive()) return; p.type.textContent = t.text.slice(0, i); await sleep(reduce ? 0 : 130); }
        await sleep(350);
      }
      if (p && st.badge) { p.badge.textContent = "✓ " + st.badge; p.badge.classList.add("on"); await sleep(300); }
      if (st.wait) await sleep(st.wait);
    }
    if (alive()) { await sleep(1200); if (alive()) run(ctl); }
  }

  document.querySelectorAll("[data-demos]").forEach(root => {
    const ids = root.dataset.demos.split(/\s+/).filter(id => DEMOS[id]);
    const tabs = document.createElement("div");
    tabs.className = "demo-tabs"; tabs.setAttribute("role", "tablist");
    const stageWrap = document.createElement("div");
    root.append(tabs, stageWrap);
    const ctl = { token: 0, playing: false, demo: null, ui: null };
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "demo-pp";
    const setBtn = () => { btn.textContent = ctl.playing ? "Pause" : "Play"; btn.setAttribute("aria-label", ctl.playing ? "Pause the demo" : "Play the demo"); };
    btn.onclick = () => { ctl.playing = !ctl.playing; setBtn(); if (ctl.playing) run(ctl); };
    function select(id) {
      tabs.querySelectorAll("button").forEach(b => b.setAttribute("aria-selected", b.dataset.id === id));
      stageWrap.innerHTML = "";
      const host = document.createElement("div");
      stageWrap.appendChild(host);
      ctl.demo = DEMOS[id]; ctl.ui = build(host, ctl.demo);
      // first screens right away, so a paused demo still shows something
      for (const st of ctl.demo.steps) if (st.src && st.pane && !ctl.ui.panes[st.pane].front.getAttribute("src")) { ctl.ui.panes[st.pane].front.src = st.src; ctl.ui.panes[st.pane].front.classList.add("on"); }
      ctl.ui.cap.textContent = (ctl.demo.steps.find(s => s.cap) || {}).cap || "";
      host.appendChild(btn);
      ctl.token++;
      if (ctl.playing) run(ctl);
    }
    ids.forEach(id => {
      const b = document.createElement("button");
      b.type = "button"; b.setAttribute("role", "tab"); b.dataset.id = id; b.textContent = DEMOS[id].label;
      b.onclick = () => { ctl.playing = !reduce || ctl.playing; setBtn(); select(id); };
      tabs.appendChild(b);
    });
    if (ids.length < 2) tabs.hidden = true;
    select(ids[0]);
    setBtn();
    if (!reduce) new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting && !ctl.started) { ctl.started = true; ctl.playing = true; setBtn(); run(ctl); }
    }), { threshold: .35 }).observe(root);
  });
})();
