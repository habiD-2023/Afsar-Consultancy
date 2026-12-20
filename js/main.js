/* =========================================
   AFSAR CORPORATION × iMIGRATION
   MAIN JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  // Automatically update copyright year
  const currentYear = document.getElementById("current-year");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // Smooth scrolling for internal section links
  const sectionLinks = document.querySelectorAll('a[href^="#"]');

  sectionLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
});
