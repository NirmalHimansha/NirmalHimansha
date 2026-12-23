// ===================================
// Navigation Functionality
// ===================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Sticky navbar on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');

function highlightNavLink() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightNavLink);

// ===================================
// Smooth Scrolling
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// Contact Form Handling
// ===================================
const contactForm = document.getElementById('contact-form');

// No backend on this site: open the visitor's mail app with the message pre-filled
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = id => document.getElementById(id).value.trim();
    const body = `Name: ${val('name')}\nEmail: ${val('email')}\n\n${val('message')}`;
    window.location.href = 'mailto:nirmalhimansha@gmail.com'
        + '?subject=' + encodeURIComponent(val('subject'))
        + '&body=' + encodeURIComponent(body);
});

// ===================================
// Dynamic Text Animation (Optional Enhancement)
// ===================================
const heroTagline = document.querySelector('.hero-tagline');
const roles = [
    'IT Administrator',
    'Web Developer',
    'Technology Enthusiast',
    'Homelab Enthusiast'
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeRole() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        heroTagline.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
    } else {
        heroTagline.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
    }
    
    if (!isDeleting && charIndex === currentRole.length) {
        // Pause at end
        typingSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 500;
    }
    
    setTimeout(typeRole, typingSpeed);
}

// Start typing animation after page load
setTimeout(typeRole, 1000);

// ===================================
// Parallax Effect for Hero Background
// ===================================
const heroBackground = document.querySelector('.hero-background');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxSpeed = 0.5;
    
    if (heroBackground) {
        heroBackground.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
    }
});

// ===================================
// Cursor Trail Effect (Optional Enhancement)
// ===================================
const coords = { x: 0, y: 0 };
const circles = document.querySelectorAll('.circle');

// Create cursor trail circles
function createCursorTrail() {
    for (let i = 0; i < 20; i++) {
        const circle = document.createElement('div');
        circle.className = 'circle';
        document.body.appendChild(circle);
    }
    
    const style = document.createElement('style');
    style.textContent = `
        .circle {
            position: fixed;
            width: 10px;
            height: 10px;
            border-radius: 50%;
            background: linear-gradient(135deg, hsl(250, 85%, 60%), hsl(320, 80%, 60%));
            pointer-events: none;
            opacity: 0;
            transition: opacity 0.3s ease;
            z-index: 9999;
        }
    `;
    document.head.appendChild(style);
}

// Uncomment to enable cursor trail
// createCursorTrail();

// ===================================
// Skill Cards Tilt Effect
// ===================================
const skillCards = document.querySelectorAll('.skill-card');

skillCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// ===================================
// Project Cards Hover Effect
// ===================================
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transition = 'all 0.3s ease';
    });
});

// ===================================
// Loading Animation
// ===================================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// ===================================
// Scroll Reveal Animations (IntersectionObserver)
// ===================================
(function() {
    'use strict';

    // Respect reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // All reveal selector patterns
    const revealSelectors = [
        '.reveal-on-scroll',
        '.reveal-from-left',
        '.reveal-from-right',
        '.reveal-from-top',
        '.reveal-clip-top',
        '.reveal-clip-bottom',
        '.reveal-clip-left',
        '.reveal-clip-right',
        '.reveal-clip-center',
        '.reveal-scale-up',
        '.reveal-scale-down',
        '.reveal-parallax',
        '.reveal-blur',
        '.reveal-float',
        '.reveal-flip-x',
        '.reveal-flip-y',
        '.reveal-image-mask',
        '.reveal-image-mask-reverse',
        '.reveal-image-mask-vertical',
        '.reveal-stagger-children',
        '.reveal-text-lines',
        '.reveal-underline',
        '.reveal-counter'
    ];

    if (prefersReducedMotion) {
        // Immediately show all reveal elements
        revealSelectors.forEach(selector => {
            document.querySelectorAll(selector).forEach(el => {
                el.classList.add('is-visible');
            });
        });
        return;
    }

    // Collect all reveal elements
    const revealElements = [];
    revealSelectors.forEach(selector => {
        document.querySelectorAll(selector).forEach(el => revealElements.push(el));
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add a small delay based on stagger value
                const stagger = parseInt(entry.target.style.getPropertyValue('--stagger') || '0', 10);

                // Stagger children if container
                if (entry.target.classList.contains('reveal-stagger-children') ||
                    entry.target.classList.contains('reveal-text-lines')) {
                    const children = Array.from(entry.target.children);
                    children.forEach((child, index) => {
                        setTimeout(() => {
                            child.classList.add('is-visible');
                        }, stagger * 80 + index * 100);
                    });
                }

                setTimeout(() => {
                    entry.target.classList.add('is-visible');
                }, stagger * 80);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
})();

// ===================================
// Scroll Progress Indicator
// ===================================
(function() {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Create horizontal progress bar
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);

    // Create vertical progress bar (optional - for long pages)
    const progressBarVertical = document.createElement('div');
    progressBarVertical.className = 'scroll-progress-vertical';
    document.body.appendChild(progressBarVertical);

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = scrollTop / docHeight;

        progressBar.style.transform = `scaleX(${scrollPercent})`;
        progressBarVertical.style.transform = `scaleY(${scrollPercent})`;
    }, { passive: true });
})();

// ===================================
// Counter Animation
// ===================================
(function() {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const counters = document.querySelectorAll('.reveal-counter .counter-value');

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const targetValue = parseInt(target.dataset.count, 10) || parseInt(target.textContent, 10);
                const duration = 2000; // 2 seconds
                const startTime = performance.now();

                function animateCounter(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    // Easing function
                    const easedProgress = 1 - Math.pow(1 - progress, 3);
                    const currentValue = Math.floor(easedProgress * targetValue);

                    target.textContent = currentValue.toLocaleString();

                    if (progress < 1) {
                        requestAnimationFrame(animateCounter);
                    } else {
                        target.textContent = targetValue.toLocaleString();
                    }
                }

                requestAnimationFrame(animateCounter);
                observer.unobserve(target);
            }
        });
    }, {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    });

    counters.forEach(counter => counterObserver.observe(counter));
})();

// ===================================
// About Tab Switching
// ===================================
(function() {
    'use strict';

    const tabs = document.querySelectorAll('.about-tab');
    const tabContents = document.querySelectorAll('.about-tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.dataset.tab;

            // Update tab buttons
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Update tab content
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === `tab-${targetTab}`) {
                    content.classList.add('active');
                }
            });
        });

        // Keyboard support
        tab.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                tab.click();
            }
        });
    });
})();
