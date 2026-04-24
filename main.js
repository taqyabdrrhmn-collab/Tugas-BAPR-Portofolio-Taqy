// 1. Navbar Scroll Effect
// Menambahkan background blur saat discroll
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 2. Mobile Menu Toggle
// Membuka/menutup menu pada tampilan HP
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');

mobileMenu.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Tutup menu saat link diklik
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
    navMenu.classList.remove('active');
}));

// 3. Scroll Animation (Intersection Observer)
// Membuat elemen muncul perlahan saat di-scroll
const observerOptions = {
    threshold: 0.1 // Elemen muncul saat 10% terlihat
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

// Pilih semua elemen yang ingin dianimasikan
const animatedElements = document.querySelectorAll('.fade-in, .fade-up');
animatedElements.forEach(el => observer.observe(el));