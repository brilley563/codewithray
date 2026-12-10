/* Renders the page from window.CONTENT. You normally don't need to edit this file. */
(function () {
  const C = window.CONTENT || {};
  const main = document.getElementById("main");
  if (!main) return;

  const esc = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[ch]));

  const list = (items, className) =>
    (items || [])
      .map((i) => `<li${className ? ` class="${className}"` : ""}>${esc(i)}</li>`)
      .join("");

  /* ---------- page chrome ---------- */
  if (C.meta) {
    if (C.meta.siteTitle) document.title = C.meta.siteTitle;
    const desc = document.querySelector('meta[name="description"]');
    if (desc && C.meta.description) desc.setAttribute("content", C.meta.description);
  }

  const profile = C.profile || {};
  const contact = C.contact || {};

  const brand = document.getElementById("brand");
  if (brand) brand.textContent = profile.name || "";

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const footerName = document.getElementById("footer-name");
  if (footerName) footerName.textContent = profile.name || "";

  /* ---------- hero ---------- */
  const initials = (profile.name || "")
    .split(/\s+/).filter(Boolean)
    .map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  const avatar = profile.photo
    ? `<img class="avatar" src="${esc(profile.photo)}" alt="Portrait of ${esc(profile.name)}" width="220" height="220" loading="lazy" />`
    : `<div class="avatar avatar--initials" aria-hidden="true">${esc(initials)}</div>`;

  const metaChips = [profile.location, profile.institution]
    .filter(Boolean)
    .map((t) => `<li class="chip">${esc(t)}</li>`)
    .join("");

  const hero = `
    <section class="hero" id="top">
      <div class="hero__text">
        <p class="eyebrow">Hello, I'm</p>
        <h1>${esc(profile.name)}</h1>
        <p class="hero__title">${esc(profile.title)}</p>
        <p class="hero__tagline">${esc(profile.tagline)}</p>
        <ul class="chips">${metaChips}</ul>
        <div class="hero__actions">
          <a class="btn btn--primary" href="#contact">Get in touch</a>
          ${contact.github ? `<a class="btn" href="https://github.com/${esc(contact.github)}" target="_blank" rel="noopener">GitHub</a>` : ""}
          ${profile.resume ? `<a class="btn" href="${esc(profile.resume)}" target="_blank" rel="noopener">Résumé</a>` : ""}
        </div>
      </div>
      <div class="hero__media">${avatar}</div>
    </section>`;

  /* ---------- about ---------- */
  const about = C.about ? `
    <section class="section" id="about">
      <h2 class="section__title"><span>01</span> About</h2>
      ${(C.about.paragraphs || []).map((p) => `<p class="lede">${esc(p)}</p>`).join("")}
      ${C.about.interests?.length ? `
        <h3 class="subhead">Currently exploring</h3>
        <ul class="chips">${list(C.about.interests, "chip")}</ul>` : ""}
    </section>` : "";

  /* ---------- experience ---------- */
  const experience = C.experience?.length ? `
    <section class="section" id="experience">
      <h2 class="section__title"><span>02</span> Experience</h2>
      <ol class="timeline">
        ${C.experience.map((item) => `
          <li class="timeline__item">
            <div class="timeline__body">
              <div class="timeline__head">
                <h3>${esc(item.role)}</h3>
                ${item.period ? `<span class="timeline__period">${esc(item.period)}</span>` : ""}
              </div>
              ${item.org ? `<p class="timeline__org">${esc(item.org)}</p>` : ""}
              ${item.bullets?.length ? `<ul class="bullets">${list(item.bullets)}</ul>` : ""}
            </div>
          </li>`).join("")}
      </ol>
    </section>` : "";

  /* ---------- projects ---------- */
  const projects = C.projects?.length ? `
    <section class="section" id="projects">
      <h2 class="section__title"><span>03</span> Projects</h2>
      <div class="grid">
        ${C.projects.map((p) => `
          <article class="card">
            <h3>${esc(p.name)}</h3>
            ${p.status ? `<p class="card__status">${esc(p.status)}</p>` : ""}
            <p>${esc(p.summary)}</p>
            ${p.highlights?.length ? `<ul class="bullets">${list(p.highlights)}</ul>` : ""}
            ${p.tech?.length ? `<ul class="tags">${list(p.tech)}</ul>` : ""}
            ${p.link ? `<a class="card__link" href="${esc(p.link)}" target="_blank" rel="noopener">View project →</a>` : ""}
          </article>`).join("")}
      </div>
    </section>` : "";

  /* ---------- skills ---------- */
  const skills = C.skills ? `
    <section class="section" id="skills">
      <h2 class="section__title"><span>04</span> Skills</h2>
      <div class="grid grid--skills">
        ${[
          ["Languages", C.skills.languages],
          ["Frameworks & Libraries", C.skills.frameworks],
          ["Tools & IDEs", C.skills.tools],
          ["Focus Areas", C.skills.focus],
        ]
          .filter(([, items]) => items?.length)
          .map(([label, items]) => `
            <div class="skills__group">
              <h3>${esc(label)}</h3>
              <ul class="tags">${list(items)}</ul>
            </div>`).join("")}
      </div>
    </section>` : "";

  /* ---------- contact ---------- */
  const contactItems = [
    contact.email && { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    contact.github && { label: "GitHub", value: `@${contact.github}`, href: `https://github.com/${contact.github}` },
    contact.linkedin && { label: "LinkedIn", value: "Meshack Migiro", href: contact.linkedin },
    contact.phone && { label: "Phone", value: contact.phone, href: `tel:${String(contact.phone).replace(/[^\d+]/g, "")}` },
  ].filter(Boolean);

  const contactSection = `
    <section class="section section--contact" id="contact">
      <h2 class="section__title"><span>05</span> Contact</h2>
      <p class="lede">Open to collaboration, internships and interesting problems. Email is the fastest way to reach me.</p>
      <ul class="contact">
        ${contactItems.map((c) => `
          <li>
            <a class="contact__item" href="${esc(c.href)}" ${c.href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>
              <span class="contact__label">${esc(c.label)}</span>
              <span class="contact__value">${esc(c.value)}</span>
            </a>
          </li>`).join("")}
      </ul>
    </section>`;

  main.innerHTML = hero + about + experience + projects + skills + contactSection;
})();