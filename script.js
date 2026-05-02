document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    lucide.createIcons();

    // Theme Toggle Logic
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const icon = themeToggle.querySelector('i');

    // Default to dark mode (already set in CSS)
    let isLight = false;

    themeToggle.addEventListener('click', () => {
        isLight = !isLight;
        body.classList.toggle('light-mode');
        
        // Update icon
        if (isLight) {
            icon.setAttribute('data-lucide', 'sun');
        } else {
            icon.setAttribute('data-lucide', 'moon');
        }
        lucide.createIcons();

        // Update navbar background if scrolled
        updateNavbar();
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-aos]').forEach(el => {
        observer.observe(el);
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    
    function updateNavbar() {
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 0';
            if (body.classList.contains('light-mode')) {
                navbar.style.background = 'rgba(248, 250, 252, 0.95)';
                navbar.style.boxShadow = '0 10px 30px -10px rgba(0,0,0,0.1)';
            } else {
                navbar.style.background = 'rgba(11, 15, 26, 0.95)';
                navbar.style.boxShadow = '0 10px 30px -10px rgba(0,0,0,0.5)';
            }
        } else {
            navbar.style.padding = '0';
            if (body.classList.contains('light-mode')) {
                navbar.style.background = 'rgba(248, 250, 252, 0.8)';
            } else {
                navbar.style.background = 'rgba(11, 15, 26, 0.8)';
            }
            navbar.style.boxShadow = 'none';
        }
    }

    window.addEventListener('scroll', updateNavbar);

    // Initial check
    updateNavbar();
});
