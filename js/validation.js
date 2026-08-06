/* =========================================================
   VALIDATION.JS
   Validates the application form on apply.html before it "submits"
   (there's no backend — a valid submission just reveals the
   success panel and clears the form).

   Known bug (see README > Known Bugs > Invalid Email Validation):
   EMAIL_PATTERN below accepts almost anything with an "@" in it —
   for example "student@college" or "a@b" both pass — because it
   never requires a domain with a dot, and it doesn't trim
   surrounding whitespace either. Tighten the pattern (and trim the
   input) so obviously malformed addresses are rejected.
   ========================================================= */

// Require a dot in the domain part and allow common TLD-like endings.
const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/;
const PHONE_PATTERN = /^[6-9]\d{9}$/;

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("applicationForm");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (validateForm(form)) {
      submitApplication(form);
    }
  });

  // Live-clear an error the moment the visitor fixes a field.
  form.querySelectorAll("input, select, textarea").forEach((field) => {
    field.addEventListener("input", () => clearFieldError(field));
  });
});

function validateForm(form) {
  let isValid = true;

  const name = form.querySelector("#applicantName");
  const email = form.querySelector("#applicantEmail");
  const phone = form.querySelector("#applicantPhone");
  const cgpa = form.querySelector("#applicantCgpa");
  const terms = form.querySelector("#agreeTerms");

  if (!name.value.trim()) {
    setFieldError(name, "Full name is required.");
    isValid = false;
  }

  const emailVal = email.value.trim();
  if (!EMAIL_PATTERN.test(emailVal)) {
    setFieldError(email, "Enter a valid college or personal email address.");
    isValid = false;
  }

  if (!PHONE_PATTERN.test(phone.value.trim())) {
    setFieldError(phone, "Enter a valid 10-digit Indian mobile number.");
    isValid = false;
  }

  const cgpaValue = Number(cgpa.value);
  if (!cgpa.value || cgpaValue < 0 || cgpaValue > 10) {
    setFieldError(cgpa, "Enter a CGPA between 0 and 10.");
    isValid = false;
  }

  if (!terms.checked) {
    setFieldError(terms, "You must accept the declaration to apply.");
    isValid = false;
  }

  return isValid;
}

function setFieldError(field, message) {
  const group = field.closest(".form-group");
  if (!group) return;
  group.classList.add("error");
  const errorEl = group.querySelector(".field-error");
  if (errorEl) errorEl.textContent = message;
}

function clearFieldError(field) {
  const group = field.closest(".form-group");
  if (!group) return;
  group.classList.remove("error");
  const errorEl = group.querySelector(".field-error");
  if (errorEl) errorEl.textContent = "";
}

function submitApplication(form) {
  const formCard = document.getElementById("applicationFormCard");
  const successPanel = document.getElementById("successPanel");

  if (formCard) formCard.style.display = "none";
  if (successPanel) successPanel.classList.add("visible");

  if (typeof showToast === "function") {
    showToast("Application submitted successfully", "success");
  }

  form.reset();
}
