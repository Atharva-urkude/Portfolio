(() => {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  /* ========================================================================
     1. HYDRATE BRAND, HERO, ABOUT, WORKS, SERVICES, SKILLS, EXP, EDU, POEM
  ======================================================================== */
  function hydrateBrandAndMeta() {
    document.getElementById("brandMonogram").textContent = DATA.brand.monogram;
    document.getElementById("heroName").textContent = DATA.brand.name;
    document.getElementById("heroRole").textContent = DATA.brand.role;

    document.getElementById("contactPhoneLabel").textContent = DATA.brand.phoneLabel;
    document.getElementById("contactPhoneValue").textContent = DATA.brand.phoneValue;

    const emailLink = document.getElementById("contactEmailLink");
    emailLink.href = `mailto:${DATA.brand.email}`;
    emailLink.textContent = DATA.brand.email.toUpperCase();

    document.getElementById("footerCopy").textContent = `${DATA.brand.name.toUpperCase()} © ${DATA.brand.year}`;
    document.getElementById("footerAuthor").textContent = DATA.brand.name.toUpperCase();

    const socialsWrap = document.getElementById("footerSocials");
    const icons = {
      dribbble: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"/></svg>`,
      behance: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.8 11.4c1-.5 1.5-1.3 1.5-2.3 0-2-1.5-3.1-4.1-3.1H1v12h5.4c2.8 0 4.5-1.3 4.5-3.6 0-1.5-.8-2.6-2.1-3zM3.6 8.2h2.3c1.1 0 1.8.4 1.8 1.3s-.7 1.3-1.8 1.3H3.6V8.2zm2.5 7.6H3.6v-3h2.6c1.3 0 2 .5 2 1.5s-.7 1.5-2.1 1.5zM19.8 7.5h-4.7V6h4.7v1.5zm-2.3 1.7c-2.8 0-4.7 1.9-4.7 4.7 0 2.9 1.9 4.6 4.7 4.6 2.1 0 3.7-1 4.3-2.7h-2.3c-.4.6-1.1 1-2 1-1.3 0-2.1-.8-2.2-2.1h6.8c.1-3.5-1.7-5.5-4.6-5.5zm-2.1 3.7c.2-1.1 1-1.9 2.1-1.9 1.2 0 1.9.7 2 1.9h-4.1z"/></svg>`,
      linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z"/></svg>`,
      instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`
    };

    socialsWrap.innerHTML = DATA.brand.socials
      .map(
        (item) => `
          <a href="${item.href}" target="_blank" rel="noopener noreferrer" class="social-icon-link" aria-label="${item.label}">
            ${icons[item.icon] || ""}
          </a>
        `
      )
      .join("");
  }

  function hydrateHeroFrames() {
    const stack = document.getElementById("heroMediaStack");
    stack.innerHTML = DATA.hero.frames
      .map(
        (frame, index) => `
          <div class="hero-media-frame ${frame.className}" data-hero-frame="${index}">
            <img src="${frame.src}" alt="${frame.alt}" />
          </div>
        `
      )
      .join("");
  }

  function hydrateAbout() {
    document.getElementById("aboutStatement").textContent = DATA.about.statement;
    const noteEl = document.getElementById("aboutFreelanceNote");
    if (noteEl && DATA.about.freelanceNote) {
      noteEl.textContent = DATA.about.freelanceNote;
    }

    const statsEl = document.getElementById("aboutStats");
    statsEl.innerHTML = DATA.about.stats
      .map(
        (stat) => `
          <div class="stat-item">
            <div class="stat-number" data-count-target="${stat.target}" data-count-suffix="${stat.suffix}">0${stat.suffix}</div>
            <div class="stat-label">${stat.label}</div>
          </div>
        `
      )
      .join("");
  }

  function hydrateWorks() {
    const featuredList = document.getElementById("worksFeaturedList");
    const singleList = document.getElementById("worksSingleList");

    const buildMedia = (work) => {
      if (work.interactivePrototype) {
        return `
          <div class="work-card-media">
            <div class="work-card-iframe-stage" data-proto-stage>
              <iframe
                src="${work.interactivePrototype}"
                title="${work.title} interactive preview"
                class="work-card-iframe"
                tabindex="-1"
              ></iframe>
            </div>
          </div>
        `;
      }
      return `
        <div class="work-card-media">
          <img src="${work.coverImage}" alt="${work.title} — ${work.category}" />
        </div>
      `;
    };

    const buildSpecs = (work) => {
      const dots = (work.palette || [])
        .map((c) => `<span class="work-swatch-dot" style="background:${c.hex}" title="${c.role}: ${c.hex}"></span>`)
        .join("");
      const pills = (work.uiElements || [])
        .slice(0, 3)
        .map((u) => `<span class="work-ui-pill">${u}</span>`)
        .join("");
      return `
        <div class="work-card-spec-strip">
          <div class="work-card-palette-dots" aria-label="Color palette">${dots}</div>
          <div class="work-card-ui-pills">${pills}</div>
        </div>
      `;
    };

    const featured = [];
    const more = [];
    DATA.works.forEach((work, index) => {
      if (work.featured) featured.push({ work, index });
      else more.push({ work, index });
    });

    if (featuredList) {
      featuredList.innerHTML = featured
        .map(({ work, index }, fIdx) => {
          const flippedClass = fIdx % 2 === 1 ? "work-row--flipped" : "";
          const statusHtml =
            work.status && work.status !== "COMPLETED"
              ? `<span class="work-status-badge">● ${work.status}</span>`
              : "";
          return `
            <article class="two-parallel-grid work-row ${flippedClass}" tabindex="0" role="button" aria-label="Open ${work.title}" data-work-index="${index}">
              <div class="parallel-col-left work-row-media-col">
                ${buildMedia(work)}
              </div>
              <div class="parallel-col-right work-row-info-col">
                <div class="work-info-panel">
                  <div class="work-meta-top">
                    <span class="work-index-tag">${work.indexLabel} · ${work.category}</span>
                    ${statusHtml}
                  </div>
                  <h3 class="work-card-title">${work.displayTitle}</h3>
                  <p class="work-card-simple-desc">${work.summary}</p>
                  <div class="work-card-actions">
                    <span class="work-card-pill">${work.interactivePrototype ? "TRY WORKING PROTOTYPE ↗" : "OPEN CASE STUDY ↗"}</span>
                    <button type="button" class="work-details-toggle" data-toggle-details aria-expanded="false">DETAILS +</button>
                  </div>
                  <div class="work-expand-wrap">
                    <div class="work-expand-inner">
                      <span class="work-card-role">${work.role} · ${work.year}</span>
                      ${work.caseStudy?.problem ? `<p class="work-card-problem">${work.caseStudy.problem}</p>` : ""}
                      ${buildSpecs(work)}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    }

    if (singleList) {
      singleList.innerHTML = more
        .map(({ work, index }) => {
          return `
            <article class="two-parallel-grid work-single-row" tabindex="0" role="button" aria-label="Open ${work.title}" data-work-index="${index}">
              <div class="parallel-col-left work-single-left">
                <div class="work-card-media work-single-thumb">
                  <img src="${work.coverImage}" alt="${work.title}" />
                </div>
                <div>
                  <span class="work-index-tag">${work.indexLabel} · ${work.year}</span>
                  <h4 class="work-card-title" style="font-size:20px;margin-top:6px;">${work.displayTitle}</h4>
                  <span class="work-card-role" style="display:block;margin-top:4px;">${work.category}</span>
                </div>
              </div>
              <div class="parallel-col-right work-single-right">
                <div class="work-single-head">
                  <p class="work-card-simple-desc">${work.summary}</p>
                  <div class="work-card-actions">
                    <span class="work-card-pill">OPEN ↗</span>
                    <button type="button" class="work-details-toggle" data-toggle-details aria-expanded="false">DETAILS +</button>
                  </div>
                </div>
                <div class="work-expand-wrap">
                  <div class="work-expand-inner">
                    <span class="work-card-role">${work.role}</span>
                    ${buildSpecs(work)}
                  </div>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    }
  }

  function hydrateServicesAndSkills() {
    const stack = document.getElementById("servicesStack");
    if (stack) {
      stack.innerHTML = DATA.services
        .map(
          (service) => `
            <div class="two-parallel-grid service-row">
              <div class="parallel-col-left">
                <span class="service-title">${service.title}</span>
                <h2 class="service-number">${service.number}</h2>
              </div>
              <div class="parallel-col-right">
                <p class="service-desc">${service.description}</p>
              </div>
            </div>
          `
        )
        .join("");
    }

    const designList = document.getElementById("skillsDesignList");
    const codeList = document.getElementById("skillsCodeList");
    if (designList && DATA.skills?.design) {
      designList.innerHTML = DATA.skills.design
        .map(
          (s) => `
            <li class="skill-item">
              <span class="skill-name">${s.name}</span>
              <span class="skill-level">${s.level}</span>
            </li>
          `
        )
        .join("");
    }
    if (codeList && DATA.skills?.code) {
      codeList.innerHTML = DATA.skills.code
        .map(
          (s) => `
            <li class="skill-item">
              <span class="skill-name">${s.name}</span>
              <span class="skill-level">${s.level}</span>
            </li>
          `
        )
        .join("");
    }
  }

  function hydrateExperience() {
    const list = document.getElementById("experienceList");
    if (!list) return;
    list.innerHTML = (DATA.experience || [])
      .map((item) => {
        const linksHtml = item.links
          ? `<div class="exp-client-links">${item.links
              .map(
                (lnk) =>
                  `<button type="button" class="exp-client-btn" data-open-work-id="${lnk.workId}">${lnk.label}</button>`
              )
              .join("")}</div>`
          : "";
        return `
          <article class="two-parallel-grid exp-row-block">
            <div class="parallel-col-left exp-left-col">
              <span class="exp-row-meta">${item.meta}</span>
              <h2 class="exp-row-num">${item.num}</h2>
            </div>
            <div class="parallel-col-right exp-row-body">
              <h5 class="exp-row-title">${item.title}</h5>
              <h3 class="exp-row-summary scroll-fill-text scroll-fill-text--light" data-scroll-fill>${item.summary}</h3>
              ${linksHtml}
            </div>
          </article>
        `;
      })
      .join("");
  }

  function hydrateEducation() {
    const list = document.getElementById("educationList");
    if (!list) return;
    list.innerHTML = (DATA.education || [])
      .map((item, idx) => {
        const isLeft = idx % 2 === 0;
        const cardMarkup = `
          <article class="edu-card">
            <div class="edu-card-header">
              <span class="edu-card-num">${item.num}</span>
              <span class="edu-card-meta">${item.meta}</span>
            </div>
            <h3 class="edu-card-summary scroll-fill-text" data-scroll-fill>${item.summary}</h3>
            <div>
              <h5 class="edu-card-title">${item.title}</h5>
              <p class="edu-card-inst">${item.institution}</p>
            </div>
          </article>
        `;
        return `
          <div class="two-parallel-grid edu-row">
            <div class="parallel-col-left">${isLeft ? cardMarkup : ""}</div>
            <div class="parallel-col-right">${!isLeft ? cardMarkup : ""}</div>
          </div>
        `;
      })
      .join("");
  }

  /* ========================================================================
     2. ALDENA PER-CHARACTER NAV ROLL & HERO PARTICLE-DISSOLVE CANVAS
  ======================================================================== */
  function initNavCharacterRoll() {
    document.querySelectorAll(".desktop-nav .nav-link").forEach((link) => {
      const firstSpan = link.querySelector(".roll-box > span");
      const label = (firstSpan ? firstSpan.textContent : link.textContent).trim();
      const wrap = document.createElement("span");
      wrap.className = "char-roll-wrap";
      wrap.setAttribute("aria-label", label);

      Array.from(label).forEach((ch, idx) => {
        const slot = document.createElement("span");
        slot.className = "char-slot";
        slot.setAttribute("aria-hidden", "true");

        const glyph = document.createElement("span");
        glyph.className = "char-glyph";
        glyph.style.setProperty("--char-idx", String(idx));
        glyph.textContent = ch === " " ? "\u00A0" : ch;

        slot.appendChild(glyph);
        wrap.appendChild(slot);
      });

      link.innerHTML = "";
      link.appendChild(wrap);
    });
  }

  function initHeroParticleText() {
    const stage = document.getElementById("heroNameStage");
    const heading = document.getElementById("heroName");
    const canvas = document.getElementById("heroTextCanvas");
    if (!stage || !heading || !canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const PAD_X = 110;
    const PAD_Y = 90;
    let particles = [];
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let canvasW = 0;
    let canvasH = 0;
    let mouse = { x: -9999, y: -9999, active: false, vx: 0, vy: 0 };
    let holeR = 0;
    let holeX = -999;
    let holeY = -999;
    let rafHandle = null;

    function buildParticles() {
      const rect = heading.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasW = rect.width + PAD_X * 2;
      canvasH = rect.height + PAD_Y * 2;
      canvas.width = Math.round(canvasW * dpr);
      canvas.height = Math.round(canvasH * dpr);

      const off = document.createElement("canvas");
      off.width = Math.round(canvasW);
      off.height = Math.round(canvasH);
      const offCtx = off.getContext("2d");

      const cs = getComputedStyle(heading);
      const fontSize = parseFloat(cs.fontSize) || 96;
      const fontWeight = cs.fontWeight || "900";
      const fontFamily = cs.fontFamily || "Unbounded, Inter, sans-serif";
      const displayLabel =
        cs.textTransform === "uppercase"
          ? heading.textContent.trim().toUpperCase()
          : heading.textContent.trim();

      offCtx.clearRect(0, 0, off.width, off.height);
      offCtx.fillStyle = "#ffffff";
      offCtx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
      offCtx.textAlign = "center";
      offCtx.textBaseline = "middle";
      if ("letterSpacing" in offCtx) {
        offCtx.letterSpacing = cs.letterSpacing || "-0.025em";
      }
      offCtx.fillText(displayLabel, off.width / 2, off.height / 2 + fontSize * 0.02);

      const imgData = offCtx.getImageData(0, 0, off.width, off.height).data;
      const step = fontSize > 90 ? 3 : 2;
      const nextParticles = [];

      for (let y = 0; y < off.height; y += step) {
        for (let x = 0; x < off.width; x += step) {
          const alpha = imgData[(y * off.width + x) * 4 + 3];
          if (alpha > 110) {
            nextParticles.push({
              hx: x,
              hy: y,
              x,
              y,
              vx: 0,
              vy: 0,
              size: step * 0.92,
              alpha: alpha / 255
            });
          }
        }
      }

      if (nextParticles.length > 0) {
        particles = nextParticles;
      }
    }

    function renderLoop() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, canvasW, canvasH);

      const radius = 84;
      const radiusSq = radius * radius;
      const stiffness = 0.085;
      const damping = 0.79;
      let anyDisplaced = false;

      if (mouse.active) {
        holeX = mouse.x - PAD_X;
        holeY = mouse.y - PAD_Y;
        holeR = lerp(holeR, 76, 0.25);
      } else {
        holeR = lerp(holeR, 0, 0.14);
      }

      if (holeR > 1) {
        const maskValue = `radial-gradient(circle ${holeR.toFixed(1)}px at ${holeX.toFixed(1)}px ${holeY.toFixed(1)}px, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 62%, #000000 100%)`;
        heading.style.webkitMaskImage = maskValue;
        heading.style.maskImage = maskValue;
      } else {
        heading.style.webkitMaskImage = "";
        heading.style.maskImage = "";
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < radiusSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / radius) * 9.5;
            const angle = Math.atan2(dy, dx);
            const jitter = (Math.random() - 0.5) * 1.4;
            p.vx += Math.cos(angle) * force + mouse.vx * 0.14 + jitter;
            p.vy += Math.sin(angle) * force + mouse.vy * 0.14 + jitter;
          }
        }

        p.vx += (p.hx - p.x) * stiffness;
        p.vy += (p.hy - p.y) * stiffness;
        p.vx *= damping;
        p.vy *= damping;
        p.x += p.vx;
        p.y += p.vy;

        const dispSq = (p.x - p.hx) * (p.x - p.hx) + (p.y - p.hy) * (p.y - p.hy);
        const insideHole =
          holeR > 2 &&
          (p.hx - mouse.x) * (p.hx - mouse.x) + (p.hy - mouse.y) * (p.hy - mouse.y) < holeR * holeR;

        if (dispSq > 0.45 || insideHole) {
          anyDisplaced = true;
          ctx.fillStyle = `rgba(255,255,255,${p.alpha.toFixed(2)})`;
          ctx.fillRect(p.x, p.y, p.size, p.size);
        }
      }

      mouse.vx *= 0.8;
      mouse.vy *= 0.8;
      if (mouse.active || anyDisplaced || holeR > 1) {
        rafHandle = requestAnimationFrame(renderLoop);
      } else {
        rafHandle = null;
      }
    }

    let lastClientX = 0;
    let lastClientY = 0;

    window.addEventListener(
      "mousemove",
      (e) => {
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const inside =
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom;

        if (inside) {
          mouse.vx = clamp(e.clientX - lastClientX, -24, 24);
          mouse.vy = clamp(e.clientY - lastClientY, -24, 24);
          mouse.x = e.clientX - rect.left;
          mouse.y = e.clientY - rect.top;
          mouse.active = true;
          if (!rafHandle) rafHandle = requestAnimationFrame(renderLoop);
        } else {
          mouse.active = false;
        }
        lastClientX = e.clientX;
        lastClientY = e.clientY;
      },
      { passive: true }
    );

    const ready = document.fonts ? document.fonts.ready : Promise.resolve();
    ready.then(() => {
      buildParticles();
      renderLoop();
    });

    window.addEventListener("resize", () => {
      clearTimeout(initHeroParticleText._t);
      initHeroParticleText._t = setTimeout(() => {
        buildParticles();
        if (!rafHandle) renderLoop();
      }, 150);
    });
  }

  /* ========================================================================
     3. SCROLL-FILL TYPOGRAPHY + UNIFIED SCROLL CHOREOGRAPHY
  ======================================================================== */
  const scrollFillBlocks = [];

  function initScrollFillText() {
    document.querySelectorAll("[data-scroll-fill]").forEach((el) => {
      const text = el.textContent.trim();
      const words = text.split(/\s+/);
      el.innerHTML = "";
      const chars = [];

      words.forEach((word, wIdx) => {
        const wordSpan = document.createElement("span");
        wordSpan.className = "sf-word";

        for (const ch of word) {
          const chSpan = document.createElement("span");
          chSpan.className = "sf-char";
          chSpan.textContent = ch;
          wordSpan.appendChild(chSpan);
          chars.push(chSpan);
        }

        el.appendChild(wordSpan);
        if (wIdx < words.length - 1) {
          el.appendChild(document.createTextNode(" "));
        }
      });

      scrollFillBlocks.push({ el, chars, filledCount: -1 });
    });
  }

  let smoothScrollY = window.scrollY;
  let rafId = null;
  let heroHoverTarget = 0;
  let heroHoverCurrent = 0;

  function setupHeroHoverSequence() {
    const hero = document.getElementById("hero");
    if (!hero || prefersReducedMotion) return;
    hero.addEventListener("mouseenter", () => {
      heroHoverTarget = 1;
      requestScrollFrame();
    });
    hero.addEventListener("mousemove", () => {
      heroHoverTarget = 1;
      requestScrollFrame();
    }, { passive: true });
    hero.addEventListener("mouseleave", () => {
      heroHoverTarget = 0;
      requestScrollFrame();
    });
  }

  function updateHeroAnimations(scrollY) {
    const hero = document.getElementById("hero");
    const frames = document.querySelectorAll("[data-hero-frame]");
    const scrollHint = document.getElementById("heroScrollHint");
    const heroLockup = document.getElementById("heroLockup");
    const vh = window.innerHeight || 1;
    const maxScroll = Math.max(1, hero.offsetHeight - vh);
    const p = clamp(scrollY / maxScroll, 0, 1);

    heroHoverCurrent = lerp(heroHoverCurrent, p < 0.25 ? heroHoverTarget : 0, 0.08);

    if (scrollHint) {
      scrollHint.style.opacity = p > 0.04 ? "0" : "1";
      scrollHint.style.pointerEvents = p > 0.04 ? "none" : "auto";
    }

    if (heroLockup && !prefersReducedMotion) {
      const subtleShift = lerp(0, -14, p);
      heroLockup.style.transform = `translate3d(0, ${subtleShift.toFixed(1)}px, 0)`;
    }

    frames.forEach((frame, idx) => {
      if (prefersReducedMotion) {
        frame.style.opacity = idx === 0 ? "1" : "0";
        frame.style.transform = "scale(1)";
        return;
      }

      let opacity = 0;
      let scale = 1;

      if (idx === 0) {
        const scrollOp = p < 0.34 ? 1 : clamp(1 - (p - 0.34) / 0.18, 0, 1);
        opacity = clamp(scrollOp * (1 - heroHoverCurrent * 0.85), 0, 1);
        scale = lerp(1, 1.24, clamp(p / 0.52, 0, 1));
      } else if (idx === 1) {
        let scrollOp = 0;
        if (p >= 0.24 && p <= 0.84) {
          const fadeIn = clamp((p - 0.24) / 0.16, 0, 1);
          const fadeOut = p > 0.68 ? clamp(1 - (p - 0.68) / 0.16, 0, 1) : 1;
          scrollOp = Math.min(fadeIn, fadeOut);
        }
        opacity = Math.max(scrollOp, heroHoverCurrent * 0.96);
        scale = lerp(1.03, 1.22, clamp((p - 0.24) / 0.6, 0, 1));
      } else if (idx === 2) {
        if (p >= 0.6) opacity = clamp((p - 0.6) / 0.18, 0, 1);
        scale = lerp(1.04, 1.2, clamp((p - 0.6) / 0.4, 0, 1));
      }

      frame.style.opacity = opacity.toFixed(3);
      frame.style.transform = `scale(${scale.toFixed(4)})`;
    });
  }

  function updateScrollFillBlocks() {
    if (prefersReducedMotion) return;
    const vh = window.innerHeight || 1;
    const startY = vh * 0.9;
    const endY = vh * 0.3;

    scrollFillBlocks.forEach((block) => {
      const rect = block.el.getBoundingClientRect();
      const progress = clamp((startY - rect.top) / (startY - endY + rect.height * 0.3), 0, 1);
      const count = Math.round(progress * block.chars.length);

      if (count !== block.filledCount) {
        for (let i = 0; i < block.chars.length; i++) {
          block.chars[i].classList.toggle("is-filled", i < count);
        }
        block.filledCount = count;
      }
    });
  }

  function updateWorksRowMediaTilt() {
    if (prefersReducedMotion) return;
    const vh = window.innerHeight || 1;
    document.querySelectorAll(".work-row .work-card-media").forEach((media, idx) => {
      const rect = media.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const dist = clamp((center - vh * 0.5) / (vh * 0.72), -1, 1);
      const rx = dist * -6.5;
      const ry = dist * (idx % 2 === 0 ? 3.5 : -3.5);
      const sc = 1 - Math.abs(dist) * 0.03;
      media.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
    });
  }

  function updateSplitTitleReveal(containerId) {
    if (prefersReducedMotion) return;
    const container = document.getElementById(containerId);
    if (!container) return;

    const spans = container.querySelectorAll("span");
    const vh = window.innerHeight || 1;
    const rect = container.getBoundingClientRect();
    const progress = clamp((vh * 0.96 - rect.top) / (vh * 0.56), 0, 1);
    const inv = 1 - progress;
    const mid = (spans.length - 1) / 2;

    spans.forEach((span, idx) => {
      const dir = idx - mid;
      const tx = dir * 18 * inv;
      const ty = Math.abs(dir) * 5 * inv;
      const ry = clamp(dir * 14 * inv, -70, 70);
      span.style.transform = `perspective(1200px) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotateY(${ry.toFixed(1)}deg)`;
      span.style.opacity = lerp(0.2, 1, progress).toFixed(3);
    });
  }

  let poemWordSpans = [];
  let poemForceLit = false;

  function updatePoemScrollReveal() {
    if (!poemWordSpans.length) return;
    if (prefersReducedMotion || poemForceLit) {
      poemWordSpans.forEach((w) => w.classList.add("is-lit"));
      return;
    }

    const container = document.getElementById("poemStanzas");
    if (!container) return;
    const vh = window.innerHeight || 1;
    const rect = container.getBoundingClientRect();
    const progress = clamp((vh * 0.88 - rect.top) / (vh * 0.54 + rect.height * 0.3), 0, 1);
    const litCount = Math.round(progress * poemWordSpans.length);

    for (let i = 0; i < poemWordSpans.length; i++) {
      poemWordSpans[i].classList.toggle("is-lit", i < litCount);
    }
  }

  function animationTick() {
    smoothScrollY = lerp(smoothScrollY, window.scrollY, 0.18);
    if (Math.abs(window.scrollY - smoothScrollY) < 0.25) smoothScrollY = window.scrollY;

    updateHeroAnimations(smoothScrollY);
    updateScrollFillBlocks();
    updatePoemScrollReveal();
    updateWorksRowMediaTilt();
    updateSplitTitleReveal("worksLetters");
    updateSplitTitleReveal("servicesLetters");
    updateSplitTitleReveal("experienceLetters");
    updateSplitTitleReveal("educationLetters");
    updateSplitTitleReveal("poemLetters");
    updateSplitTitleReveal("contactLetters");

    if (Math.abs(window.scrollY - smoothScrollY) >= 0.25 || Math.abs(heroHoverTarget - heroHoverCurrent) >= 0.01) {
      rafId = requestAnimationFrame(animationTick);
    } else {
      rafId = null;
    }
  }

  function requestScrollFrame() {
    if (!rafId) rafId = requestAnimationFrame(animationTick);
  }

  /* ========================================================================
     4. INTERACTIVE CONTROLS: WORKS TOGGLE, DESIGN PROCESS, STATS, POEM
  ======================================================================== */
  function initWorksInteractions() {
    const syncProtoScale = () => {
      document.querySelectorAll("[data-proto-stage]").forEach((stage) => {
        const w = stage.clientWidth;
        if (w > 0) stage.style.setProperty("--proto-scale", (w / 1000).toFixed(4));
      });
    };
    syncProtoScale();
    window.addEventListener("resize", syncProtoScale);

    const toggleBtn = document.getElementById("toggleMoreWorksBtn");
    const collapseBtn = document.getElementById("collapseMoreWorksBtn");
    const morePanel = document.getElementById("worksMorePanel");
    const toggleRoll = document.getElementById("toggleMoreRoll");

    const setMoreOpen = (open) => {
      if (!morePanel || !toggleBtn) return;
      morePanel.hidden = !open;
      toggleBtn.setAttribute("aria-expanded", String(open));
      if (toggleRoll) {
        const txt = open ? "HIDE EXTRA PROJECTS" : "SEE MORE PROJECTS (06 MORE)";
        toggleRoll.innerHTML = `<span>${txt}</span><span>${txt}</span>`;
      }
      if (!open) {
        document.getElementById("worksMoreBar")?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    };

    toggleBtn?.addEventListener("click", () => setMoreOpen(morePanel.hidden));
    collapseBtn?.addEventListener("click", () => setMoreOpen(false));

    if (!prefersReducedMotion) {
      const worksSec = document.getElementById("works");
      worksSec?.addEventListener("mousemove", (e) => {
        const row = e.target.closest(".work-row, .work-single-row");
        if (!row) return;
        const media = row.querySelector(".work-card-media");
        if (!media) return;
        const rect = media.getBoundingClientRect();
        row.style.setProperty("--mx", `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
        row.style.setProperty("--my", `${(((e.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);
      });
    }
  }

  function initDesignProcess() {
    const steps = DATA.designProcess || [];
    const listEl = document.getElementById("processStepsList");
    const panelEl = document.getElementById("processStagePanel");
    const progressFill = document.getElementById("processProgressFill");
    const nextBtn = document.getElementById("processNextBtn");
    if (!steps.length || !listEl || !panelEl) return;

    let activeIdx = 0;

    listEl.innerHTML = steps
      .map(
        (s, i) => `
          <button type="button" class="process-step-btn ${i === 0 ? "is-active" : ""}" data-process-idx="${i}" role="tab" aria-selected="${i === 0 ? "true" : "false"}">
            <span class="process-step-num">${s.step}.</span>
            <span class="process-step-title">${s.title}</span>
            <span class="process-step-dur">${s.duration}</span>
          </button>
        `
      )
      .join("");

    function renderStage(idx) {
      activeIdx = idx;
      const s = steps[idx];
      if (!s) return;

      listEl.querySelectorAll(".process-step-btn").forEach((b, i) => {
        const active = i === idx;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      if (progressFill) progressFill.style.width = `${((idx + 1) / steps.length) * 100}%`;

      panelEl.innerHTML = `
        <div class="process-stage-anim">
          <div class="process-stage-meta">
            <span>STAGE ${s.step} / 0${steps.length}</span>
            <span>${s.duration}</span>
          </div>
          <h4 class="process-stage-headline">${s.headline}</h4>
          <p class="process-stage-desc">${s.description}</p>
          <div class="process-deliverables">
            ${s.deliverables.map((d) => `<span class="process-deliv-pill">${d}</span>`).join("")}
          </div>
          <div class="process-blueprint-box">
            <span class="modal-artifact-tag">${s.blueprint.tag}</span>
            <div class="process-blueprint-nodes">
              ${s.blueprint.nodes.map((n, ni) => `<div class="process-node">${ni + 1}. ${n}</div>`).join("")}
            </div>
          </div>
        </div>
      `;
    }

    renderStage(0);
    listEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-process-idx]");
      if (btn) renderStage(parseInt(btn.dataset.processIdx, 10));
    });
    nextBtn?.addEventListener("click", () => renderStage((activeIdx + 1) % steps.length));
  }

  function initStatsCountUp() {
    const statEls = document.querySelectorAll("[data-count-target]");
    if (!statEls.length) return;

    const animateValue = (el) => {
      const target = parseInt(el.dataset.countTarget, 10) || 0;
      const suffix = el.dataset.countSuffix || "";
      if (prefersReducedMotion) {
        el.textContent = `${target}${suffix}`;
        return;
      }
      const duration = 1200;
      const start = performance.now();
      const step = (now) => {
        const t = clamp((now - start) / duration, 0, 1);
        const val = Math.round(target * (1 - Math.pow(1 - t, 3)));
        el.textContent = `${val}${suffix}`;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateValue(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    statEls.forEach((el) => observer.observe(el));
  }

  function initPoemSection() {
    const poems = DATA.poems || [];
    if (!poems.length) return;

    const card = document.getElementById("poemVisualCard");
    const cardTitle = document.getElementById("poemCardTitle");
    const eyebrow = document.getElementById("poemEyebrow");
    const titleEl = document.getElementById("poemTitle");
    const stanzasEl = document.getElementById("poemStanzas");
    const counterEl = document.getElementById("poemCounter");
    const nextBtn = document.getElementById("nextPoemBtn");
    const authorNameEl = document.getElementById("poemAuthorName");
    if (authorNameEl) authorNameEl.textContent = DATA.brand.name;

    let currentIdx = 0;

    function renderPoem(idx, animateSwitch = false) {
      const poem = poems[idx];
      if (!poem) return;

      cardTitle.textContent = poem.cardLabel;
      eyebrow.textContent = `VERSE · ${poem.num}`;
      titleEl.textContent = poem.title;
      counterEl.textContent = `${poem.num} / ${String(poems.length).padStart(2, "0")}`;

      poemWordSpans = [];
      stanzasEl.innerHTML = "";

      poem.stanzas.forEach((stanzaLines) => {
        const stanzaDiv = document.createElement("div");
        stanzaDiv.className = "poem-stanza";
        stanzaLines.forEach((lineText) => {
          const lineP = document.createElement("p");
          lineP.className = "poem-line";
          const words = lineText.split(/\s+/);
          words.forEach((word, wIdx) => {
            const wSpan = document.createElement("span");
            wSpan.className = "poem-word";
            wSpan.textContent = word;
            lineP.appendChild(wSpan);
            poemWordSpans.push(wSpan);
            if (wIdx < words.length - 1) lineP.appendChild(document.createTextNode(" "));
          });
          stanzaDiv.appendChild(lineP);
        });
        stanzasEl.appendChild(stanzaDiv);
      });

      if (animateSwitch && !prefersReducedMotion) {
        poemForceLit = false;
        const maxDelay = Math.min(poemWordSpans.length * 28, 750);
        poemWordSpans.forEach((w, i) => setTimeout(() => w.classList.add("is-lit"), Math.min(i * 28, 750)));
        setTimeout(() => { poemForceLit = true; }, maxDelay + 50);
      } else {
        poemForceLit = false;
        updatePoemScrollReveal();
      }
    }

    renderPoem(0, false);
    nextBtn?.addEventListener("click", () => {
      currentIdx = (currentIdx + 1) % poems.length;
      renderPoem(currentIdx, true);
    });

    if (card && !prefersReducedMotion) {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(1200px) rotateX(${(-ny * 8).toFixed(2)}deg) rotateY(${(nx * 8).toFixed(2)}deg)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
      });
    }
  }

  /* ========================================================================
     5. PARTICLE STARFIELD SHADER (WORKS, EXPERIENCE, CONTACT)
  ======================================================================== */
  function initParticleField(canvasId, count = 100) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const particles = Array.from({ length: count }, () => ({
      angle: Math.random() * Math.PI * 2,
      radius: Math.random(),
      speed: 0.00045 + Math.random() * 0.0009,
      size: 0.8 + Math.random() * 1.4,
      alpha: 0.16 + Math.random() * 0.4
    }));

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.5;
      const maxDist = Math.hypot(cx, cy);

      particles.forEach((p) => {
        if (!prefersReducedMotion) {
          p.radius += p.speed;
          if (p.radius > 1) {
            p.radius = 0.02;
            p.angle = Math.random() * Math.PI * 2;
          }
        }
        const dist = p.radius * maxDist;
        const x = cx + Math.cos(p.angle) * dist;
        const y = cy + Math.sin(p.angle) * dist;
        const fade = Math.sin(p.radius * Math.PI);

        ctx.strokeStyle = `rgba(255, 255, 255, ${(p.alpha * fade).toFixed(3)})`;
        ctx.lineWidth = p.size;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - Math.cos(p.angle) * (6 + p.radius * 18), y - Math.sin(p.angle) * (6 + p.radius * 18));
        ctx.stroke();
      });

      if (!prefersReducedMotion) requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    draw();
  }

  /* ========================================================================
     6. 50/50 SPLIT-SCREEN PROJECT MODAL (ALL 10 PROJECTS + EXP LINKS)
  ======================================================================== */
  function initProjectModal() {
    const modal = document.getElementById("projectModal");
    const backdrop = document.getElementById("modalBackdrop");
    const closeBtn = document.getElementById("modalClose");
    const contactBtn = document.getElementById("modalContactBtn");
    const figmaBtn = document.getElementById("modalFigmaBtn");
    const rightCol = document.getElementById("modalRight");

    let lastFocused = null;

    function openModal(workIndex) {
      const work = DATA.works[workIndex];
      if (!work) return;

      lastFocused = document.activeElement;
      document.getElementById("modalClient").textContent = work.client;
      document.getElementById("modalTitle").textContent = work.title;
      document.getElementById("modalSummary").textContent = work.summary;
      document.getElementById("modalOverview").textContent = work.caseStudy.overview;
      document.getElementById("modalYear").textContent = work.status && work.status !== "COMPLETED" ? `${work.year} · ${work.status}` : work.year;
      document.getElementById("modalRole").textContent = work.role;

      if (figmaBtn) {
        if (work.figmaUrl) {
          figmaBtn.href = work.figmaUrl;
          figmaBtn.hidden = false;
        } else {
          figmaBtn.hidden = true;
        }
      }

      document.getElementById("modalMetrics").innerHTML = work.caseStudy.metrics
        .map(
          (m) => `
            <div>
              <span class="modal-metric-val">${m.value}</span>
              <span class="modal-metric-lbl">${m.label}</span>
            </div>
          `
        )
        .join("");

      const isLightHex = (hex) => {
        const c = hex.replace("#", "");
        if (c.length !== 6) return false;
        const r = parseInt(c.slice(0, 2), 16);
        const g = parseInt(c.slice(2, 4), 16);
        const b = parseInt(c.slice(4, 6), 16);
        return (r * 299 + g * 587 + b * 114) / 1000 > 155;
      };

      const paletteHtml = (work.palette || [])
        .map(
          (p) => `
            <button type="button" class="modal-swatch-card" style="background:${p.hex};color:${isLightHex(p.hex) ? "#000000" : "#ffffff"}" data-copy-hex="${p.hex}" title="Click to copy ${p.hex}">
              <span class="modal-swatch-role">${p.role}</span>
              <span class="modal-swatch-hex">${p.hex}</span>
            </button>
          `
        )
        .join("");

      const typo = work.typography || {
        display: "Inter Bold (700)",
        body: "Inter Regular (400)",
        sample: work.title,
        fontFamily: "'Inter', sans-serif"
      };

      const designSpecMarkup = `
        <div class="modal-spec-grid">
          ${
            work.caseStudy.problem
              ? `
                <div class="modal-artifact">
                  <span class="modal-artifact-tag">01 / PROBLEM &amp; UX SOLUTION</span>
                  <h3 class="modal-artifact-heading">${work.caseStudy.problem}</h3>
                  <p class="modal-artifact-caption">${work.caseStudy.overview}</p>
                </div>
              `
              : ""
          }
          <div class="modal-artifact">
            <span class="modal-artifact-tag">02 / COLOR PALETTE SYSTEM (CLICK HEX TO COPY)</span>
            <div class="modal-swatch-grid">${paletteHtml}</div>
          </div>
          <div class="modal-artifact">
            <span class="modal-artifact-tag">03 / TYPOGRAPHY &amp; TYPE SCALE</span>
            <div class="modal-type-sample" style="font-family:${typo.fontFamily}">${typo.sample}</div>
            <div class="modal-type-meta">
              <div><span class="meta-label">Display</span><strong>${typo.display}</strong></div>
              <div><span class="meta-label">Body &amp; UI</span><strong>${typo.body}</strong></div>
            </div>
          </div>
          <div class="modal-artifact">
            <span class="modal-artifact-tag">04 / KEY UI/UX ELEMENTS &amp; GRID</span>
            <div class="modal-ui-tags">${(work.uiElements || []).map((el) => `<span class="modal-ui-tag">${el}</span>`).join("")}</div>
            <p class="modal-grid-spec">${work.gridSpec || "8px Spacing Grid · Responsive Breakpoints"}</p>
          </div>
        </div>
      `;

      let heroMediaMarkup = "";
      if (work.interactivePrototype) {
        heroMediaMarkup = `
          <div class="modal-proto-wrap">
            <div class="modal-proto-bar">
              <span class="modal-proto-label">● LIVE WORKING PROTOTYPE — INTERACT BELOW</span>
              <a href="${work.interactivePrototype}" target="_blank" rel="noopener noreferrer" class="modal-proto-open">OPEN FULLSCREEN ↗</a>
            </div>
            <iframe src="${work.interactivePrototype}" title="${work.title} working prototype" class="modal-proto-iframe"></iframe>
          </div>
        `;
      } else if (work.galleryImages && work.galleryImages.length) {
        heroMediaMarkup = work.galleryImages
          .map(
            (img) => `
              <div>
                <img src="${img.src}" alt="${img.caption}" class="modal-hero-img" />
                <p class="modal-gallery-caption">${img.caption}</p>
              </div>
            `
          )
          .join("");
      } else {
        heroMediaMarkup = `<img src="${work.coverImage}" alt="${work.title} showcase artwork" class="modal-hero-img" />`;
      }

      let erpMarkup = "";
      if (work.erpModules && work.erpModules.length) {
        const firstPdf = encodeURI(work.erpModules[0].file);
        erpMarkup = `
          <div class="modal-erp-wrap" id="modalErpExplorer">
            <div class="modal-wireframe-bar" style="padding-bottom:10px;">
              <span>INTERACTIVE 8-MODULE ERP FLOWCHART EXPLORER</span>
              <a href="${firstPdf}" target="_blank" rel="noopener noreferrer" id="erpOpenPdfLink" class="modal-proto-open">OPEN PDF ↗</a>
            </div>
            <div class="modal-erp-tabs" id="erpModuleTabs">
              ${work.erpModules
                .map(
                  (mod, mIdx) => `
                    <button type="button" class="modal-erp-tab ${mIdx === 0 ? "is-active" : ""}" data-erp-pdf="${encodeURI(mod.file)}">${mod.label}</button>
                  `
                )
                .join("")}
            </div>
            <iframe src="${firstPdf}" title="ERP Flowchart Viewer" class="modal-erp-frame" id="erpPdfViewer"></iframe>
          </div>
        `;
      }

      const galleryContainer = document.getElementById("modalGallery");
      galleryContainer.innerHTML = `${heroMediaMarkup}${erpMarkup}${designSpecMarkup}`;

      galleryContainer.querySelectorAll("[data-copy-hex]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const hex = btn.dataset.copyHex;
          if (navigator.clipboard) navigator.clipboard.writeText(hex).catch(() => {});
          const hexSpan = btn.querySelector(".modal-swatch-hex");
          if (hexSpan) {
            hexSpan.textContent = "COPIED ✓";
            setTimeout(() => { hexSpan.textContent = hex; }, 1200);
          }
        });
      });

      const erpTabs = document.getElementById("erpModuleTabs");
      if (erpTabs) {
        erpTabs.addEventListener("click", (e) => {
          const tab = e.target.closest("[data-erp-pdf]");
          if (!tab) return;
          const pdfUrl = tab.dataset.erpPdf;
          erpTabs.querySelectorAll(".modal-erp-tab").forEach((b) => b.classList.toggle("is-active", b === tab));
          document.getElementById("erpPdfViewer").src = pdfUrl;
          document.getElementById("erpOpenPdfLink").href = pdfUrl;
        });
      }

      rightCol.scrollTop = 0;
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      closeBtn.focus();
    }

    function closeModal() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
      if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    }

    const worksSection = document.getElementById("works");
    worksSection.addEventListener("click", (e) => {
      const detailsBtn = e.target.closest("[data-toggle-details]");
      if (detailsBtn) {
        e.stopPropagation();
        const row = detailsBtn.closest(".work-row, .work-single-row");
        if (row) {
          const expanded = row.classList.toggle("is-expanded");
          detailsBtn.textContent = expanded ? "DETAILS −" : "DETAILS +";
          detailsBtn.setAttribute("aria-expanded", String(expanded));
        }
        return;
      }
      const card = e.target.closest("[data-work-index]");
      if (card) openModal(parseInt(card.dataset.workIndex, 10));
    });

    worksSection.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        if (e.target.closest("[data-toggle-details]")) return;
        const card = e.target.closest("[data-work-index]");
        if (card) {
          e.preventDefault();
          openModal(parseInt(card.dataset.workIndex, 10));
        }
      }
    });

    document.getElementById("experience")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-work-id]");
      if (!btn) return;
      const idx = DATA.works.findIndex((w) => w.id === btn.dataset.openWorkId);
      if (idx >= 0) openModal(idx);
    });

    closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", closeModal);
    contactBtn.addEventListener("click", () => {
      closeModal();
      document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
    });
  }

  /* ========================================================================
     7. MOBILE DRAWER & CONTACT FORM
  ======================================================================== */
  function initMobileDrawer() {
    const toggle = document.getElementById("mobileToggle");
    const drawer = document.getElementById("mobileDrawer");

    function setDrawer(open) {
      toggle.classList.toggle("is-active", open);
      toggle.setAttribute("aria-expanded", String(open));
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      document.body.classList.toggle("drawer-open", open);
    }

    toggle.addEventListener("click", () => setDrawer(!drawer.classList.contains("is-open")));
    drawer.querySelectorAll("[data-close-drawer]").forEach((link) => link.addEventListener("click", () => setDrawer(false)));
  }

  function initContactForm() {
    const form = document.getElementById("contactForm");
    const status = document.getElementById("formStatus");
    const rollBox = document.getElementById("submitRollBox");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const name = String(formData.get("name") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const message = String(formData.get("message") || "").trim();

      if (!name || !email || !email.includes("@")) {
        status.textContent = "Please enter your name and a valid email address.";
        return;
      }

      rollBox.innerHTML = "<span>SENT ✓</span><span>SENT ✓</span>";
      status.textContent = `Thanks, ${name}! Your message is ready — opening your mail app or reach me directly at ${DATA.brand.email}.`;

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:${DATA.brand.email}?subject=${subject}&body=${body}`;

      form.reset();
      setTimeout(() => {
        rollBox.innerHTML = "<span>SUBMIT</span><span>SUBMIT</span>";
      }, 3500);
    });
  }

  /* ========================================================================
     8. CUSTOM CURSOR, DARK/LIGHT THEME TOGGLE & 15s LIQUID GLASS BEAT PLAYER
  ======================================================================== */
  function initCustomCursor() {
    const cursorEl = document.getElementById("customCursor");
    const dotEl = document.getElementById("cursorDot");
    const ringEl = document.getElementById("cursorRing");
    const labelEl = document.getElementById("cursorLabel");
    const isFine = window.matchMedia("(pointer: fine)").matches;
    if (!cursorEl || !dotEl || !ringEl || !isFine || prefersReducedMotion) return;

    document.body.classList.add("has-custom-cursor");
    let tx = -100;
    let ty = -100;
    let rx = -100;
    let ry = -100;
    let curRaf = null;

    function tick() {
      rx = lerp(rx, tx, 0.18);
      ry = lerp(ry, ty, 0.18);
      dotEl.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
      ringEl.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
      if (Math.hypot(tx - rx, ty - ry) > 0.35) {
        curRaf = requestAnimationFrame(tick);
      } else {
        curRaf = null;
      }
    }

    window.addEventListener("mousemove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
      cursorEl.classList.add("is-visible");
      if (!curRaf) curRaf = requestAnimationFrame(tick);

      const el = e.target;
      const isCard = el.closest(".work-row, .work-single-row, #poemVisualCard, .about-portrait-card");
      const isInteractive = el.closest("a, button, input, textarea, [role='slider'], .process-step-btn, .modal-swatch-card");

      if (isCard && !el.closest("button, a")) {
        cursorEl.classList.add("is-card");
        cursorEl.classList.remove("is-hover");
        if (labelEl) labelEl.textContent = "VIEW";
      } else if (isInteractive) {
        cursorEl.classList.add("is-hover");
        cursorEl.classList.remove("is-card");
        if (labelEl) labelEl.textContent = "";
      } else {
        cursorEl.classList.remove("is-hover", "is-card");
        if (labelEl) labelEl.textContent = "";
      }
    }, { passive: true });

    document.addEventListener("mouseleave", () => {
      cursorEl.classList.remove("is-visible");
    });
  }

  function initThemeToggle() {
    const htmlEl = document.documentElement;
    const btns = [document.getElementById("themeToggleBtn"), document.getElementById("mobileThemeToggleBtn")].filter(Boolean);
    if (!btns.length) return;

    function applyTheme(theme) {
      const isLight = theme === "light";
      htmlEl.setAttribute("data-theme", isLight ? "light" : "dark");
      try { localStorage.setItem("portfolio-theme", isLight ? "light" : "dark"); } catch {}
      btns.forEach((btn) => {
        btn.setAttribute("aria-pressed", String(isLight));
        const moon = btn.querySelector(".theme-icon-moon");
        const sun = btn.querySelector(".theme-icon-sun");
        const lbl = btn.querySelector("[data-theme-label]");
        if (moon) moon.hidden = isLight;
        if (sun) sun.hidden = !isLight;
        if (lbl) lbl.textContent = isLight ? "Light" : "Dark";
      });
    }

    let saved = "dark";
    try { saved = localStorage.getItem("portfolio-theme") || "dark"; } catch {}
    applyTheme(saved);

    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = htmlEl.getAttribute("data-theme") === "light" ? "dark" : "light";
        applyTheme(next);
      });
    });
  }

  function initAudioBeatManager() {
    const volPill = document.getElementById("audioVolPill");
    const volFill = document.getElementById("audioVolFill");
    const volNum = document.getElementById("audioVolNum");
    const muteBtn = document.getElementById("audioMuteBtn");
    const playBtn = document.getElementById("audioPlayBtn");
    if (!volPill || !volFill || !volNum || !muteBtn || !playBtn) return;

    let volume = 52;
    let isMuted = false;
    let isPlaying = false;
    let audioCtx = null;
    let masterGain = null;
    let schedulerTimer = null;
    let stepIndex = 0;

    // 15.00-second seamless dark synthwave loop (128 BPM -> 64 16th-steps * 0.234375s = 15.000s exact)
    const STEP_SEC = 15.0 / 64.0;
    const BASS_MIDI = [42, 42, 42, 42, 40, 40, 40, 40, 38, 38, 38, 38, 37, 37, 40, 40]; // F#2 -> E2 -> D2 -> C#2/E2
    const ARP_MIDI = [66, 73, 78, 73, 69, 73, 76, 73, 64, 71, 76, 71, 68, 71, 73, 76];
    let nextStepTime = 0;

    const midiToFreq = (m) => 440 * Math.pow(2, (m - 69) / 12);

    function syncVolumeUI() {
      const effective = isMuted ? 0 : volume;
      volFill.style.width = `${effective}%`;
      volPill.setAttribute("aria-valuenow", String(effective));
      volNum.textContent = isMuted ? "MUTE" : String(volume);
      const spkOn = muteBtn.querySelector(".audio-spk-on");
      const spkOff = muteBtn.querySelector(".audio-spk-off");
      if (spkOn) spkOn.hidden = isMuted || volume === 0;
      if (spkOff) spkOff.hidden = !(isMuted || volume === 0);
      if (masterGain && audioCtx) {
        masterGain.gain.setTargetAtTime((effective / 100) * 0.36, audioCtx.currentTime, 0.03);
      }
    }

    function triggerDrumKick(t) {
      if (!audioCtx || !masterGain) return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(128, t);
      osc.frequency.exponentialRampToValueAtTime(42, t + 0.14);
      gain.gain.setValueAtTime(0.82, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(t);
      osc.stop(t + 0.22);
    }

    function triggerSnare(t) {
      if (!audioCtx || !masterGain) return;
      const bufSize = Math.floor(audioCtx.sampleRate * 0.16);
      const buf = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) ch[i] = Math.random() * 2 - 1;
      const src = audioCtx.createBufferSource();
      src.buffer = buf;
      const filter = audioCtx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1850, t);
      filter.Q.value = 0.8;
      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.42, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);
      src.start(t);
    }

    function triggerSynthNote(freq, t, dur, type, cutoff, level) {
      if (!audioCtx || !masterGain) return;
      const osc = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(cutoff, t);
      filter.frequency.exponentialRampToValueAtTime(Math.max(260, cutoff * 0.35), t + dur);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(level, t + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    }

    function scheduleBeatStep(step, t) {
      const barStep = step % 16;
      const phraseIdx = Math.floor((step % 64) / 4);
      // Four-on-the-floor kick & classic 80s gated snare on beats 2 & 4
      if (step % 4 === 0) triggerDrumKick(t);
      if (barStep === 4 || barStep === 12) triggerSnare(t);
      // Driving 8th-note dark synthwave bassline
      if (step % 2 === 0) {
        triggerSynthNote(midiToFreq(BASS_MIDI[phraseIdx % BASS_MIDI.length]), t, STEP_SEC * 1.75, "sawtooth", 560, 0.34);
      }
      // Hypnotic 80s Juno-style lead arpeggio
      const arpNote = ARP_MIDI[step % ARP_MIDI.length];
      triggerSynthNote(midiToFreq(arpNote), t, STEP_SEC * 0.9, "sawtooth", 2100, 0.18);
    }

    function runScheduler() {
      if (!audioCtx || !isPlaying) return;
      while (nextStepTime < audioCtx.currentTime + 0.15) {
        scheduleBeatStep(stepIndex, nextStepTime);
        nextStepTime += STEP_SEC;
        stepIndex = (stepIndex + 1) % 64; // Loops seamlessly every 15.00 seconds
      }
    }

    function startBeat() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtx) {
        audioCtx = new AudioCtx();
        masterGain = audioCtx.createGain();
        masterGain.connect(audioCtx.destination);
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      isPlaying = true;
      stepIndex = 0;
      nextStepTime = audioCtx.currentTime + 0.04;
      playBtn.classList.add("is-playing");
      playBtn.setAttribute("aria-pressed", "true");
      syncVolumeUI();
      clearInterval(schedulerTimer);
      schedulerTimer = setInterval(runScheduler, 40);
      runScheduler();
    }

    function stopBeat() {
      isPlaying = false;
      clearInterval(schedulerTimer);
      schedulerTimer = null;
      playBtn.classList.remove("is-playing");
      playBtn.setAttribute("aria-pressed", "false");
    }

    playBtn.addEventListener("click", () => {
      if (isPlaying) stopBeat();
      else startBeat();
    });

    muteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      isMuted = !isMuted;
      syncVolumeUI();
    });

    const updateFromClientX = (clientX) => {
      const rect = volPill.getBoundingClientRect();
      if (!rect.width) return;
      const pct = Math.round(clamp((clientX - rect.left) / rect.width, 0, 1) * 100);
      volume = pct;
      if (pct > 0 && isMuted) isMuted = false;
      syncVolumeUI();
      if (!isPlaying && pct > 0) startBeat();
    };

    let dragging = false;
    volPill.addEventListener("pointerdown", (e) => {
      if (e.target.closest("#audioMuteBtn")) return;
      dragging = true;
      volPill.setPointerCapture?.(e.pointerId);
      updateFromClientX(e.clientX);
    });
    volPill.addEventListener("pointermove", (e) => {
      if (dragging) updateFromClientX(e.clientX);
    });
    volPill.addEventListener("pointerup", () => { dragging = false; });
    volPill.addEventListener("pointercancel", () => { dragging = false; });
    volPill.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        e.preventDefault();
        volume = clamp(volume + 5, 0, 100);
        isMuted = false;
        syncVolumeUI();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        e.preventDefault();
        volume = clamp(volume - 5, 0, 100);
        syncVolumeUI();
      }
    });

    syncVolumeUI();
  }

  /* ========================================================================
     BOOT
  ======================================================================== */
  hydrateBrandAndMeta();
  hydrateHeroFrames();
  hydrateAbout();
  hydrateWorks();
  hydrateServicesAndSkills();
  hydrateExperience();
  hydrateEducation();

  initThemeToggle();
  initCustomCursor();
  initAudioBeatManager();
  initNavCharacterRoll();
  setupHeroHoverSequence();
  initHeroParticleText();
  initScrollFillText();
  initStatsCountUp();
  initWorksInteractions();
  initDesignProcess();
  initPoemSection();
  initParticleField("worksShaderCanvas", 110);
  initParticleField("experienceShaderCanvas", 90);
  initParticleField("contactShaderCanvas", 90);
  initProjectModal();
  initMobileDrawer();
  initContactForm();

  animationTick();
  window.addEventListener("scroll", requestScrollFrame, { passive: true });
  window.addEventListener("resize", requestScrollFrame, { passive: true });
})();
