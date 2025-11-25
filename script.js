/* ===================== JavaScript (script.js) ===================== */
const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('hidden');
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.add('hidden');
      });
    });
// Simple contact form validation
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;
  const output = document.getElementById("formMessage");

  if (name && email && message) {
    output.textContent = "Message sent successfully!";
    output.style.color = "green";
  } else {
    output.textContent = "Please fill in all the fields.";
    output.style.color = "red";
  }
});