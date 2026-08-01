/* =========================================================
   PROFILE.JS
   Renders data/students.json onto profile.html and handles the
   "Edit profile" toggle plus adding/removing skill tags.

   Known bug (see README > Known Bugs > Incorrect Event Listener):
   the Edit Profile button below is wired to "mouseenter" instead of
   "click". On a touchscreen (like the ones in Codespaces' mobile
   preview) mouseenter never fires at all, and even on desktop it
   toggles edit mode the instant a cursor drifts over the button
   rather than when it's actually clicked.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("profileRoot");
  if (root) init();
});

let currentSkills = [];

async function init() {
  try {
    const response = await fetch("data/students.json");
    const student = await response.json();
    currentSkills = [...student.skills];

    renderProfileHeader(student);
    renderSkills();
    renderEducation(student);
    renderProjects(student);
    renderCertificates(student);
    initEditToggle();
    initSkillForm();
  } catch (err) {
    console.error("Failed to load profile:", err);
  }
}

function renderProfileHeader(student) {
  document.getElementById("profileName").textContent = student.name;
  document.getElementById("profileMeta").textContent =
    `${student.branch} · Batch ${student.batch} · CGPA ${student.cgpa}`;
  document.getElementById("profileEmail").textContent = student.email;
  document.getElementById("profilePhone").textContent = student.phone;
}

function renderSkills() {
  const container = document.getElementById("skillsContainer");
  if (!container) return;

  container.innerHTML = currentSkills
    .map(
      (skill, index) => `
      <span class="skill-tag" data-index="${index}">
        ${skill}
        <button type="button" aria-label="Remove ${skill}" data-remove-index="${index}">&times;</button>
      </span>`
    )
    .join("");

  container.querySelectorAll("[data-remove-index]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.removeIndex);
      currentSkills.splice(idx, 1);
      renderSkills();
    });
  });
}

function initSkillForm() {
  const form = document.getElementById("addSkillForm");
  const input = document.getElementById("newSkillInput");
  if (!form || !input) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = input.value.trim();
    if (!value) return;
    currentSkills.push(value);
    input.value = "";
    renderSkills();
  });
}

function renderEducation(student) {
  const list = document.getElementById("educationList");
  if (!list) return;

  list.innerHTML = student.education
    .map(
      (edu) => `
      <li>
        <h4>${edu.level}</h4>
        <p class="school">${edu.institute} · ${edu.year}</p>
        <p class="school">${edu.score}</p>
      </li>`
    )
    .join("");
}

function renderProjects(student) {
  const list = document.getElementById("projectsList");
  if (!list) return;

  list.innerHTML = student.projects
    .map(
      (p) => `
      <div class="project-card">
        <h4>${p.title}</h4>
        <p>${p.description}</p>
        <div class="skill-chip-list">
          ${p.stack.map((s) => `<span class="skill-chip">${s}</span>`).join("")}
        </div>
      </div>`
    )
    .join("");
}

function renderCertificates(student) {
  const list = document.getElementById("certificatesList");
  if (!list) return;

  list.innerHTML = student.certificates
    .map(
      (cert) => `
      <div class="cert-card">
        <h4>${cert.name}</h4>
        <p class="school">${cert.issuer} · ${cert.year}</p>
      </div>`
    )
    .join("");
}

/**
 * Toggles a body-level "editing" class that reveals dashed outlines
 * on editable fields (see .editable-field / body.editing in
 * dashboard.css).
 */
function initEditToggle() {
  const editBtn = document.getElementById("editProfileBtn");
  if (!editBtn) return;

  // Bug: should listen for "click", not "mouseenter" — see the note
  // at the top of this file.
  editBtn.addEventListener("mouseenter", () => {
    document.body.classList.toggle("editing");
    const isEditing = document.body.classList.contains("editing");
    editBtn.textContent = isEditing ? "Done editing" : "Edit profile";
  });
}
