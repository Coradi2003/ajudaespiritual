// Header transparency on scroll
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.style.background = 'rgba(5, 7, 20, 0.9)';
        header.style.padding = '10px 0';
    } else {
        header.style.background = 'rgba(5, 7, 20, 0.5)';
        header.style.padding = '20px 0';
    }
});

// Scroll Reveal Observer
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal-active');
        }
    });
}, observerOptions);

// Add revealing classes to sections
document.querySelectorAll('section, .service-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = '0.8s ease-out';
    observer.observe(el);
});

// Create CSS for the reveal effect dynamically
const style = document.createElement('style');
style.textContent = `
    .reveal-active {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

// Simple parallax for floating symbols
window.addEventListener('scroll', () => {
    const symbols = document.querySelectorAll('.symbol');
    let scrollPos = window.scrollY;
    
    symbols.forEach((symbol, index) => {
        let speed = (index + 1) * 0.1;
        symbol.style.transform = `translateY(${scrollPos * speed}px)`;
});

// Mobile Menu Toggle
const menuBtn = document.getElementById('mobile-menu-btn');
const navLinks = document.getElementById('nav-links');

if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuBtn.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-xmark');
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuBtn.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-xmark');
        });
    });
}
