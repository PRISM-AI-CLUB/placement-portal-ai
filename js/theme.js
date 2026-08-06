/* =========================================================
   THEME.JS
   Handles reading/writing the saved theme and applying it to
   the document. Runs on every page (loaded before app.js).

   Known bug (see README > Known Bugs):
   Every page's navbar has a button:
     <button id="themeToggle" onclick="toggleTheme()">
   but this file never defines a global `toggleTheme` function —
   only `applyTheme` and `getPreferredTheme` exist below. Clicking
   the button currently throws "toggleTheme is not defined" in the
   console and nothing happens. Add the missing function so it
   flips the theme and saves the choice.
   ========================================================= */

const THEME_STORAGE_KEY = "ppai-theme";

/**
 * Reads the visitor's saved theme, falling back to their OS-level
 * preference when nothing has been saved yet.
 * @returns {"light"|"dark"}
 */
function getPreferredTheme() {
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === "light" || saved === "dark") {
    return saved;
  }
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? "dark" : "light";
}

/**
 * Applies a theme to the <html> element and updates the toggle
 * button's icon/label so it reflects the current state.
 * @param {"light"|"dark"} theme
 */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const toggleBtn = document.getElementById("themeToggle");
  if (toggleBtn) {
    toggleBtn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    toggleBtn.textContent = theme === "dark" ? "☀️" : "🌙";
  }
}

// Apply the saved/preferred theme as soon as this script runs so
// there's no flash of the wrong theme on page load.
applyTheme(getPreferredTheme());

// TODO (sprint task: Dark Mode): define `toggleTheme()` here.
// It should read the current data-theme value off <html>, flip it,
// call applyTheme() with the new value, and persist it to
// localStorage under THEME_STORAGE_KEY so it survives a refresh.
function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || getPreferredTheme();
  const next = current === "dark" ? "light" : "dark";
  applyTheme(next);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch (err) {
    // ignore storage errors
  }
}

// Expose globally for inline onclick handlers in the markup
window.toggleTheme = toggleTheme;
