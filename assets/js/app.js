/**
 * RIKXEL — Interactive Frontend Engine
 */

document.addEventListener("DOMContentLoaded", () => {
  initHeroOrb();
  initScrollEngine();
  initIntersectionObservers();
  initFaqAccordion();
  initSmoothScrollBindings();
  initContactFormEngine();
  initDynamicYear();
});

/**
 * Keep the footer copyright year current automatically.
 */
function initDynamicYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/**
 * 1. Hero Orb Animation Engine
 * Dynamically tracks coordinates during viewport progression
 */
function initHeroOrb() {
  const orb = document.getElementById("hero-orb");
  const hero = orb?.closest("section");
  if (!orb || !hero) return;

  function update() {
    const r = hero.getBoundingClientRect();
    const p = Math.min(Math.max(-r.top / r.height, 0), 1);
    orb.style.right = 5 - p * 20 + "%";
  }

  requestAnimationFrame(function tick() {
    update();
    requestAnimationFrame(tick);
  });
}

/**
 * 2. Adaptive Page Theme Transition Layout Engine
 * Transitions navigation interfaces and global accent states across dark sections
 */
function initScrollEngine() {
  const orb = document.getElementById("orb");
  const sentinel = document.getElementById("dark-sentinel");
  const nav = document.getElementById("site-nav");
  if (!orb || !sentinel || !nav) return;

  let cur = 50,
    tgt = 50,
    raf;
  const LERP = 0.07; // Smooth tracking configuration rate

  function tick() {
    const sPast =
      sentinel.getBoundingClientRect().top < window.innerHeight * 0.6;
    document.body.classList.toggle("past-dark", sPast);
    nav.classList.toggle("dark-nav", sPast);

    if (sPast) {
      const sentinelY = sentinel.getBoundingClientRect().top + window.scrollY;
      const darkHeight = document.documentElement.scrollHeight - sentinelY;
      const darkScrolled = Math.max(0, window.scrollY - sentinelY);
      const p = Math.min(darkScrolled / darkHeight, 1);
      tgt = 15 + p * 67;
    } else {
      tgt = 50;
      cur = 50; // Reset metrics when returning inside normal bounds
    }

    cur += (tgt - cur) * LERP;
    orb.style.left = cur.toFixed(2) + "%";
    raf = requestAnimationFrame(tick);
  }

  raf = requestAnimationFrame(tick);

  // Clean execution pipeline loop if page loses focus
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else raf = requestAnimationFrame(tick);
  });
}

/**
 * 3. Scroll Reveal Engine
 */
function initIntersectionObservers() {
  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          revealObs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.08 },
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));
}

/**
 * 4. Micro-Component UI Event Listeners (FAQ Accordion)
 */
function initFaqAccordion() {
  const faqList = document.getElementById("faq-list");
  if (!faqList) return;

  faqList.addEventListener("click", (e) => {
    const trigger = e.target.closest(".faq-trigger");
    if (!trigger) return;

    const currentItem = trigger.closest(".faq-item");
    const isOpen = currentItem.classList.contains("open");

    // Close open context models
    document
      .querySelectorAll(".faq-item.open")
      .forEach((i) => i.classList.remove("open"));

    // Toggle structural instance status
    if (!isOpen) {
      currentItem.classList.add("open");
    }
  });
}

/**
 * 5. Production Native Momentum Scroll System & Call Triggers
 */
function initSmoothScrollBindings() {
  const targetContact = document.getElementById("contact");
  if (!targetContact) return;

  const triggerElements = [
    document.getElementById("nav-cta-btn"),
    document.getElementById("hero-cta-btn"),
    ...document.querySelectorAll(".tier-cta-action-btn"),
  ];

  triggerElements.forEach((el) => {
    if (!el) return;
    el.addEventListener("click", () => {
      targetContact.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Inertial momentum wheel wrapper logic (Desktop instances only)
  if ("ontouchstart" in window) return;
  let vel = 0,
    pos = window.scrollY;

  window.addEventListener("scroll", () => {
    if (Math.abs(vel) < 1) pos = window.scrollY;
  });

  window.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      vel += e.deltaY * 0.6;
    },
    { passive: false },
  );

  (function wheelTick() {
    vel *= 0.88;
    if (Math.abs(vel) < 0.1) vel = 0;
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    pos = Math.max(0, Math.min(pos + vel, maxScroll));
    window.scrollTo(0, pos);
    requestAnimationFrame(wheelTick);
  })();
}

/**
 * 7. Contact Form Processing Hooks
 * Setup ready for future pipeline hooks (API submissions, database connections, etc.)
 */
function initContactFormEngine() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const btn = document.getElementById("submit-btn");
    const successBlock = document.getElementById("form-success");

    btn.textContent = "SENDING...";
    btn.disabled = true;

    // Placeholder timeout simulation framework context. Hook processing pipelines here.
    setTimeout(() => {
      btn.style.display = "none";
      if (successBlock) successBlock.style.display = "block";
    }, 800);
  });
}
