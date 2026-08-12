// Mobile menu toggle functionality
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});

// Simple Student Login Simulation Form Handler
const loginForm = document.getElementById('loginForm');
const loginMessage = document.getElementById('loginMessage');

loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const rollNo = document.getElementById('rollno').value.trim();
    const password = document.getElementById('password').value.trim();

    if(rollNo !== "" && password !== "") {
        loginMessage.style.color = "#27ae60";
        loginMessage.textContent = `Login successful! Welcome back, Student (${rollNo}).`;
        loginForm.reset();
    } else {
        loginMessage.style.color = "#e74c3c";
        loginMessage.textContent = "Please fill in all fields correctly.";
    }
});
