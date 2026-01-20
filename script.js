document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.getElementById("menu-toggle");
  const sideMenu = document.getElementById("side-menu");

  menuToggle.addEventListener("click", function (e) {
    e.stopPropagation();
    sideMenu.classList.toggle("open");
  });

  document.addEventListener("click", function (e) {
    if (!sideMenu.contains(e.target) && !menuToggle.contains(e.target)) {
      sideMenu.classList.remove("open");
    }
  });
});

// Slide-in for image
const imgElement = document.querySelector('img');

function revealImage() {
  const rect = imgElement.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.9) {
    imgElement.classList.add('slide-in');
  }
}

window.addEventListener('scroll', revealImage);
window.addEventListener('load', revealImage);
// Slide-up for service section
const serviceSection = document.querySelector('.service');

function revealService() {
  const rect = serviceSection.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.9) {
    serviceSection.classList.add('visible');
  }
}

window.addEventListener('scroll', revealService);
window.addEventListener('load', revealService);
const firstpSection = document.querySelector('.firstp');

function revealFirstp() {
  const rect = firstpSection.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.9) {
    firstpSection.classList.add('visible');
  }
}

window.addEventListener('scroll', revealFirstp);
window.addEventListener('load', revealFirstp);
const projectCards = document.querySelectorAll('.project-card');

function animateProjects() {
  const container = document.querySelector('.projects-scroll');
  const rect = container.getBoundingClientRect();

  // Trigger animation when the container is visible
  if (rect.top < window.innerHeight * 0.9) {
    projectCards.forEach((card, index) => {
      setTimeout(() => {
        card.style.transform = 'translateX(0)';
        card.style.opacity = '1';
      }, index * 150); // stagger by 150ms for each card
    });
  }
}

window.addEventListener('scroll', animateProjects);
window.addEventListener('resize', animateProjects);
window.addEventListener('load', animateProjects);
