// Get elements
const searchIcon = document.getElementById('searchIcon');
const searchBox = document.getElementById('searchBox');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

// Search icon click handler
searchIcon.addEventListener('click', () => {
    searchBox.classList.toggle('active');
});

// Menu toggle click handler
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.classList.toggle('active');
    menuToggle.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
});

// Close search box when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-box') && !e.target.closest('.search-icon')) {
        searchBox.classList.remove('active');
    }
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-links') && !e.target.closest('.menu-toggle')) {
        navLinks.classList.remove('active');
        menuToggle.classList.remove('active');
    }
});

// Scroll spy for active menu items
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - sectionHeight / 3) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').slice(1) === current) {
            item.classList.add('active');
        }
    });
});

// Go to Top Button functionality
const goToTopBtn = document.getElementById('goToTop');
let isVisible = false;

window.addEventListener('scroll', () => {
    const shouldShow = window.pageYOffset > 300;

    if (shouldShow && !isVisible) {
        // Show the button
        isVisible = true;
        goToTopBtn.style.display = 'block';
        // Force reflow
        goToTopBtn.offsetHeight;
        goToTopBtn.classList.add('show');
        goToTopBtn.classList.remove('hide');
    } else if (!shouldShow && isVisible) {
        // Hide the button
        isVisible = false;
        goToTopBtn.classList.add('hide');
        goToTopBtn.classList.remove('show');
        // Remove display after animation
        setTimeout(() => {
            if (!isVisible) {
                goToTopBtn.style.display = 'none';
            }
        }, 300);
    }
});

goToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Smooth scroll for navigation links with header offset
document.querySelectorAll('.nav-links a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const headerHeight = document.querySelector('header').offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight - 0; // 0px extra padding
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});
