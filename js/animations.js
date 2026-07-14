/**
 * Animations
 * Scroll animations, UI animations, and transitions
 */

// Animation state
let scrollY = 0;
let ticking = false;
let isScrolling = false;

// Intersection Observer for scroll animations
let observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

let observer;

function initScrollAnimations() {
    // Setup Intersection Observer
    observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                entry.target.classList.add('animate-in');

                // Trigger specific animations
                if (entry.target.classList.contains('stat-item')) {
                    animateStatNumber(entry.target);
                }
            }
        });
    }, observerOptions);

    // Observe elements
    observeElements();

    // Setup scroll listener
    window.addEventListener('scroll', onScroll, { passive: true });

    // Setup navbar scroll effect
    setupNavbarScroll();
}

function observeElements() {
    // Villa cards
    document.querySelectorAll('.villa-card').forEach((card, index) => {
        card.style.transitionDelay = `${index * 100}ms`;
        observer.observe(card);
    });

    // Experience cards
    document.querySelectorAll('.experience-card').forEach((card, index) => {
        card.style.transitionDelay = `${index * 100}ms`;
        observer.observe(card);
    });

    // Stats
    document.querySelectorAll('.stat-item').forEach((stat, index) => {
        stat.style.transitionDelay = `${index * 100}ms`;
        observer.observe(stat);
    });
}

function onScroll() {
    scrollY = window.pageYOffset;

    if (!ticking) {
        window.requestAnimationFrame(() => {
            updateParallax();
            updateNavbar();
            ticking = false;
        });
        ticking = true;
    }
}

function updateParallax() {
    // Parallax effect for hero
    const heroContent = document.querySelector('.hero-content');
    if (heroContent && scrollY < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrollY * 0.3}px)`;
        heroContent.style.opacity = 1 - (scrollY / window.innerHeight);
    }
}

function setupNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        updateNavbar();
    });
}

function updateNavbar() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    if (scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Update active nav link
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

function animateStatNumber(element) {
    const numberElement = element.querySelector('.stat-number');
    if (!numberElement || numberElement.dataset.animated) return;

    const target = parseFloat(numberElement.dataset.count);
    const isDecimal = target % 1 !== 0;
    const duration = 2000;
    const startTime = Date.now();

    function updateNumber() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeOutCubic(progress);

        const current = target * eased;
        numberElement.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);

        if (progress < 1) {
            requestAnimationFrame(updateNumber);
        } else {
            numberElement.textContent = isDecimal ? target.toFixed(1) : target;
            numberElement.dataset.animated = 'true';
        }
    }

    updateNumber();
}

function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
}

// Smooth scroll for navigation links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Mobile navigation toggle
function initMobileNav() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (!navToggle || !navMenu) return;

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking a link
    navMenu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Loading screen animation
function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        loadingScreen.classList.add('hidden');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }
}

// Filter animation for villas
function initVillaFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const villaCards = document.querySelectorAll('.villa-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;

            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Filter cards
            villaCards.forEach((card, index) => {
                const area = card.dataset.area;
                const shouldShow = filter === 'all' || area === filter;

                if (shouldShow) {
                    card.classList.remove('hidden');
                    card.style.transitionDelay = `${index * 50}ms`;
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });
}

// Hover effects for villa cards
function initVillaCardHovers() {
    const cards = document.querySelectorAll('.villa-card');

    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}

// Animate section entrance
function animateSectionEntrance(section) {
    const elements = section.querySelectorAll('.section-header, .villa-card, .experience-card');

    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';

        setTimeout(() => {
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Page transition animations
function initPageTransitions() {
    // Add fade-in animation to body
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';

    window.addEventListener('load', () => {
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });
}

// Contact form animations
function initFormAnimations() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const inputs = form.querySelectorAll('input, textarea, select');

    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });

        input.addEventListener('blur', () => {
            if (!input.value) {
                input.parentElement.classList.remove('focused');
            }
        });
    });

    // Form submission animation
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;

        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        // Simulate form submission
        setTimeout(() => {
            submitBtn.textContent = 'Sent! ✓';
            submitBtn.style.background = '#25D366';

            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.background = '';
                form.reset();
            }, 2000);
        }, 1500);
    });
}

// WhatsApp button animation
function initWhatsAppAnimation() {
    const whatsappBtn = document.querySelector('.whatsapp-float');
    if (!whatsappBtn) return;

    // Add pulse animation
    setInterval(() => {
        whatsappBtn.style.transform = 'scale(1.1)';
        setTimeout(() => {
            whatsappBtn.style.transform = '';
        }, 200);
    }, 3000);
}

// Scroll reveal for images
function initImageReveal() {
    const images = document.querySelectorAll('.villa-image');

    images.forEach(img => {
        img.style.overflow = 'hidden';

        const imgContent = img.querySelector('.villa-3d-preview');
        if (imgContent) {
            imgContent.style.transition = 'transform 0.6s ease';
        }

        img.addEventListener('mouseenter', () => {
            if (imgContent) {
                imgContent.style.transform = 'scale(1.1)';
            }
        });

        img.addEventListener('mouseleave', () => {
            if (imgContent) {
                imgContent.style.transform = '';
            }
        });
    });
}

// Initialize all animations
function initAllAnimations() {
    initScrollAnimations();
    initSmoothScroll();
    initMobileNav();
    initVillaFilter();
    initVillaCardHovers();
    initFormAnimations();
    initWhatsAppAnimation();
    initImageReveal();
}

// Export functions
window.initAllAnimations = initAllAnimations;
window.hideLoadingScreen = hideLoadingScreen;
window.animateSectionEntrance = animateSectionEntrance;
