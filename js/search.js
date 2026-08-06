/* =========================================================
   SEARCH.JS
   Handles the search box in companies.html's toolbar. Depends on
   companies.js having already fetched `allCompanies` and exposed
   the module-level `renderCompanyGrid` / `attachApplyHandlers`
   functions (all three files are loaded on the same page).

   Known bugs (see README > Known Bugs):
     - Wrong Query Selector: watchSearchInput() below uses
       `document.querySelector("#searchInput")` — that part is fine —
       but filterCompaniesBySearch() uses
       `document.querySelector(".company-card")` (singular) when it
       means to look at every card, so it only ever considers the
       first card in the grid.
     - Search UI Exists But Logic Missing: matchesSearchTerm() is a
       stub that always returns true, so typing in the search box
       currently never actually narrows the results — the input
       re-renders the same full list every time.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  watchSearchInput();
});

function watchSearchInput() {
  const input = document.getElementById("searchInput");
  if (!input) return;

  let debounceTimer;
  input.addEventListener("input", () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      runSearch(input.value);
    }, 200);
  });
}

function runSearch(term) {
  if (typeof allCompanies === "undefined") return;

  const results = allCompanies.filter((company) => matchesSearchTerm(company, term));

  if (typeof renderCompanyGrid === "function") {
    renderCompanyGrid(results);
  }
  if (typeof attachApplyHandlers === "function") {
    attachApplyHandlers();
  }

  highlightMatchingCards(term);
}

/**
 * Sprint task (see README > Sprint Tasks > Search): should return
 * true when `term` (case-insensitively) appears in the company's
 * name, role, or location, and true for every company when `term`
 * is empty. Right now it always returns true, so the search box has
 * no effect on the grid.
 */
function matchesSearchTerm(company, term) {
  if (!term) return true;
  const q = String(term).trim().toLowerCase();
  if (!q) return true;
  const name = (company.name || "").toLowerCase();
  const role = (company.role || "").toLowerCase();
  const location = (company.location || "").toLowerCase();
  return name.includes(q) || role.includes(q) || location.includes(q);
}

/**
 * Purely cosmetic: nudges the first matching card so the search
 * feels responsive even before matchesSearchTerm() is fixed.
 *
 * Bug: `.company-card` (singular selector) only ever returns the
 * first card in the grid, so this never reaches any other results.
 * Should be `document.querySelectorAll(".company-card")`.
 */
function highlightMatchingCards(term) {
  if (!term) return;
  const q = String(term).trim().toLowerCase();
  if (!q) return;
  const cards = document.querySelectorAll(".company-card");
  cards.forEach((card) => {
    const text = card.textContent.toLowerCase();
    if (text.includes(q)) {
      card.style.borderColor = "var(--color-gold)";
      card.classList.add("search-match");
    } else {
      card.style.borderColor = "";
      card.classList.remove("search-match");
    }
  });
}
