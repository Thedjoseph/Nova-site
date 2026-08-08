(() => {
  "use strict";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* ---------------- Icons ---------------- */

  const ICONS = {
    dashboard: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
    sparkles: '<path d="M9.94 2.36a.75.75 0 0 1 1.12 0l2.1 2.53a.75.75 0 0 0 .24.2l3.23 1.3a.75.75 0 0 1 0 1.38l-3.23 1.3a.75.75 0 0 0-.24.2l-2.1 2.53a.75.75 0 0 1-1.12 0l-2.1-2.53a.75.75 0 0 0-.24-.2l-3.23-1.3a.75.75 0 0 1 0-1.38l3.23-1.3a.75.75 0 0 0 .24-.2z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M12 3a14.5 14.5 0 0 0 0 18 14.5 14.5 0 0 0 0-18"/><path d="M3 12h18"/>',
    rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    "chevron-right": '<path d="m9 18 6-6-6-6"/>',
    "chevron-down": '<path d="m6 9 6 6 6-6"/>',
    "chevron-up": '<path d="m18 15-6-6-6 6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    pen: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/>',
    "arrow-right": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    "arrow-left": '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
    lock: '<rect x="3" y="11" width="18" height="10" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/>',
    tablet: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M12 18h.01"/>',
    smartphone: '<rect x="5" y="2" width="14" height="20" rx="2.5"/><path d="M12 18h.01"/>',
    undo: '<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/>',
    redo: '<path d="M21 7v6h-6"/><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7"/>',
    eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    save: '<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/>',
    menu: '<path d="M3 6h18"/><path d="M3 12h18"/><path d="M3 18h18"/>',
    star: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"/>',
    sliders: '<path d="M4 6h10"/><path d="M18 6h2"/><path d="M4 12h4"/><path d="M12 12h8"/><path d="M4 18h10"/><path d="M18 18h2"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="16" cy="18" r="2"/>',
    type: '<polyline points="4 7 4 4 20 4 20 7"/><path d="M9 20h6"/><path d="M12 4v16"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    filter: '<path d="M22 3H2l8 9.46V19l4 2v-8.54Z"/>',
    more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
    calendar: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
    server: '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01"/><path d="M6 18h.01"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1 1 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    "check-circle": '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/>',
    "alert-circle": '<circle cx="12" cy="12" r="9"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
    "trending-up": '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
    quote: '<path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h1c0 2.5-1.5 4.5-4 5v2c4.5-.5 8-3.5 8-8V5a2 2 0 0 0-2-2z"/><path d="M6 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h1c0 2.5-1.5 4.5-4 5v2c4.5-.5 8-3.5 8-8V5a2 2 0 0 0-2-2z"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 5L2 7"/>',
    bell: '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
    crown: '<path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/>',
    palette: '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
    layers: '<path d="m12 2 8.5 4.5a1 1 0 0 1 0 1L12 12 3.5 7.5a1 1 0 0 1 0-1z"/><path d="m12 12 8.5 4.5a1 1 0 0 1 0 1L12 22l-8.5-4.5a1 1 0 0 1 0-1z"/>',
    mouse: '<path d="m3 3 7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/><path d="m13 13 6 6"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    message: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>'
  };

  function fillIcons(root) {
    (root || document).querySelectorAll("[data-i]").forEach((el) => {
      const name = el.dataset.i;
      const paths = ICONS[name];
      if (!paths) return;
      el.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        paths +
        "</svg>";
    });
  }

  /* ---------------- Data ---------------- */

  const ACCENTS = {
    violet: { c: "#7c5cff", c2: "#4f7dff" },
    blue: { c: "#3b82f6", c2: "#2563eb" },
    cyan: { c: "#06b6d4", c2: "#0ea5e9" },
    green: { c: "#10b981", c2: "#059669" },
    amber: { c: "#f59e0b", c2: "#ea580c" },
    rose: { c: "#f43f5e", c2: "#ec4899" },
    ink: { c: "#1f2937", c2: "#4b5563" }
  };

  const PROJECTS = [
    { name: "Kadia Studio", domain: "kadia.wayhost.app", status: "published", edited: "2h ago", accent: "violet", initials: "KS", grad: "g1" },
    { name: "Bénin Eats", domain: "benineats.wayhost.app", status: "published", edited: "yesterday", accent: "amber", initials: "BE", grad: "g2" },
    { name: "Océan Bleu Hotel", domain: "oceanbleu.wayhost.app", status: "draft", edited: "3d ago", accent: "cyan", initials: "OB", grad: "g3" },
    { name: "Aurora Consulting", domain: "aurora.wayhost.app", status: "published", edited: "5d ago", accent: "blue", initials: "AC", grad: "g1" },
    { name: "Le Petit Café", domain: "lepetitcafe.wayhost.app", status: "draft", edited: "1w ago", accent: "rose", initials: "LC", grad: "g4" },
    { name: "Fédération Sportive", domain: "federation.wayhost.app", status: "published", edited: "2w ago", accent: "green", initials: "FS", grad: "g3" }
  ];

  const DEPLOYS = [
    { site: "Kadia Studio", initials: "KS", grad: "g1", status: "ok", date: "Aug 7, 14:32", version: "v1.4.2", domain: "kadia.wayhost.app", duration: "42s" },
    { site: "Bénin Eats", initials: "BE", grad: "g2", status: "building", date: "Aug 7, 16:05", version: "v2.0.0", domain: "benineats.wayhost.app", duration: "1m 08s" },
    { site: "Aurora Consulting", initials: "AC", grad: "g1", status: "ok", date: "Aug 6, 09:18", version: "v1.2.0", domain: "aurora.wayhost.app", duration: "38s" },
    { site: "Océan Bleu Hotel", initials: "OB", grad: "g3", status: "failed", date: "Aug 5, 22:41", version: "v1.0.1", domain: "oceanbleu.wayhost.app", duration: "0:04" },
    { site: "Kadia Studio", initials: "KS", grad: "g1", status: "ok", date: "Aug 4, 11:20", version: "v1.3.0", domain: "kadia.wayhost.app", duration: "51s" }
  ];

  const GEN_STEPS = [
    { t: "Understanding your brief", d: 950 },
    { t: "Planning the website structure", d: 1400 },
    { t: "Designing the interface", d: 2100 },
    { t: "Generating content", d: 1800 },
    { t: "Optimizing responsiveness", d: 1200 },
    { t: "Preparing deployment", d: 800 }
  ];

  const GEN_SUBS = [
    "We're turning your brief into a real website",
    "Choosing the perfect layout and structure",
    "Applying colors, typography and spacing",
    "Writing copy that speaks to your audience",
    "Making it pixel-perfect on every screen",
    "Getting everything ready for publishing"
  ];

  const GEN_CHIP = ["Generating...", "Structuring...", "Designing...", "Writing copy...", "Polishing...", "Finalizing..."];

  let selectedAccent = "violet";
  let genTimer = null;
  let menuEl = null;
  let editingStarted = false;

  /* ---------------- Site factory ---------------- */

  function makeSite(accent) {
    const tpl = $("#siteTpl");
    const node = tpl.content.firstElementChild.cloneNode(true);
    const a = ACCENTS[accent] || ACCENTS.violet;
    node.style.setProperty("--sa", a.c);
    node.style.setProperty("--sa2", a.c2);
    return node;
  }

  function projectThumb(accent) {
    const inner = document.createElement("div");
    inner.className = "thumb-inner";
    inner.appendChild(makeSite(accent));
    return inner;
  }

  function renderProjectCards(container, list) {
    container.innerHTML = list
      .map(
        (p) => `
      <article class="project-card" data-open="editor">
        <div class="project-thumb">
          <div class="thumb"></div>
          <span class="badge ${p.status === "published" ? "badge-green" : "badge-gray"}"><span class="dot"></span>${p.status === "published" ? "Published" : "Draft"}</span>
          <div class="project-overlay">
            <button class="btn btn-primary btn-sm" data-open="editor"><i class="ic" data-i="pen"></i>Open editor</button>
          </div>
        </div>
        <div class="project-body">
          <div class="project-name">${p.name}</div>
          <div class="project-domain"><i class="ic" data-i="globe"></i>${p.domain}</div>
          <div class="project-foot">
            <span class="muted">Edited ${p.edited}</span>
            <button class="icon-btn" data-more data-name="${p.name}"><i class="ic" data-i="more"></i></button>
          </div>
        </div>
      </article>`
      )
      .join("");
    $$(".thumb", container).forEach((t) => {
      const accent = t.parentElement.parentElement.getAttribute("data-open")
        ? PROJECTS[$$(".project-card", container).indexOf(t.parentElement.parentElement)]?.accent || "violet"
        : "violet";
      t.appendChild(projectThumb(accent));
    });
    fillIcons(container);
  }

  function renderDeploys() {
    const body = $("#deployBody");
    body.innerHTML = DEPLOYS.map(
      (d) => `
      <tr>
        <td>
          <div class="site-cell">
            <span class="site-avatar ${d.grad}">${d.initials}</span>
            <div><b>${d.site}</b><span>wayhost.app</span></div>
          </div>
        </td>
        <td>
          <span class="status-badge ${d.status === "ok" ? "status-ok" : d.status === "building" ? "status-building" : "status-failed"}">
            ${d.status === "building" ? "<i></i>" : ""}
            ${d.status === "ok" ? "Successful" : d.status === "building" ? "Building" : "Failed"}
          </span>
        </td>
        <td>${d.date}</td>
        <td><span class="version-chip">${d.version}</span></td>
        <td><span class="mono">${d.domain}</span></td>
        <td class="right">${d.duration}</td>
      </tr>`
    ).join("");
  }

  /* ---------------- Navigation ---------------- */

  function showScreen(id) {
    $$(".screen").forEach((s) => s.classList.remove("active"));
    const target = $("#screen-" + id);
    if (target) target.classList.add("active");
    document.body.classList.toggle("editor-open", id === "editor");
    $$(".side-item").forEach((b) => b.classList.toggle("active", b.dataset.goto === id));
    $$(".mobile-nav button").forEach((b) => b.classList.toggle("active", b.dataset.goto === id));
    closePanels();
    if (id !== "editor") $(".app-main").scrollTop = 0;
    if (id === "editor") initEditor();
  }

  /* ---------------- Toast ---------------- */

  function toast(msg, icon) {
    const root = $("#toastRoot");
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<i class="ic" data-i="${icon || "check"}"></i><span>${msg}</span>`;
    fillIcons(el);
    root.appendChild(el);
    setTimeout(() => {
      el.classList.add("out");
      setTimeout(() => el.remove(), 350);
    }, 2600);
  }

  /* ---------------- Create screen ---------------- */

  function buildSwatches(container, groupName) {
    container.innerHTML = Object.keys(ACCENTS)
      .map(
        (k) =>
          `<button class="swatch ${k === selectedAccent ? "active" : ""}" data-key="${k}" data-group="${groupName}" style="--c:${ACCENTS[k].c};background:linear-gradient(135deg, ${ACCENTS[k].c}, ${ACCENTS[k].c2})" aria-label="${k}"></button>`
      )
      .join("");
  }

  /* ---------------- Generation flow ---------------- */

  function resetGeneration() {
    const steps = $("#genSteps");
    steps.innerHTML = GEN_STEPS.map(
      (s) => `<li data-step><span class="step-dot"><i class="ic" data-i="check"></i></span><span>${s.t}</span><span class="step-time">${(s.d / 1000).toFixed(1)}s</span></li>`
    ).join("");
    fillIcons(steps);
    $("#genBarFill").style.width = "0%";
    $("#genPercent").textContent = "0%";
    $("#genSub").textContent = GEN_SUBS[0];
    $("#genChip").textContent = GEN_CHIP[0];
    $("#genChip").style.color = "";
    $("#genActions").hidden = true;
    const site = $("#genSite");
    site.innerHTML = "";
    site.appendChild(makeSite(selectedAccent));
  }

  function runGeneration() {
    resetGeneration();
    const steps = $$("#genSteps li");
    const site = $("#genSite");
    const secs = $$(".sec", site);
    const reveal = [
      ["nav", 600],
      ["hero", 1400],
      ["features", 2600],
      ["services", 3600],
      ["portfolio", 4800],
      ["testimonials", 5800],
      ["cta", 6600],
      ["footer", 7300]
    ];

    let acc = 0;
    reveal.forEach(([key, at]) => {
      setTimeout(() => {
        const el = $(`.sec[data-sec="${key}"]`, site);
        if (el) el.classList.add("revealed");
      }, at);
    });

    async function run() {
      for (let i = 0; i < steps.length; i++) {
        steps[i].classList.add("current");
        $("#genSub").textContent = GEN_SUBS[i];
        $("#genChip").textContent = GEN_CHIP[i];
        await wait(GEN_STEPS[i].d);
        steps[i].classList.remove("current");
        steps[i].classList.add("done");
        const pct = Math.round(((i + 1) / steps.length) * 100);
        $("#genBarFill").style.width = pct + "%";
        $("#genPercent").textContent = pct + "%";
      }
      secs.forEach((s) => s.classList.add("revealed"));
      $("#genChip").textContent = "Ready";
      $("#genChip").style.color = "#5eead4";
      $("#genSub").textContent = "Your website is ready to edit";
      $("#genActions").hidden = false;
    }
    run();
  }

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  /* ---------------- Editor ---------------- */

  function initEditor() {
    if (editingStarted) return;
    editingStarted = true;
    const canvas = $("#canvas");
    canvas.innerHTML = "";
    canvas.appendChild(makeSite(selectedAccent));
    applyDesignToSite();
  }

  function editorSite() {
    return $("#canvas .site");
  }

  function selectSection(sec) {
    $$(".sec", editorSite()).forEach((s) => s.classList.toggle("sel", s.dataset.sec === sec));
    $$("#sectionList .sec-item").forEach((b) => b.classList.toggle("active", b.dataset.sec === sec));
    const el = $(`.sec[data-sec="${sec}"]`, editorSite());
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
      $$(".canvas .site .sec.sel").forEach((s) => {
        if (s !== el) s.classList.remove("sel");
      });
    }
  }

  function applyDesignToSite() {
    const site = editorSite();
    if (!site) return;
    const a = ACCENTS[selectedAccent] || ACCENTS.violet;
    site.style.setProperty("--sa", a.c);
    site.style.setProperty("--sa2", a.c2);
    site.style.setProperty("--s-radius", $("#radiusRange").value + "px");
    site.style.setProperty("--s-space", $("#spaceRange").value + "px");
    site.style.background = $("#siteBg").value;
    const title = $(".s-hero-title", site);
    if (title) title.style.fontSize = $("#headingSize").value + "px";
    const idx = ["Inter", "'Space Grotesk', sans-serif", "Georgia, serif", "'Poppins', sans-serif"].indexOf($("#fontSelect").value);
    site.dataset.font = String(idx);
    site.classList.toggle("shadow", $("#shadowToggle").classList.contains("on"));
  }

  function markUnsaved() {
    const s = $("#saveState");
    s.textContent = "Unsaved";
    s.closest(".dot-status").classList.add("saving");
  }

  /* ---------------- AI assistant ---------------- */

  function aiSend() {
    const input = $("#aiInput");
    const text = input.value.trim();
    if (!text) return;
    const chat = $("#aiChat");
    const user = document.createElement("div");
    user.className = "ai-msg ai-user";
    user.innerHTML = `<span>${escapeHtml(text)}</span>`;
    chat.appendChild(user);

    const typing = document.createElement("div");
    typing.className = "ai-msg ai-assistant";
    typing.innerHTML = `<span class="ai-pip">✦</span><span class="typing">Thinking<span style="opacity:.4">...</span></span>`;
    chat.appendChild(typing);
    chat.scrollTop = chat.scrollHeight;
    input.value = "";

    setTimeout(() => {
      typing.remove();
      const reply = document.createElement("div");
      reply.className = "ai-msg ai-assistant";
      const isHero = /hero|premium|elegant|nice|better/.test(text.toLowerCase());
      const isPricing = /pricing|price|section/.test(text.toLowerCase());
      reply.innerHTML = `<span class="ai-pip">✦</span><span>${isHero ? "Done! I've made the hero section more premium — refined typography, a subtle glow and a softer gradient." : isPricing ? "I've added a clean three-tier pricing section under your services. You can edit the amounts in the panel." : "Done! I've applied that change across the page. Take a look and tell me what you think."}</span>`;
      chat.appendChild(reply);
      chat.scrollTop = chat.scrollHeight;

      if (isHero) {
        $(".s-hero", editorSite()).classList.add("enhanced");
        toast("Hero section enhanced ✨");
      } else if (isPricing) {
        toast("Pricing section added");
      } else {
        $(".s-hero", editorSite()).classList.add("enhanced");
        toast("Change applied");
      }
      markUnsaved();
    }, 1500);
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  /* ---------------- Publish flow ---------------- */

  const PUB_STEPS = ["Connecting to Wayhost", "Uploading your files", "Configuring SSL", "Finalizing deployment"];

  function openModal(card) {
    $("#publishCard").innerHTML = card;
    $("#publishModal").hidden = false;
    fillIcons($("#publishModal"));
  }

  function closeModal() {
    $("#publishModal").hidden = true;
  }

  function openPublish() {
    openModal(`
      <div class="modal-head">
        <div><h3>Publish your website</h3><p>Deploy to the web in one click.</p></div>
        <button class="icon-btn" data-close><i class="ic" data-i="x"></i></button>
      </div>
      <div class="pub-dest">
        <div class="dest-brand">
          <span class="dest-logo">W</span>
          <div><b>Wayhost</b><span>Fast, reliable hosting</span></div>
          <span class="badge badge-green">Recommended</span>
        </div>
        <ul class="dest-list">
          <li><i class="ic" data-i="check"></i>Hosting</li>
          <li><i class="ic" data-i="check"></i>SSL certificate</li>
          <li><i class="ic" data-i="check"></i>Automatic deployment</li>
          <li><i class="ic" data-i="check"></i>Performance optimization</li>
        </ul>
      </div>
      <label class="option-label">Choose your domain</label>
      <div class="radio-cards">
        <button class="radio-card active" data-radio="sub">
          <span class="radio-dot"></span>
          <div><b>Use a Wayhost subdomain</b><span class="mono">kadiastudio.wayhost.app</span></div>
        </button>
        <button class="radio-card" data-radio="custom">
          <span class="radio-dot"></span>
          <div><b>Connect a custom domain</b><span class="muted">e.g. kadiastudio.com</span></div>
        </button>
      </div>
      <div class="domain-input" id="domainInput" hidden>
        <input type="text" value="kadiastudio.com" />
        <button class="btn btn-ghost btn-sm">Verify</button>
      </div>
      <button class="btn btn-primary btn-lg w-full" id="publishBtn"><i class="ic" data-i="rocket"></i>Publish with Wayhost</button>
    `);
  }

  function runPublish() {
    openModal(`
      <div class="modal-head">
        <div><h3>Deploying to Wayhost</h3><p>Almost there — this takes a few seconds.</p></div>
      </div>
      <div class="publish-progress">
        <div class="gen-bar"><i id="pubBar" style="width:0%"></i></div>
        <ul class="progress-steps" id="pubSteps">
          ${PUB_STEPS.map((s) => `<li><span class="step-dot"><i class="ic" data-i="check"></i></span><span>${s}</span></li>`).join("")}
        </ul>
      </div>
    `);
    const items = $$("#pubSteps li");
    async function go() {
      for (let i = 0; i < items.length; i++) {
        items[i].classList.add("active");
        await wait(900);
        items[i].classList.remove("active");
        items[i].classList.add("done");
        $("#pubBar").style.width = Math.round(((i + 1) / items.length) * 100) + "%";
      }
      await wait(400);
      showSuccess();
    }
    go();
  }

  function showSuccess() {
    openModal(`
      <div class="success-view">
        <div class="success-orb"><i class="ic" data-i="check"></i></div>
        <h3>Your website is live 🎉</h3>
        <p>Kadia Studio is now published and available to the world.</p>
        <div class="success-url">
          <i class="ic" data-i="lock"></i>
          <span class="url">https://kadiastudio.wayhost.app</span>
          <button class="icon-btn" id="copyLink"><i class="ic" data-i="copy"></i></button>
        </div>
        <div class="success-actions">
          <button class="btn btn-primary" id="openSite"><i class="ic" data-i="external"></i>Open website</button>
          <button class="btn btn-secondary" data-close-site><i class="ic" data-i="grid"></i>Manage website</button>
        </div>
      </div>
    `);
    $("#copyLink").addEventListener("click", () => copyText("https://kadiastudio.wayhost.app"));
    $("#openSite").addEventListener("click", () => toast("Opening your live website"));
    $("#publishModal [data-close-site]").addEventListener("click", () => {
      closeModal();
      showScreen("websites");
    });
  }

  function copyText(text) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => toast("Link copied to clipboard"));
    } else {
      toast("Link copied to clipboard");
    }
  }

  /* ---------------- More menu ---------------- */

  function openMenu(btn) {
    if (!menuEl) {
      menuEl = document.createElement("div");
      menuEl.className = "toast-root";
      menuEl.style.cssText = "position:fixed;left:auto;right:16px;top:auto;bottom:auto;transform:none;align-items:flex-start;z-index:300;background:var(--surface-2);border:1px solid var(--border-strong);border-radius:12px;padding:6px;min-width:170px;box-shadow:0 24px 60px rgba(0,0,0,.7)";
      document.body.appendChild(menuEl);
    }
    const name = btn.dataset.name || "this website";
    menuEl.innerHTML = [
      `<button class="menu-item" data-act="Edit ${name}"><i class="ic" data-i="pen"></i>Open editor</button>`,
      `<button class="menu-item" data-act="Duplicating ${name}"><i class="ic" data-i="copy"></i>Duplicate</button>`,
      `<button class="menu-item" data-act="Settings for ${name}"><i class="ic" data-i="settings"></i>Settings</button>`,
      `<button class="menu-item danger" data-act="Deleted ${name}"><i class="ic" data-i="x"></i>Delete</button>`
    ].join("");
    fillIcons(menuEl);
    menuEl.style.display = "flex";
    const r = btn.getBoundingClientRect();
    menuEl.style.top = r.bottom + 8 + "px";
    menuEl.style.left = Math.min(r.right - 170, window.innerWidth - 190) + "px";
    menuEl.querySelectorAll(".menu-item").forEach((b) =>
      b.addEventListener("click", () => {
        menuEl.style.display = "none";
        toast(b.dataset.act);
      })
    );
    setTimeout(() => {
      const close = (e) => {
        if (!menuEl.contains(e.target) && e.target !== btn) {
          menuEl.style.display = "none";
          document.removeEventListener("click", close);
        }
      };
      document.addEventListener("click", close);
    }, 0);
  }

  /* ---------------- Preview ---------------- */

  function buildPreviewModal() {
    const modal = document.createElement("div");
    modal.className = "modal";
    modal.id = "previewModal";
    modal.hidden = true;
    modal.innerHTML = `
      <div class="modal-backdrop" data-close></div>
      <div class="modal-card" style="max-width:860px;max-height:88vh;display:flex;flex-direction:column">
        <div class="modal-head" style="margin-bottom:12px">
          <div><h3>Preview</h3><p>This is how your website will look when published.</p></div>
          <button class="icon-btn" data-close><i class="ic" data-i="x"></i></button>
        </div>
        <div class="browser" style="flex:1;min-height:0">
          <div class="browser-bar">
            <div class="browser-dots"><i></i><i></i><i></i></div>
            <div class="browser-url"><i class="ic" data-i="lock"></i><span>kadiastudio.wayhost.app</span></div>
          </div>
          <div class="browser-body" id="previewBody" style="height:66vh;min-height:0"></div>
        </div>
      </div>`;
    document.body.appendChild(modal);
    fillIcons(modal);
    return modal;
  }

  function openPreview() {
    const modal = $("#previewModal") || buildPreviewModal();
    const body = $("#previewBody");
    body.innerHTML = "";
    const clone = editorSite().cloneNode(true);
    $$(".sec", clone).forEach((s) => {
      s.classList.remove("sel");
      s.style.opacity = "1";
      s.style.transform = "none";
    });
    body.appendChild(clone);
    modal.hidden = false;
  }

  /* ---------------- Events ---------------- */

  function startGenerate() {
    const input = $("#promptInput");
    if (!input.value.trim()) {
      input.value = "Create a modern website for a digital agency in Cotonou. Include a hero section, services, portfolio, testimonials and contact form.";
      input.style.height = "auto";
      input.style.height = input.scrollHeight + "px";
    }
    runGeneration();
    showScreen("generate");
  }

  function closePanels() {
    $$(".panel").forEach((p) => p.classList.remove("open"));
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-goto]");
    if (t) {
      showScreen(t.dataset.goto);
      return;
    }
    if (e.target.closest("[data-close]")) {
      const modal = e.target.closest(".modal");
      if (modal) modal.hidden = true;
      return;
    }
    if (e.target.closest("[data-more]")) {
      openMenu(e.target.closest("[data-more]"));
      return;
    }
    if (e.target.closest("[data-open]")) {
      showScreen("editor");
      return;
    }
    if (e.target.closest("[data-togglepanel]")) {
      const which = e.target.closest("[data-togglepanel]").dataset.togglepanel;
      const panel = $(which === "left" ? "#panelLeft" : "#panelRight");
      panel.classList.toggle("open");
      return;
    }
    if (e.target.closest("[data-radio]")) {
      $$("[data-radio]").forEach((r) => r.classList.toggle("active", r === e.target.closest("[data-radio]")));
      $("#domainInput").hidden = e.target.closest("[data-radio]").dataset.radio !== "custom";
      return;
    }
    if (e.target.closest("[data-tab]")) {
      const tab = e.target.closest("[data-tab]");
      $$("[data-tab]").forEach((b) => b.classList.toggle("active", b === tab));
      $$("[data-pane]").forEach((p) => p.classList.toggle("active", p.dataset.pane === tab.dataset.tab));
      return;
    }
    if (e.target.closest("[data-sec]")) {
      selectSection(e.target.closest("[data-sec]").dataset.sec);
      return;
    }
    if (e.target.closest("[data-device]")) {
      const btn = e.target.closest("[data-device]");
      $$("[data-device]").forEach((b) => b.classList.toggle("active", b === btn));
      $("#canvas").dataset.deviceSize = btn.dataset.device;
      return;
    }
    if (e.target.closest(".s-btn")) {
      e.preventDefault();
      return;
    }
  });

  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.id === "headingSize") $("#headingOut").textContent = t.value;
    if (t.id === "spaceRange") $("#spaceOut").textContent = t.value;
    if (t.id === "radiusRange") $("#radiusOut").textContent = t.value;
    if (t.id === "headingSize" || t.id === "spaceRange" || t.id === "radiusRange" || t.id === "siteBg" || t.id === "fontSelect") {
      applyDesignToSite();
      markUnsaved();
    }
    if (t.id === "heroTitle") {
      $('[data-bound="heroTitle"]', editorSite()).textContent = t.value;
      markUnsaved();
    }
    if (t.id === "heroSub") {
      $('[data-bound="heroSub"]', editorSite()).textContent = t.value;
      markUnsaved();
    }
    if (t.id === "btnLabel") {
      $('[data-bound="btnLabel"]', editorSite()).textContent = t.value;
      markUnsaved();
    }
  });

  $("#promptInput").addEventListener("focus", () => $("#promptBox").classList.add("focus"));
  $("#promptInput").addEventListener("blur", () => $("#promptBox").classList.remove("focus"));
  $("#promptInput").addEventListener("input", (e) => {
    e.target.style.height = "auto";
    e.target.style.height = e.target.scrollHeight + "px";
  });

  $("#promptInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      startGenerate();
    }
  });

  $("#examplePrompt").addEventListener("click", () => {
    const input = $("#promptInput");
    input.value = "Create a modern website for a digital agency in Cotonou. Include a hero section, services, portfolio, testimonials and contact form.";
    input.style.height = "auto";
    input.style.height = input.scrollHeight + "px";
    input.focus();
  });

  $("#generateBtn").addEventListener("click", startGenerate);
  $("#publishBtnTop").addEventListener("click", openPublish);
  $("#saveBtn").addEventListener("click", () => {
    const state = $("#saveState");
    state.textContent = "Saving...";
    state.closest(".dot-status").classList.add("saving");
    setTimeout(() => {
      state.textContent = "Saved";
      state.closest(".dot-status").classList.remove("saving");
      toast("All changes saved");
    }, 900);
  });
  $("#previewBtn").addEventListener("click", openPreview);
  $("#aiSend").addEventListener("click", aiSend);
  $("#aiInput").addEventListener("keydown", (e) => e.key === "Enter" && aiSend());
  $$(".ai-chips .chip").forEach((c) =>
    c.addEventListener("click", () => {
      $("#aiInput").value = c.textContent.trim();
      aiSend();
    })
  );

  $("#publishModal").addEventListener("click", (e) => {
    const t = e.target;
    if (t.closest("#publishBtn")) runPublish();
    if (t.closest('[data-radio="custom"]')) $("#domainInput").hidden = false;
    if (t.closest('[data-radio="sub"]')) $("#domainInput").hidden = true;
  });

  $("#deployRefresh").addEventListener("click", () => toast("Deployments are up to date"));

  $("#shadowToggle").addEventListener("click", () => {
    $("#shadowToggle").classList.toggle("on");
    applyDesignToSite();
    markUnsaved();
  });

  $("#canvas").addEventListener("click", (e) => {
    const sec = e.target.closest(".sec");
    if (sec && sec.dataset.sec) selectSection(sec.dataset.sec);
  });

  document.addEventListener("click", (e) => {
    const chipRow = e.target.closest("[data-group]");
    if (chipRow && e.target.closest(".chip")) {
      $$(".chip", chipRow).forEach((c) => c.classList.toggle("active", c === e.target.closest(".chip")));
    }
    if (chipRow && e.target.closest(".swatch")) {
      const sw = e.target.closest(".swatch");
      selectedAccent = sw.dataset.key;
      $$(".swatch", chipRow).forEach((s) => s.classList.toggle("active", s === sw));
      if (sw.dataset.group === "design") {
        applyDesignToSite();
        markUnsaved();
      }
    }
  });

  /* ---------------- Websites search / filter ---------------- */

  $("#screen-websites").addEventListener("input", (e) => {
    if (e.target.type === "text" && e.target.closest(".search-box")) {
      applyFilters();
    }
  });
  $("#screen-websites").addEventListener("change", (e) => {
    if (e.target.classList.contains("select")) applyFilters();
  });

  function applyFilters() {
    const q = ($("#screen-websites .search-box input").value || "").toLowerCase();
    const status = $("#screen-websites .select").value;
    const list = PROJECTS.filter(
      (p) => p.name.toLowerCase().includes(q) && (status === "All statuses" || (status === "Published" ? p.status === "published" : status === "Draft" ? p.status === "draft" : true))
    );
    renderProjectCards($("#allProjects"), list);
  }

  /* ---------------- Init ---------------- */

  function init() {
    fillIcons();
    buildSwatches($("#createSwatches"), "create");
    buildSwatches($("#editorSwatches"), "design");
    $("#editorSwatches").classList.add("compact");
    renderProjectCards($("#dashProjects"), PROJECTS.slice(0, 4));
    renderProjectCards($("#allProjects"), PROJECTS);
    renderDeploys();
  }

  init();
})();
