// JavaScript - Hipermetropia Website Logic

document.addEventListener('DOMContentLoaded', () => {
    // 1. Hamburger Menu Toggle Logic
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking any navigation link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // 2. Editable Footer Persistence (LocalStorage)
    const editableElements = document.querySelectorAll('footer [contenteditable="true"]');

    // Load saved content from localStorage if available
    editableElements.forEach((el, index) => {
        const savedValue = localStorage.getItem(`footer_editable_${index}`);
        if (savedValue !== null) {
            el.innerHTML = savedValue;
        }

        // Save on input change
        el.addEventListener('input', () => {
            localStorage.setItem(`footer_editable_${index}`, el.innerHTML);
        });
    });
});