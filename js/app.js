/* =========================================================
   APP.JS
   Loaded on every page. Handles the navbar (incl. mobile menu),
   the footer year, the animated stat counters on index.html, and
   the FAQ accordion used on both index.html and faq.html.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  setFooterYear();
  initStatCounters();
  initFaqAccordion();
  // initScrollReveal(); // sprint task: Animations — see README
});

/**
 * Wires the hamburger button to open/close the mobile nav panel.
 *
 * Known bug (see README > Known Bugs > Broken Mobile Navbar):
 * the selector below (".nav-toggle") does not match any element —
 * the button in every page's navbar actually has the class
 * "navbar-toggle". Because querySelector() returns null and this
 * function returns early, the hamburger button is currently inert
 * on small screens. Fix the selector so it matches the real button.
 */
function initMobileNav() {
  // The markup uses `.navbar-toggle` for the button and `#navLinks` or
  // `.nav-links` for the nav; be permissive in selecting them.
  const toggleBtn = document.querySelector(".navbar-toggle") || document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links") || document.getElementById("navLinks");

  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("nav-open");
    toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  // Close the mobile menu whenever a nav link is tapped.
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("nav-open");
      toggleBtn.setAttribute("aria-expanded", "false");
    });
  });
}

function setFooterYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/**
 * Animates the numbers in the landing page's stats band from 0 up
 * to their target value once the section scrolls into view.
 */
function initStatCounters() {
  const counters = document.querySelectorAll("[data-count-to]");
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = Number(el.dataset.countTo);
    const suffix = el.dataset.suffix || "";
    const duration = 1200;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      el.textContent = value.toLocaleString("en-IN") + suffix;
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = target.toLocaleString("en-IN") + suffix;
      }
    }
    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

/**
 * FAQ accordion used on index.html (#faq) and faq.html.
 *
 * Sprint task (see README > Sprint Tasks > FAQ): only the markup and
 * CSS for the accordion exist right now (see .faq-item / .faq-question
 * / .faq-answer in style.css). Clicking a question currently does
 * nothing. Implement the toggle logic below: clicking a
 * `.faq-question` should flip its parent `.faq-item`'s
 * `data-open` attribute between "true" and "false", and — for a
 * nicer experience — close any other open item at the same time.
 */
function initFaqAccordion() {
  const items = document.querySelectorAll(".faq-item");
  if (!items.length) return;
  items.forEach((item) => {
    const btn = item.querySelector(".faq-question");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const isOpen = item.getAttribute("data-open") === "true";
      // Close others
      items.forEach((it) => it.setAttribute("data-open", "false"));
      // Toggle this one
      item.setAttribute("data-open", String(!isOpen));
    });
  });
}

/**
 * Sprint task (see README > Sprint Tasks > Animations): reveal
 * `.reveal` sections as they scroll into the viewport by adding the
 * `.reveal-visible` class (see animations.css for the transition).
 * An IntersectionObserver similar to initStatCounters() above is a
 * good starting point — ask Copilot to adapt it.
 */
function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");
  if (!reveals.length) return;
  const obs = new IntersectionObserver((entries, o) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-visible");
        o.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach((r) => obs.observe(r));
}
