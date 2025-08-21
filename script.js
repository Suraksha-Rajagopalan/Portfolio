const greeting = document.getElementById("greeting");
const hour = new Date().getHours();
greeting.textContent =
    hour < 12
        ? "Good Morning!"
        : hour < 16
        ? "Good Afternoon!"
        : "Good Evening!";

const form = document.getElementById("contactForm");
if (!form) return;
form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    if (!name || !email) {
        alert("Please fill out both name and email.");
        return;
    }
    // Replace this with your real submit logic (AJAX call / form action)
    alert("Thanks, " + name + "! Your message has been received (demo).");
    form.reset();
});
