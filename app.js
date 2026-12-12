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

  const downloadIcon = `
    <svg class="btn__icon" viewBox="0 0 24 24" width="14" height="14" fill="none"
      stroke="currentColor" stroke-width="2" stroke-linecap="round"
      stroke-linejoin="round" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="7 10 12 15 17 10"/>
      <line x1="12" y1="15" x2="12" y2="3"/>
    </svg>`;

  const heroLinks = [{ label: "Get in touch", href: "#inquiry", primary: true }];
  if (contact.github) heroLinks.push({ label: "GitHub", href: `https://github.com/${contact.github}`, external: true });
  if (profile.resume) heroLinks.push({ label: "Resume", href: profile.resume, external: true, download: true });
  if (profile.cv) heroLinks.push({ label: "CV", href: profile.cv, external: true, download: true });

  const heroActions = heroLinks
    .map((l) => `<a class="btn${l.primary ? " btn--primary" : ""}" href="${esc(l.href)}"${l.external ? ' target="_blank" rel="noopener"' : ""}${l.download ? " download" : ""}>${l.download ? downloadIcon : ""}${esc(l.label)}</a>`)
    .join("");

  const hero = `
    <section class="hero" id="top">
      <div class="hero__text">
        <p class="eyebrow">Hello, I'm</p>
        <h1>${esc(profile.name)}</h1>
        <p class="hero__title">${esc(profile.title)}</p>
        <p class="hero__tagline">${esc(profile.tagline)}</p>
        <div class="hero__actions">${heroActions}</div>
      </div>
      <div class="hero__media">${avatar}</div>
    </section>`;

  /* ---------- about ---------- */
  const about = C.about ? `
    <section class="section" id="about">
      <h2 class="section__title"><span>01</span> About</h2>
      ${(C.about.paragraphs || []).map((p) => `<p class="lede">${esc(p)}</p>`).join("")}
      ${C.about.interests?.length ? `
        <div class="interests">
          <h3 class="subhead">Currently exploring</h3>
          <ul class="chips">${list(C.about.interests, "chip")}</ul>
        </div>` : ""}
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

  /* ---------- tools and technologies ---------- */
  const skills = Array.isArray(C.skills) && C.skills.length ? `
    <section class="section" id="skills">
      <h2 class="section__title"><span>04</span> Tools and Technologies</h2>
      <div class="skills-grid">
        ${C.skills.map((group) => `
          <div class="skills-card">
            <h3 class="skills-card__title">${esc(group.title)}</h3>
            <ul class="skills-list">
              ${(group.items || []).map((item) => `
                <li class="skills-list__item">
                  <span class="skills-list__name">${esc(item.name)}</span>
                  ${item.note ? `<span class="skills-list__note">${esc(item.note)}</span>` : ""}
                </li>`).join("")}
            </ul>
          </div>`).join("")}
      </div>
    </section>` : "";

  /* ---------- contact ---------- */
  const contactItems = [
    contact.email && { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    contact.github && { label: "GitHub", value: `@${contact.github}`, href: `https://github.com/${contact.github}` },
    contact.linkedin && { label: "LinkedIn", value: "Meshack Migiro", href: contact.linkedin },
    contact.phone && { label: "Phone", value: contact.phone, href: `tel:${String(contact.phone).replace(/[^\d+]/g, "")}` },
    contact.whatsapp && { label: "WhatsApp", value: contact.whatsapp, href: `https://wa.me/${String(contact.whatsapp).replace(/[^\d]/g, "")}` },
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

  /* ---------- inquiry ---------- */
  const inquiryCfg = C.inquiry || {};
  const inquiryForm = inquiryCfg.form || {};
  const maxChars = inquiryForm.maxChars || 2000;

  const inquirySection = inquiryCfg.heading ? `
    <section class="section section--inquiry" id="inquiry">
      <h2 class="section__title"><span>06</span> ${esc(inquiryCfg.heading)}</h2>
      <p class="lede">${esc(inquiryCfg.subheading || "")}</p>
      <form id="inquiry-form" class="inquiry-form" novalidate>
        <div class="field-grid">
          <label class="field">
            <span class="field__label">Full Name</span>
            <input class="field__input" name="name" type="text" placeholder="Enter your name" required autocomplete="name" />
          </label>
          <label class="field">
            <span class="field__label">Email Address</span>
            <input class="field__input" name="email" type="email" placeholder="your@email.com" required autocomplete="email" />
          </label>
        </div>
        <label class="field">
          <span class="field__label">Inquiry Details</span>
          <textarea class="field__input field__textarea" id="inquiry-details" name="details"
            rows="6" maxlength="${maxChars}"
            placeholder="Specify target architecture or project requirements..." required></textarea>
          <span class="field__counter" id="inquiry-counter">0/${maxChars}</span>
        </label>
        <div class="inquiry-actions">
          <button class="btn btn--primary" type="submit">Send Inquiry</button>
          <p class="field__status" id="inquiry-status" role="status" aria-live="polite"></p>
        </div>
      </form>
    </section>` : "";

  main.innerHTML = hero + about + experience + projects + skills + contactSection + inquirySection;

  /* ---------- inquiry form behaviour ---------- */
  (function initInquiry() {
    const form = document.getElementById("inquiry-form");
    if (!form) return;

    const details = form.querySelector("#inquiry-details");
    const counter = form.querySelector("#inquiry-counter");
    const status = form.querySelector("#inquiry-status");

    details.addEventListener("input", () => {
      counter.textContent = `${details.value.length}/${maxChars}`;
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const message = details.value.trim();

      if (!name || !email || !message) {
        status.textContent = "Please fill in all fields.";
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.textContent = "Please enter a valid email address.";
        return;
      }

      // Option A: send to a form service (Formspree, etc.)
      if (inquiryForm.endpoint && /^https?:\/\//.test(inquiryForm.endpoint)) {
        try {
          status.textContent = "Sending…";
          const res = await fetch(inquiryForm.endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ name, email, message }),
          });
          if (!res.ok) throw new Error(res.status);
          status.textContent = "Thanks! Your inquiry has been sent.";
          form.reset();
          counter.textContent = `0/${maxChars}`;
        } catch {
          status.textContent = "Something went wrong. Please email me directly.";
        }
        return;
      }

      // Option B (default): open the visitor's email app, pre-filled.
      const subject = encodeURIComponent(`Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:${inquiryForm.toEmail || ""}?subject=${subject}&body=${body}`;
      status.textContent = "Opening your email app…";
    });
  })();

  /* ---------- mobile nav toggle ---------- */
  const navToggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("site-nav");

  if (navToggle && nav) {
    const closeNav = () => {
      nav.classList.remove("is-open");
      navToggle.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      navToggle.classList.toggle("is-open", open);
      navToggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeNav));
  }

  /* ---------- underline the nav link of the section in view ---------- */
  if (nav) {
    const navLinks = [...nav.querySelectorAll('a[href^="#"]')];
    const targets = navLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window && targets.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            navLinks.forEach((link) =>
              link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${entry.target.id}`
              )
            );
          });
        },
        { rootMargin: "-45% 0px -50% 0px" }
      );
      targets.forEach((target) => observer.observe(target));
    }
  }
})();