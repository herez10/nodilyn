// main.js

document.addEventListener("DOMContentLoaded", function () {
  const links = document.querySelectorAll("nav a[data-section]");
  const sections = document.querySelectorAll("section");

  // Add fade-section class to all sections
  sections.forEach(section => {
    section.classList.add("fade-section");
  });

  // Show the first section (Home) initially
  document.querySelector("#Home").classList.add("show");

  links.forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("data-section");
      const targetSection = document.getElementById(targetId);

      // Remove 'show' from all
      sections.forEach(section => {
        section.classList.remove("show");
      });

      // Add 'show' to the target
      targetSection.classList.add("show");

      // Scroll into view
      targetSection.scrollIntoView({
        behavior: "smooth"
      });
    });
  });
});
