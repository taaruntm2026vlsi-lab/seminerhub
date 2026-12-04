/**
 * Returns today's local date formatted as YYYY-MM-DD so date comparisons
 * avoid UTC timezone off-by-one mismatches.
 */
function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registration-form");
  const studentNameInput = document.getElementById("student-name");
  const studentIdInput = document.getElementById("student-id");
  const studentEmailInput = document.getElementById("student-email");
  const departmentSelect = document.getElementById("department");
  const seminarSelect = document.getElementById("seminar-select");
  const dateInput = document.getElementById("seminar-date");
  const dateHint = document.getElementById("date-hint");
  const errorBanner = document.getElementById("form-error");
  const successBanner = document.getElementById("registration-success");
  const successDetails = document.getElementById("success-details");
  const selectButtons = document.querySelectorAll(".select-seminar-btn");

  const today = getTodayDateString();
  dateInput.min = today;
  dateHint.textContent = `Earliest selectable date: ${today}`;

  function showError(message) {
    errorBanner.textContent = message;
    errorBanner.hidden = false;
    successBanner.hidden = true;
  }

  function clearError() {
    errorBanner.textContent = "";
    errorBanner.hidden = true;
  }

  function isPastDate(selectedDate) {
    if (!selectedDate) {
      return false;
    }
    return selectedDate < getTodayDateString();
  }

  // Validate date immediately whenever the student picks or edits a date.
  dateInput.addEventListener("change", () => {
    if (isPastDate(dateInput.value)) {
      showError("Past dates are not allowed. Please choose today or an upcoming date.");
    } else {
      clearError();
    }
  });

  // Pre-fill the registration form when a student clicks a seminar card button.
  selectButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const seminarTitle = button.dataset.seminar;
      const seminarDate = button.dataset.date;

      seminarSelect.value = seminarTitle;
      if (seminarDate && !isPastDate(seminarDate)) {
        dateInput.value = seminarDate;
      } else {
        dateInput.value = getTodayDateString();
      }

      clearError();
      successBanner.hidden = true;
      document.getElementById("register").scrollIntoView({ behavior: "smooth" });
      studentNameInput.focus();
    });
  });

  // Handle form submission, validate inputs & date, and display success message.
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearError();

    const name = studentNameInput.value.trim();
    const studentId = studentIdInput.value.trim();
    const email = studentEmailInput.value.trim();
    const department = departmentSelect.value;
    const seminar = seminarSelect.value;
    const selectedDate = dateInput.value;

    if (!name || !studentId || !email || !department || !seminar || !selectedDate) {
      showError("Please complete all fields before submitting your registration.");
      return;
    }

    if (!studentEmailInput.checkValidity()) {
      showError("Please enter a valid college email address.");
      return;
    }

    if (isPastDate(selectedDate)) {
      showError("Registration failed: the selected date is in the past. Please pick today or a future date.");
      dateInput.focus();
      return;
    }

    form.reset();
    dateInput.min = getTodayDateString();

    successDetails.textContent =
      `Thank you, ${name} (${studentId} · ${department})! You are registered for ` +
      `"${seminar}" on ${selectedDate}. A confirmation has been noted for ${email}.`;
    successBanner.hidden = false;
  });

  form.addEventListener("reset", () => {
    clearError();
    successBanner.hidden = true;
  });
});
