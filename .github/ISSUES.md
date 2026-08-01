# Starter issues for this workshop

This repository is meant to be used with real GitHub Issues, but a freshly
generated repo can't create issues on itself before it exists on GitHub.
After you push this repo, copy each block below into
**Issues → New issue** (use the plain "Blank issue" template, or the
`feature_request` / `bug_report` templates for the ones marked accordingly)
so students have a real issue tracker to work from, exactly as described in
README.md.

Suggested labels are shown in `()`.

---

### 1. Implement company search (`enhancement`, `good first issue`)
`js/search.js` has the search box wired up but `matchesSearchTerm()` always
returns `true`. Make it match on company name, role, and location.

### 2. Implement branch / location / mode filters (`enhancement`)
`companies.js`'s `applyFilters()` reads the three dropdown values but its
`.filter()` predicate ignores them. Wire the real comparisons.

### 3. Implement dark mode toggle (`enhancement`, `good first issue`)
`js/theme.js` defines `applyTheme()` and `getPreferredTheme()` but the
`toggleTheme()` function called from every navbar button doesn't exist yet.

### 4. Wire up bookmarks (`enhancement`)
`attachBookmarkHandlers()` in `companies.js` is fully written but never
called from `init()`. Call it, and confirm bookmarks show up on the
dashboard.

### 5. Add a loading spinner while companies load (`enhancement`)
`companies.html` already has a `#loadingSpinner` element and `.spinner` CSS.
Show it while `fetch()` is in flight on the companies page and hide it once
the grid renders.

### 6. Fix the toast notification system (`bug`)
`showToast()` in `notifications.js` looks up `#toast-container`, but the
element in every page's markup is `#toastContainer`. Toasts currently throw
instead of appearing.

### 7. Implement the FAQ accordion (`enhancement`, `good first issue`)
`initFaqAccordion()` in `app.js` is a stub. Clicking a `.faq-question` should
toggle its parent `.faq-item[data-open]` attribute (see `index.html` and
`faq.html`).

### 8. Fix the mobile navbar (`bug`)
`initMobileNav()` in `app.js` queries `.nav-toggle`, but the hamburger button
in every page's navbar uses the class `.navbar-toggle`. The mobile menu never
opens.

### 9. Fix the Apply button (`bug`)
`attachApplyHandlers()` in `companies.js` looks for `.apply-btn`, but the
real buttons use `.btn-apply-card` (grid) and `[data-field='applyBtn']`
(company detail page). Apply currently does nothing anywhere.

### 10. Fix broken company logos (`bug`)
`getLogoPath()` in `companies.js` builds paths under `assets/Logo/`
(capital L) while the actual folder is `assets/logos/`. Works by accident on
case-insensitive filesystems, breaks on GitHub Pages.

### 11. Fix email validation (`bug`)
`EMAIL_PATTERN` in `validation.js` accepts addresses with no dot in the
domain (e.g. `student@college`). Tighten the regex and trim whitespace.

### 12. Fix the duplicate `id="primaryCta"` (`bug`)
`index.html` has two different elements sharing `id="primaryCta"` (hero CTA
and footer "Register now" link). IDs must be unique — rename one.

### 13. Fix the dashboard stat card styling (`bug`)
`dashboard.html` renders tiles with `class="stat-card"`, but
`dashboard.css` styles `.stats-card`. Align the class names so the tiles
pick up their intended card styling.

### 14. Fix the profile edit button (`bug`)
`initEditToggle()` in `profile.js` listens for `mouseenter` instead of
`click` on `#editProfileBtn`.

### 15. Add scroll-triggered section animations (`enhancement`)
Sections on `index.html` carry a `.reveal` class and `animations.css` has a
matching `.reveal-visible` transition, but nothing currently observes scroll
position. Implement `initScrollReveal()` in `app.js` using
`IntersectionObserver` (see `initStatCounters()` in the same file for a
working example to adapt).

### 16. Accessibility pass (`enhancement`)
Several icon-only buttons (e.g. the 🔔 notification button in the navbar)
are missing `aria-label`s, and the mobile nav toggle doesn't announce its
open/closed state consistently. Do a pass across all eight pages.

### 17. Finish the README (`documentation`, `good first issue`)
`README.md`'s **Contributing** section is a placeholder. Fill it in with the
branch/PR workflow you'd like students to follow.

### 18. Deploy to GitHub Pages (`documentation`)
Once the bugs above are fixed, enable GitHub Pages (Settings → Pages →
Deploy from branch → `main` → `/root`) and confirm the deployed site works
end to end, not just locally.
