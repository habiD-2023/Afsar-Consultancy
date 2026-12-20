/* =========================================
   AFSAR CORPORATION × iMIGRATION
   FAQ ACCORDION
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    if (!question || !answer) return;

    question.setAttribute("aria-expanded", "false");
    answer.hidden = true;

    question.addEventListener("click", () => {
      const isOpen = question.getAttribute("aria-expanded") === "true";

      // Close all other FAQ items
      faqItems.forEach((otherItem) => {
        const otherQuestion = otherItem.querySelector(".faq-question");
        const otherAnswer = otherItem.querySelector(".faq-answer");

        if (otherQuestion && otherAnswer) {
          otherQuestion.setAttribute("aria-expanded", "false");
          otherAnswer.hidden = true;
        }
      });

      // Toggle selected item
      if (!isOpen) {
        question.setAttribute("aria-expanded", "true");
        answer.hidden = false;
      }
    });
  });
});
