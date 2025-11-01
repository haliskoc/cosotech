/* ================================================
   Cosotech Website - Main JavaScript
   ================================================ */

document.addEventListener('DOMContentLoaded', function() {
    // ================================================
    // Mobile Menu Toggle
    // ================================================
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');

            // Prevent body scroll when menu is open
            document.body.classList.toggle('menu-open');

            // Animate hamburger menu
            const spans = this.querySelectorAll('span');
            spans.forEach(span => {
                span.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
            });
        });

        // Close menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });

        // Close menu on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });
    }

    // ================================================
    // Active Navigation Link
    // ================================================
    function setActiveNavLink() {
        const currentPath = window.location.pathname;
        const isTurkish = currentPath.includes('-tr.html') || currentPath.includes('/tr/');

        navLinks.forEach(link => {
            link.classList.remove('active');
            const linkHref = link.getAttribute('href');

            if (isTurkish) {
                // Turkish pages
                if (linkHref.includes('-tr.html') || linkHref.includes('/tr/')) {
                    link.classList.add('active');
                }
            } else {
                // English pages
                if ((linkHref === 'index.html' || linkHref.endsWith('/index.html') ||
                     linkHref === currentPath.split('/').pop()) &&
                    !linkHref.includes('-tr.html') && !linkHref.includes('/tr/')) {
                    link.classList.add('active');
                }
            }
        });
    }

    setActiveNavLink();

    // ================================================
    // Smooth Scroll for Anchor Links
    // ================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // ================================================
    // Parallax Effect for Hero Section
    // ================================================
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        const hero = document.querySelector('.hero');
        const stars = document.querySelectorAll('.stars, .stars2, .stars3');
        const nav = document.querySelector('.dynamic-island');

        if (hero && scrolled < hero.offsetHeight) {
            hero.style.transform = `translateY(${rate}px)`;

            stars.forEach((starLayer, index) => {
                const speed = 0.2 + (index * 0.1);
                starLayer.style.transform = `translateY(${scrolled * speed}px)`;
            });
        }

        // ================================================
        // Navigation Bar Transparency on Scroll
        // ================================================
        if (nav) {
            // Calculate transparency based on scroll position
            // Start at 0px (fully opaque), reach max transparency at 500px scroll
            const maxScroll = 500;
            const scrollProgress = Math.min(scrolled / maxScroll, 1);

            // Calculate transparency: 0.95 at top, gradually to 0.3 at bottom
            const transparency = 0.95 - (scrollProgress * 0.65);

            nav.style.background = `rgba(26, 31, 58, ${transparency})`;
            nav.style.backdropFilter = `blur(${20 - (scrollProgress * 15)}px)`;
            nav.style.webkitBackdropFilter = `blur(${20 - (scrollProgress * 15)}px)`;
        }
    });

    // ================================================
    // Animate Elements on Scroll
    // ================================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe sections for animation
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // ================================================
    // Team Member Cards Hover Effect
    // ================================================
    const teamMembers = document.querySelectorAll('.team-member');
    teamMembers.forEach(member => {
        member.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });

        member.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // ================================================
    // Button Hover Effects
    // ================================================
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });

        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // ================================================
    // Loading Animation
    // ================================================
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');

        // Animate hero content
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.animation = 'fadeInUp 1s ease-out';
        }

        // Animate navigation
        const dynamicIsland = document.querySelector('.dynamic-island');
        if (dynamicIsland) {
            dynamicIsland.style.animation = 'fadeInDown 0.8s ease-out';
        }
    });

    // ================================================
    // Console Welcome Message
    // ================================================
    console.log('%c🚀 Welcome to Cosotech!', 'color: #00d4ff; font-size: 20px; font-weight: bold;');
    console.log('%cReaching for the Stars 🚀', 'color: #7c3aed; font-size: 14px;');
    console.log('%cVisit our GitHub at cosotech.github.io', 'color: #a0aec0; font-size: 12px;');
});

// ================================================
// Additional Animation Keyframes (via JS injection)
// ================================================

// Inject additional CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInDown {
        from {
            opacity: 0;
            transform: translateY(-30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    body.menu-open {
        overflow: hidden;
    }

    .loaded .hero-content {
        animation: fadeInUp 1s ease-out;
    }

    .loaded .dynamic-island {
        animation: fadeInDown 0.8s ease-out;
    }
`;
document.head.appendChild(style);
