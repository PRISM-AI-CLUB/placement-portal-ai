/* =========================================================
   DASHBOARD.JS
   Populates dashboard.html by combining data/students.json with
   data/companies.json (to resolve company names/logos/roles for
   each application, interview and bookmark).
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("dashboardRoot");
  if (root) init();
});

async function init() {
  try {
    const [studentRes, companiesRes] = await Promise.all([
      fetch("data/students.json"),
      fetch("data/companies.json"),
    ]);
    const student = await studentRes.json();
    const companies = await companiesRes.json();

    renderSidebar(student);
    renderStats(student);
    renderAppliedCompanies(student, companies);
    renderInterviews(student, companies);
    renderBookmarks(student, companies);
    renderRecentActivity(student);
  } catch (err) {
    console.error("Failed to load dashboard data:", err);
  }
}

function findCompany(companies, id) {
  return companies.find((c) => c.id === id);
}

function renderSidebar(student) {
  const nameEl = document.getElementById("sidebarName");
  const smallNameEl = document.getElementById("sidebarNameSmall");
  const branchEl = document.getElementById("sidebarBranch");
  if (nameEl) nameEl.textContent = `Welcome back, ${student.name.split(" ")[0]}`;
  if (smallNameEl) smallNameEl.textContent = student.name;
  if (branchEl) branchEl.textContent = `${student.branch} · Batch ${student.batch}`;
}

/**
 * Renders the four stat tiles at the top of the dashboard.
 *
 * NOTE: the markup for these tiles in dashboard.html uses
 * class="stat-card" (singular "stat"), while dashboard.css defines
 * the styled class as ".stats-card" (with an s). Because the two
 * names don't match, the tiles currently render as plain unstyled
 * boxes instead of picking up the card/shadow/icon styling — see
 * README > Known Bugs > Incorrect CSS Class.
 */
function renderStats(student) {
  const shortlisted = student.applications.filter((a) => a.status === "Shortlisted").length;
  const stats = [
    { label: "Applications sent", value: student.applications.length },
    { label: "Shortlisted", value: shortlisted },
    { label: "Upcoming interviews", value: student.interviews.length },
    { label: "Bookmarked drives", value: student.bookmarks.length },
  ];

  const row = document.getElementById("statsRow");
  if (!row) return;

  row.innerHTML = stats
    .map(
      (s) => `
      <div class="stats-card">
        <div class="value">${s.value}</div>
        <div class="label">${s.label}</div>
      </div>`
    )
    .join("");
}

function statusToClass(status) {
  if (status === "Shortlisted") return "status-shortlisted";
  if (status === "Not Selected") return "status-rejected";
  return "status-review";
}

function renderAppliedCompanies(student, companies) {
  const list = document.getElementById("appliedList");
  if (!list) return;

  list.innerHTML = student.applications
    .map((app) => {
      const company = findCompany(companies, app.companyId);
      if (!company) return "";
      return `
        <div class="applied-row">
          <div class="applied-row-main">
            <div class="applied-logo">
              <img src="${company.logo}" alt="" width="26" height="26" />
            </div>
            <div>
              <h4>${company.name}</h4>
              <p class="role">${company.role} · Applied ${formatDate(app.appliedOn)}</p>
            </div>
          </div>
          <span class="status-pill ${statusToClass(app.status)}">${app.status}</span>
        </div>`;
    })
    .join("");
}

function renderInterviews(student, companies) {
  const list = document.getElementById("interviewList");
  if (!list) return;

  if (!student.interviews.length) {
    list.innerHTML = `<div class="empty-state"><h3>No interviews scheduled</h3><p>Keep applying — your next drive could be the one.</p></div>`;
    return;
  }

  list.innerHTML = student.interviews
    .map((iv) => {
      const company = findCompany(companies, iv.companyId);
      return `
        <div class="timeline-item">
          <span class="timeline-dot"></span>
          <div>
            <h4>${company ? company.name : "Company"} — ${iv.round}</h4>
            <p class="time">${formatDate(iv.date)} · ${iv.time} · ${iv.mode}</p>
          </div>
        </div>`;
    })
    .join("");
}

function renderBookmarks(student, companies) {
  const grid = document.getElementById("bookmarksGrid");
  if (!grid) return;

  if (!student.bookmarks.length) {
    grid.innerHTML = `<div class="empty-state"><h3>No bookmarks yet</h3><p>Save drives from the Companies page to see them here.</p></div>`;
    return;
  }

  grid.innerHTML = student.bookmarks
    .map((id) => {
      const company = findCompany(companies, id);
      if (!company) return "";
      return `
        <div class="company-card">
          <div class="company-card-top">
            <div class="company-logo"><img src="${company.logo}" alt="" width="26" height="26" /></div>
          </div>
          <h3>${company.name}</h3>
          <p class="role">${company.role}</p>
          <p class="package">₹${company.package} LPA</p>
          <div class="company-card-actions">
            <a class="btn btn-secondary btn-block" href="company.html?id=${company.id}">View details</a>
          </div>
        </div>`;
    })
    .join("");
}

function renderRecentActivity(student) {
  const list = document.getElementById("activityList");
  if (!list) return;

  list.innerHTML = student.activity
    .map(
      (item) => `
      <div class="timeline-item">
        <span class="timeline-dot"></span>
        <div>
          <p>${item.text}</p>
          <p class="time">${formatDate(item.time)}</p>
        </div>
      </div>`
    )
    .join("");
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
