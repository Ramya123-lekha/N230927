// 1. Time-based greeting
const hour = new Date().getHours();
const greeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";
document.getElementById("greeting").textContent = `${greeting}, I am  sri ramya`;

// 2. Current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// 3. Dark/Light theme toggle
const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeBtn.textContent = document.body.classList.contains("dark") ? "Light" : "Dark";
});

// 4. Generate skills list from array
const skills = ["HTML", "CSS", "JavaScript", "Git", "Python", "SQL"];
const skillsList = document.getElementById("skillsList");
for (let i = 0; i < skills.length; i++) {
  const li = document.createElement("li");
  li.className = "card";
  li.textContent = skills[i];
  skillsList.appendChild(li);
}

// 5. Contact form validation
const form = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const msg = form.msg.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name.length < 3) {
    formMsg.textContent = "Name must be at least 3 characters.";
  } else if (!emailPattern.test(email)) {
    formMsg.textContent = "Enter a valid email address.";
  } else if (msg.length < 10) {
    formMsg.textContent = "Message must be at least 10 characters.";
  } else {
    formMsg.textContent = `Thank you, ${name}! Message sent.`;
    form.reset();
  }
});

// 6. Back to Top visibility after 300px scroll
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.style.display = window.scrollY > 300 ? "inline" : "none";
});

// 7. Welcome alert & confirm before opening external project links
window.addEventListener("DOMContentLoaded", () => {
  alert("Welcome to my portfolio!");
});

document.querySelectorAll(".project-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    if (!confirm("Open external project link?")) {
      e.preventDefault();
    }
  });
});