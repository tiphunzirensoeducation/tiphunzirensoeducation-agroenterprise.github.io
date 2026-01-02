/* ================================
   Tiphunzirenso Website Script
   ================================ */

document.addEventListener("DOMContentLoaded", () => {

  /* -------- Smooth Scroll -------- */
  const navLinks = document.querySelectorAll('nav a[href^="#"]');

  navLinks.forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  /* -------- Active Nav Link on Scroll -------- */
  const sections = document.querySelectorAll("section");
  const navItems = document.querySelectorAll("nav a");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (pageYOffset >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navItems.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });

  /* -------- Scroll Reveal Animation -------- */
  const revealElements = document.querySelectorAll("section, .card, img");

  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;

    revealElements.forEach(el => {
      const elementTop = el.getBoundingClientRect().top;

      if (elementTop < windowHeight - 80) {
        el.classList.add("reveal");
      }
    });
  };

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();

  /* -------- Donate Button Pulse -------- */
  const donateBtn = document.querySelector(".donate-btn");

  if (donateBtn) {
    setInterval(() => {
      donateBtn.classList.toggle("pulse");
    }, 3000);
  }

});
