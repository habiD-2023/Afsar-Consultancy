/* =========================================
   AFSAR CORPORATION × iMIGRATION
   FORM VALIDATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const forms = document.querySelectorAll("form[data-validate]");

  forms.forEach((form) => {
    form.addEventListener("submit", (event) => {
      let isValid = true;

      const requiredFields = form.querySelectorAll("[required]");

      requiredFields.forEach((field) => {
        field.classList.remove("invalid");

        if (!field.checkValidity()) {
          isValid = false;
          field.classList.add("invalid");
        }
      });

      if (!isValid) {
        event.preventDefault();

        const firstInvalidField = form.querySelector(".invalid");

        if (firstInvalidField) {
          firstInvalidField.focus();
        }

        return;
      }

      // Prevent submission until a real form service is connected.
      event.preventDefault();

      const message = form.querySelector(".form-success");

      if (message) {
        message.textContent =
          "Your information is valid. Form submission service is not connected yet.";

        message.hidden = false;
      }
    });
  });
});
