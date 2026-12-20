/* =========================================
   AFSAR CORPORATION × iMIGRATION
   SCROLL REVEAL ANIMATIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  // Respect accessibility preferences
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const revealElements = document.querySelectorAll(
    ".service-item, .process-item, .leader-item, .value-item",
  );

  if (!("IntersectionObserver" in window)) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries, observerInstance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observerInstance.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    },
  );

  revealElements.forEach((element) => {
    observer.observe(element);
  });
});
