// Scroll reveal animation
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 120) {
      el.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// Active navbar link
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    if (pageYOffset >= section.offsetTop - 150) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});
// Typing animation
const roles = [
  "Full Stack Developer",
  "Backend Developer",
  "Java & Web Developer"
];

let roleIndex = 0;
let charIndex = 0;
const typingText = document.getElementById("typing-text");

function typeEffect() {
  if (charIndex < roles[roleIndex].length) {
    typingText.textContent += roles[roleIndex][charIndex];
    charIndex++;
    setTimeout(typeEffect, 80);
  } else {
    setTimeout(eraseEffect, 1500);
  }
}

function eraseEffect() {
  if (charIndex > 0) {
    typingText.textContent = roles[roleIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(eraseEffect, 50);
  } else {
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeEffect, 300);
  }
}

typeEffect();
// Mouse glow movement
const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});
// Resume modal logic
document.addEventListener("DOMContentLoaded", () => {
  const openResume = document.getElementById("openResume");
  const closeResume = document.getElementById("closeResume");
  const resumeModal = document.getElementById("resumeModal");

  if (!openResume || !closeResume || !resumeModal) {
    console.error("Resume elements not found");
    return;
  }

  openResume.addEventListener("click", () => {
    resumeModal.style.display = "flex";
  });

  closeResume.addEventListener("click", () => {
    resumeModal.style.display = "none";
  });

  resumeModal.addEventListener("click", (e) => {
    if (e.target === resumeModal) {
      resumeModal.style.display = "none";
    }
  });
});

