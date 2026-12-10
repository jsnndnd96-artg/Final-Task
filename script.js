"use strict";

const welcomeButton = document.querySelector("#welcome-button");
const welcomeMessage = document.querySelector("#welcome-message");
const themeToggle = document.querySelector("#theme-toggle");

welcomeButton.addEventListener("click", () => {
  welcomeMessage.textContent = "أهلًا بيك! نتمنى لك قراءة ممتعة عن التجارة الإلكترونية.";
});

themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-theme");
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.textContent = isDark ? "الوضع الفاتح" : "الوضع الداكن";
});
