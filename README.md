# Placement Portal AI

A campus placement portal for a GitHub Copilot workshop. The previous
developer shipped the shell of the product — navigation, hero, cards, footer
— and then left mid-sprint. Several features are half-built and a handful of
realistic bugs are hiding in the code. Your job: fork this repo, open it in
GitHub Codespaces, and use GitHub Copilot to understand, fix, and finish it.

**Tech stack:** HTML5, CSS3, vanilla JavaScript. No frameworks, no backend,
no database — everything runs as a static site and deploys straight to
GitHub Pages.

---

## Table of contents

- [Project overview](#project-overview)
- [Folder structure](#folder-structure)
- [Running it locally](#running-it-locally)
- [Features already completed](#features-already-completed)
- [Sprint tasks (features to implement)](#sprint-tasks)
- [Known bugs](#known-bugs)
- [Suggested GitHub Copilot prompts](#suggested-github-copilot-prompts)
- [Deployment (GitHub Pages)](#deployment-github-pages)
- [Contributing](#contributing)

---

## Project overview

Placement Portal AI lets students browse company drives, check eligibility,
apply, and track their applications from one dashboard instead of scattered
WhatsApp messages and PDFs. It has eight pages, all wired to two local JSON
files that stand in for a real backend:

| Page | Purpose |
|---|---|
| `index.html` | Landing page — hero, stats, top recruiters, latest drives, success stories, FAQ preview |
| `companies.html` | Full company/drive listing with search, filters and sort |
| `company.html` | Single company's details, rendered from `?id=` in the URL |
| `apply.html` | Application form with client-side validation |
| `profile.html` | Editable-looking student profile (skills, education, projects, certificates) |
| `dashboard.html` | Applied companies, interview schedule, bookmarks, notifications, activity |
| `faq.html` | Full FAQ accordion |
| `contact.html` | Placement cell contact details + a simple message form |

## Folder structure

```
placement-portal-ai/
├── index.html
├── companies.html
├── company.html
├── apply.html
├── profile.html
├── dashboard.html
├── faq.html
├── contact.html
├── README.md
├── LICENSE
├── css/
│   ├── theme.css         # design tokens, incl. dark mode variables
│   ├── style.css         # global layout, navbar, hero, cards, forms
│   ├── dashboard.css     # dashboard, companies grid, detail, profile
│   ├── animations.css    # keyframes + motion utility classes
│   └── responsive.css    # breakpoints
├── js/
│   ├── app.js            # navbar, footer year, stat counters, FAQ accordion
│   ├── companies.js      # fetches + renders companies.json everywhere
│   ├── search.js         # search box logic for companies.html
│   ├── dashboard.js      # renders dashboard.html
│   ├── theme.js          # dark mode persistence
│   ├── validation.js     # apply.html form validation
│   ├── profile.js        # profile.html rendering + editing
│   └── notifications.js  # toast helper + dashboard notifications panel
├── data/
│   ├── companies.json    # 15 sample companies/drives
│   └── students.json     # one sample student profile + applications
├── assets/
│   ├── logos/            # per-company placeholder logos (SVG)
│   ├── images/           # avatar placeholder
│   └── icons/             # favicon
└── .github/
    ├── ISSUE_TEMPLATE/    # bug report + feature request templates
    └── ISSUES.md          # 18 ready-to-paste starter issues
```

## Running it locally

No build step, no `npm install`. Any static file server works, because
`fetch()` needs an actual HTTP origin (not `file://`) to load the JSON data:

```bash
# Python (already available in most Codespaces images)
python3 -m http.server 8080

# or, if you have Node:
npx serve .
```

Then open `http://localhost:8080`.

## Features already completed

- Responsive navbar markup + sticky glass styling
- Hero section with animated stat counters
- Company, drive, recruiter, and success-story cards
- Footer, page headers, breadcrumbs
- Base design system (`theme.css`): colours, type scale, spacing, glass
  surfaces, both light and dark palettes
- Application form and profile page markup with full data rendering
- Dashboard widgets rendering from `data/students.json` + `data/companies.json`

## Sprint tasks

These are the features the previous developer never got to. Each links to
the file(s) you'll need and a matching entry in `.github/ISSUES.md`.

1. **Search** — `js/search.js` — see Known Bugs below, same root cause.
2. **Filters** — `js/companies.js` (`applyFilters()`)
3. **Dark mode** — `js/theme.js` (`toggleTheme()` is missing)
4. **Bookmarks** — `js/companies.js` (`attachBookmarkHandlers()` exists but is unused)
5. **Loading spinner** — `companies.html` + `js/companies.js`
6. **Toast notifications** — `js/notifications.js`
7. **FAQ accordion** — `js/app.js` (`initFaqAccordion()`)
8. **Responsive navbar** — `js/app.js` (`initMobileNav()`)
9. **Scroll animations** — `js/app.js` (`initScrollReveal()`), `css/animations.css`
10. **Form validation** — `js/validation.js` (email regex)
11. **Accessibility improvements** — icon-only buttons, focus states, aria-labels across all pages
12. **README improvements** — finish the [Contributing](#contributing) section below

## Known bugs

| # | Bug | Where |
|---|---|---|
| 1 | Apply button does nothing | `js/companies.js` — `attachApplyHandlers()` selector mismatch |
| 2 | Wrong query selector limits search to one card | `js/search.js` — `highlightMatchingCards()` |
| 3 | Company logos are broken on GitHub Pages | `js/companies.js` — `getLogoPath()` wrong folder casing |
| 4 | Duplicate `id="primaryCta"` | `index.html` (hero CTA + footer link) |
| 5 | Dashboard stat cards render unstyled | `dashboard.html` class doesn't match `dashboard.css` |
| 6 | Dark mode button throws a console error | `js/theme.js` — `toggleTheme()` not defined |
| 7 | Search box has no effect on results | `js/search.js` — `matchesSearchTerm()` stub |
| 8 | Filter dropdowns have no effect | `js/companies.js` — `applyFilters()` predicate |
| 9 | Bookmark button does nothing | `js/companies.js` — handler never attached |
| 10 | Invalid email addresses are accepted | `js/validation.js` — `EMAIL_PATTERN` |
| 11 | Mobile hamburger menu never opens | `js/app.js` — `initMobileNav()` selector mismatch |
| 12 | Edit profile button fires on hover, not click | `js/profile.js` — `initEditToggle()` |
| 13 | Toast notifications throw instead of appearing | `js/notifications.js` — `showToast()` wrong container id |
| 14 | Missing README sections | This file — see the Contributing section |

Every bug above has a code comment right next to it explaining what's wrong
— that's intentional. Ask Copilot to explain the surrounding function before
you fix it.

## Suggested GitHub Copilot prompts

Try these in Copilot Chat as you work through the sprint tasks and bugs
above:

- "Explain this project" (asked with `README.md` open)
- "Which files should I modify to implement company search?"
- "Explain what `applyFilters()` in `companies.js` currently does wrong"
- "Fix the bug described in the comment above `initMobileNav()`"
- "Implement the FAQ accordion toggle described in the TODO comment"
- "Review my changes to `validation.js` for edge cases I might have missed"
- "Improve the accessibility of the navbar in `index.html`"
- "Generate a commit message for these changes"
- "Suggest a way to optimize how `companies.js` re-renders the grid on every filter change"
- "Write JSDoc comments for the functions in `dashboard.js`"

## Deployment (GitHub Pages)

1. Push your fork to GitHub (or use this repo directly if you have push
   access).
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to `Deploy from a branch`.
4. Choose the `main` branch and the `/ (root)` folder, then **Save**.
5. Wait a minute for the first deployment, then open the URL GitHub shows
   you under **Settings → Pages**.
6. Because GitHub Pages is case-sensitive, re-check bug #3 above once your
   site is live — broken logos are a good sign that fix wasn't applied yet.

## Contributing
We welcome contributions from workshop participants. Follow this lightweight
workflow so everyone's changes are easy to review and land cleanly.

- Branches: create feature branches from `main` named `feat/<short-desc>`
   or bugfix branches named `fix/<short-desc>`.
- Commits: write concise imperative messages, e.g. `fix(companies): attach
   bookmark handlers` or `feat(search): implement term matching`.
- Pull requests: open a PR from your branch to `main`; include a short
   description of the change, reference related issue numbers, and add
   screenshots or steps to reproduce when relevant.
- Review checklist (before requesting a review):
   - Runs locally using `python3 -m http.server 8080` and basic flows work.
   - No console errors in the browser.
   - New UI elements have accessible labels (`aria-*`) where appropriate.
   - Tests or manual verification steps added to the PR description.

If you're teaching this as part of the workshop, use the issues in
`.github/ISSUES.md` as starter tasks and assign them to students. Thank you
for contributing!
