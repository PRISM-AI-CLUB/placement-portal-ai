/* =========================================================
   NOTIFICATIONS.JS
   Small toast-notification helper used by validation.js and
   companies.js (once bookmarking is wired up). Also renders the
   notifications panel on dashboard.html from data/students.json.

   Known bug (see README > Known Bugs > Broken Toast Notification):
   showToast() below looks up `document.getElementById("toast-container")`,
   but the container that actually exists in every page's markup has
   id="toastContainer" (see index.html/.../footer include). Because
   getElementById returns null for the wrong id, calling showToast()
   currently throws "Cannot read properties of null" in the console
   and no toast ever appears.
   ========================================================= */

/**
 * Shows a small toast in the bottom-right corner of the screen.
 * @param {string} message
 * @param {"success"|"error"|"info"} [type="info"]
 */
function showToast(message, type = "info") {
  const container = document.getElementById("toastContainer") || document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.setAttribute("role", "status");
  toast.textContent = message;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("closing");
    setTimeout(() => toast.remove(), 220);
  }, 3200);
}

/* ---------------------------------------------------------------------
   Dashboard notifications panel
   ------------------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
  const panel = document.getElementById("notificationsPanel");
  if (panel) renderNotifications();
});

async function renderNotifications() {
  const panel = document.getElementById("notificationsPanel");
  if (!panel) return;

  try {
    const response = await fetch("data/students.json");
    const student = await response.json();

    panel.innerHTML = student.notifications
      .map(
        (n) => `
        <div class="notif-item ${n.read ? "" : "unread"}">
          ${n.read ? "" : '<span class="notif-dot"></span>'}
          <div>
            <h5>${n.title}</h5>
            <p>${n.message}</p>
          </div>
        </div>`
      )
      .join("");
  } catch (err) {
    console.error("Could not load notifications:", err);
    panel.innerHTML = `<div class="empty-state"><h3>Notifications unavailable</h3></div>`;
  }
}
