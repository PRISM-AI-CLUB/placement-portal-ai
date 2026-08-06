/* =========================================================
   COMPANIES.JS
   Loads data/companies.json and renders it across three views:
     - index.html      -> #topRecruiters, #latestDrives
     - companies.html   -> #companyGrid (full listing + filters)
     - company.html      -> #companyDetail (single company)

   Known bugs (see README > Known Bugs for the full list):
     - Broken Apply Button: attachApplyHandlers() below looks for
       ".apply-btn" but the button markup uses ".btn-apply-card".
     - Broken Image Path: getLogoPath() builds a path under
       "assets/Logo/" (capital L) while the real folder on disk is
       "assets/logos/" (lowercase). This works locally on Windows/Mac
       but breaks on GitHub Pages, which is case-sensitive.
     - Bookmark Button Does Nothing: attachBookmarkHandlers() is
       written below but never called from init().
     - Filter Exists But Logic Missing: applyFilters() reads the
       dropdown values but the .filter() predicate always returns
       true, so choosing a branch/location/mode never narrows the
       grid.
     - Loading Spinner: the #companyGrid spinner element exists in
       companies.html but nothing here ever removes its "hidden"
       class before the fetch or re-adds it after.
   ========================================================= */

const COMPANIES_DATA_URL = "data/companies.json";

let allCompanies = [];

document.addEventListener("DOMContentLoaded", () => {
  init();
});

async function init() {
  const isCompaniesPage = Boolean(document.getElementById("companyGrid"));
  const isDetailPage = Boolean(document.getElementById("companyDetail"));
  const isLandingPage = Boolean(document.getElementById("latestDrives"));

  if (!isCompaniesPage && !isDetailPage && !isLandingPage) return;

  const spinner = document.getElementById("loadingSpinner");
  try {
    if (isCompaniesPage && spinner) spinner.hidden = false;
    const response = await fetch(COMPANIES_DATA_URL);
    if (!response.ok) throw new Error(`Failed to load companies: ${response.status}`);
    allCompanies = await response.json();
  } catch (err) {
    console.error(err);
    renderLoadError();
    if (isCompaniesPage && spinner) spinner.hidden = true;
    return;
  }

  if (isLandingPage) {
    renderTopRecruiters(allCompanies);
    renderLatestDrives(allCompanies);
  }

  if (isCompaniesPage) {
    renderCompanyGrid(allCompanies);
    attachApplyHandlers();
    attachToolbarHandlers();
    // NOTE: bookmark handlers exist below but aren't wired up yet —
    // this is the "Bookmark Button Does Nothing" bug. Call
    // attachBookmarkHandlers() once you're ready to fix it.
    attachBookmarkHandlers();
    if (spinner) spinner.hidden = true;
  }

  if (isDetailPage) {
    renderCompanyDetail(allCompanies);
    attachApplyHandlers();
  }
}

/** Builds the (currently broken) path to a company's logo file. */
function getLogoPath(company) {
  // Ensure the logo path uses the lowercase `assets/logos/` folder so
  // it works on case-sensitive hosts like GitHub Pages. Be tolerant
  // of either capitalization in the source data.
  if (!company || !company.logo) return "";
  return company.logo.replace(/assets\/logo\//i, "assets/logos/");
}

function formatPackage(lpa) {
  return `₹${lpa} LPA`;
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
}

/* ---------------------------------------------------------------------
   Landing page sections
   ------------------------------------------------------------------- */

function renderTopRecruiters(companies) {
  const container = document.getElementById("topRecruiters");
  if (!container) return;

  const top = companies.slice(0, 5);
  container.innerHTML = top
    .map(
      (c) => `
      <div class="recruiter-card fade-in-up">
        <img src="${getLogoPath(c)}" alt="${c.name} logo" width="44" height="44" />
        <strong>${c.name}</strong>
        <span class="role">${c.role}</span>
      </div>`
    )
    .join("");
}

function renderLatestDrives(companies) {
  const container = document.getElementById("latestDrives");
  if (!container) return;

  const openDrives = companies.filter((c) => c.status === "open").slice(0, 3);

  container.innerHTML = openDrives
    .map(
      (c) => `
      <div class="drive-card fade-in-up">
        <div class="drive-card-top">
          <div class="drive-card-logo">
            <img src="${getLogoPath(c)}" alt="" width="28" height="28" />
          </div>
          <span class="badge badge-open">Open</span>
        </div>
        <h3>${c.role}</h3>
        <p class="company-name">${c.name} &middot; ${c.location}</p>
        <div class="drive-meta">
          <span>${formatPackage(c.package)}</span>
          <span>Drive ${formatDate(c.driveDate)}</span>
          <span>${c.mode}</span>
        </div>
        <a class="btn btn-secondary btn-block" href="company.html?id=${c.id}">View details</a>
      </div>`
    )
    .join("");
}

/* ---------------------------------------------------------------------
   Companies listing page
   ------------------------------------------------------------------- */

function renderCompanyGrid(companies) {
  const grid = document.getElementById("companyGrid");
  const countEl = document.getElementById("resultCount");
  const emptyState = document.getElementById("emptyState");
  if (!grid) return;

  if (countEl) {
    countEl.textContent = `Showing ${companies.length} of ${allCompanies.length} drives`;
  }

  if (!companies.length) {
    grid.innerHTML = "";
    if (emptyState) emptyState.hidden = false;
    return;
  }

  if (emptyState) emptyState.hidden = true;

  // Read current bookmarks so we can mark active ones in the grid.
  const stored = JSON.parse(localStorage.getItem("ppai-bookmarks") || "[]");

  grid.innerHTML = companies
    .map(
      (c) => `
      <article class="company-card fade-in-up" data-id="${c.id}">
        <div class="company-card-top">
          <div class="company-logo">
            <img src="${getLogoPath(c)}" alt="${c.name} logo" width="30" height="30" />
          </div>
          <button class="bookmark-btn ${stored.includes(String(c.id)) ? 'active' : ''}" data-id="${c.id}" aria-label="Bookmark ${c.name}" aria-pressed="${stored.includes(String(c.id))}">
            &#9733;
          </button>
        </div>
        <h3>${c.name}</h3>
        <p class="role">${c.role}</p>
        <p class="package">${formatPackage(c.package)}</p>
        <div class="drive-meta">
          <span>${c.location}</span>
          <span>${c.mode}</span>
          <span>Min ${c.eligibility.minCgpa} CGPA</span>
        </div>
        <div class="company-card-actions">
          <a class="btn btn-secondary" href="company.html?id=${c.id}">Details</a>
          <button class="btn btn-primary btn-apply-card" data-id="${c.id}">Apply</button>
        </div>
      </article>`
    )
    .join("");

  // Ensure interactive handlers are attached immediately after render.
  attachBookmarkHandlers();
  attachApplyHandlers();
}

/**
 * Reads the toolbar's search box + three filter dropdowns and
 * re-renders the grid. Search itself lives in search.js — this
 * function only handles the branch / location / mode filters.
 */
function applyFilters() {
  const branch = document.getElementById("filterBranch")?.value || "all";
  const location = document.getElementById("filterLocation")?.value || "all";
  const mode = document.getElementById("filterMode")?.value || "all";

  const filtered = allCompanies.filter((c) => {
    const branchOk = branch === "all" || (c.eligibility && Array.isArray(c.eligibility.branches) && c.eligibility.branches.includes(branch));
    const locationOk = location === "all" || (c.location && c.location === location);
    const modeOk = mode === "all" || (c.mode && c.mode === mode);
    return branchOk && locationOk && modeOk;
  });

  renderCompanyGrid(filtered);
  attachApplyHandlers();
}

function attachToolbarHandlers() {
  ["filterBranch", "filterLocation", "filterMode"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("change", applyFilters);
  });

  const sortSelect = document.getElementById("sortBy");
  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      const sorted = [...allCompanies];
      if (sortSelect.value === "package-desc") {
        sorted.sort((a, b) => b.package - a.package);
      } else if (sortSelect.value === "deadline-asc") {
        sorted.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
      }
      renderCompanyGrid(sorted);
      attachApplyHandlers();
    });
  }
}

/* ---------------------------------------------------------------------
   Company detail page
   ------------------------------------------------------------------- */

function getCompanyIdFromUrl() {
  return new URLSearchParams(window.location.search).get("id");
}

function renderCompanyDetail(companies) {
  const wrapper = document.getElementById("companyDetail");
  if (!wrapper) return;

  const id = getCompanyIdFromUrl();
  const company = companies.find((c) => c.id === id) || companies[0];
  if (!company) return;

  document.title = `${company.name} – Placement Portal AI`;

  wrapper.querySelector("[data-field='logo']").src = getLogoPath(company);
  wrapper.querySelector("[data-field='logo']").alt = `${company.name} logo`;
  wrapper.querySelector("[data-field='name']").textContent = company.name;
  wrapper.querySelector("[data-field='role']").textContent = company.role;
  wrapper.querySelector("[data-field='package']").textContent = formatPackage(company.package);
  wrapper.querySelector("[data-field='location']").textContent = company.location;
  wrapper.querySelector("[data-field='mode']").textContent = company.mode;
  wrapper.querySelector("[data-field='description']").textContent = company.description;

  const applyBtn = wrapper.querySelector("[data-field='applyBtn']");
  if (applyBtn) applyBtn.dataset.id = company.id;

  const infoList = wrapper.querySelector("[data-field='infoList']");
  if (infoList) {
    infoList.innerHTML = `
      <li><span>Minimum CGPA</span><span>${company.eligibility.minCgpa}</span></li>
      <li><span>Eligible branches</span><span>${company.eligibility.branches.join(", ")}</span></li>
      <li><span>Backlogs allowed</span><span>${company.eligibility.backlog ? "Yes" : "No"}</span></li>
      <li><span>Openings</span><span>${company.openings}</span></li>
      <li><span>Drive date</span><span>${formatDate(company.driveDate)}</span></li>
      <li><span>Apply by</span><span>${formatDate(company.deadline)}</span></li>
    `;
  }

  const roundsList = wrapper.querySelector("[data-field='rounds']");
  if (roundsList) {
    roundsList.innerHTML = company.rounds
      .map(
        (round, i) => `<li><span class="round-num">${i + 1}</span>${round}</li>`
      )
      .join("");
  }

  const skillsList = wrapper.querySelector("[data-field='skills']");
  if (skillsList) {
    skillsList.innerHTML = company.skills
      .map((skill) => `<span class="skill-chip">${skill}</span>`)
      .join("");
  }
}

/* ---------------------------------------------------------------------
   Shared handlers
   ------------------------------------------------------------------- */

/**
 * Bug: this looks for ".apply-btn" but the real buttons in the grid
 * and on the detail page use the class ".btn-apply-card" and
 * "[data-field='applyBtn']" respectively — so Apply currently does
 * nothing anywhere in the app.
 */
function attachApplyHandlers() {
  document.querySelectorAll(".btn-apply-card, [data-field='applyBtn']").forEach((btn) => {
    btn.addEventListener("click", (ev) => {
      const id = btn.dataset.id;
      if (!id) return;
      window.location.href = `apply.html?company=${id}`;
    });
  });
}

/**
 * Not called from init() yet — see the "Bookmark Button Does
 * Nothing" note above. Once wired up, this toggles the button's
 * active state and persists the bookmark in localStorage under
 * "ppai-bookmarks" so the dashboard's bookmarks panel can read it.
 */
function attachBookmarkHandlers() {
  document.querySelectorAll(".bookmark-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const stored = JSON.parse(localStorage.getItem("ppai-bookmarks") || "[]");
      const isBookmarked = stored.includes(id);
      const updated = isBookmarked
        ? stored.filter((c) => c !== id)
        : [...stored, id];
      localStorage.setItem("ppai-bookmarks", JSON.stringify(updated));
      btn.classList.toggle("active", !isBookmarked);
      btn.setAttribute("aria-pressed", String(!isBookmarked));
      if (typeof showToast === "function") {
        showToast(
          isBookmarked ? "Removed from bookmarks" : "Saved to bookmarks",
          "info"
        );
      }
    });
  });
}

function renderLoadError() {
  const grid = document.getElementById("companyGrid");
  if (grid) {
    grid.innerHTML = `<div class="empty-state"><h3>Couldn't load drives</h3><p>Please refresh the page.</p></div>`;
  }
}
