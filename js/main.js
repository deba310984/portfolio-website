/* ==========================================
   PORTFOLIO - MAIN JAVASCRIPT
   Premium animations & interactions
   ========================================== */

// ==========================================
// INITIALIZATION & GLOBALS
// ==========================================

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    initLoader();
    initLenis();
    initCursor();
    initMagneticButtons();
    initNavigation();
    initScrollAnimations();
    initTextReveal();
    initProgressBars();
    initCounters();
    initContactForm();
});

// Global variables
let lenis;
let cursor = {
    ball: null,
    dot: null,
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0
};

// ==========================================
// PAGE LOADER
// ==========================================

function initLoader() {
    const loader = document.querySelector('.loader');
    const loaderLetters = document.querySelectorAll('.loader-letter');
    const loaderProgress = document.querySelector('.loader-progress');
    const loaderCounter = document.querySelector('.loader-counter');
    
    if (!loader) return;
    
    // Prevent scrolling during load
    document.body.style.overflow = 'hidden';
    
    // Create loading timeline
    const tl = gsap.timeline({
        onComplete: () => {
            hideLoader();
        }
    });
    
    // Animate letters
    tl.to(loaderLetters, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power4.out',
        stagger: 0.05
    });
    
    // Animate progress bar
    let progress = { value: 0 };
    tl.to(progress, {
        value: 100,
        duration: 2,
        ease: 'power2.inOut',
        onUpdate: () => {
            const roundedProgress = Math.round(progress.value);
            if (loaderProgress) {
                loaderProgress.style.width = `${roundedProgress}%`;
            }
            if (loaderCounter) {
                loaderCounter.textContent = `${roundedProgress}%`;
            }
        }
    }, '-=0.4');
}

function hideLoader() {
    const loader = document.querySelector('.loader');
    const loaderContent = document.querySelector('.loader-content');
    
    gsap.timeline()
        .to(loaderContent, {
            opacity: 0,
            y: -30,
            duration: 0.5,
            ease: 'power4.in'
        })
        .to(loader, {
            yPercent: -100,
            duration: 0.8,
            ease: 'power4.inOut',
            onComplete: () => {
                loader.style.display = 'none';
                document.body.style.overflow = '';
                
                // Trigger entrance animations
                animateHeroEntrance();
            }
        }, '-=0.2');
}

// ==========================================
// HERO ENTRANCE ANIMATION
// ==========================================

function animateHeroEntrance() {
    const heroHeadlines = document.querySelectorAll('.headline-word');
    const heroInfo = document.querySelector('.hero-info');
    const heroFooter = document.querySelector('.hero-footer');
    const nav = document.querySelector('.nav');
    
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    
    // Animate navigation
    tl.from(nav, {
        y: -100,
        opacity: 0,
        duration: 1
    });
    
    // Animate headline words
    tl.to(heroHeadlines, {
        y: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power4.out'
    }, '-=0.6');
    
    // Animate subtitle and details
    if (heroInfo) {
        tl.from(heroInfo.children, {
            y: 40,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1
        }, '-=0.6');
    }
    
    // Animate footer elements
    if (heroFooter) {
        tl.from(heroFooter.children, {
            y: 30,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1
        }, '-=0.4');
    }
}

// ==========================================
// LENIS SMOOTH SCROLL
// ==========================================

function initLenis() {
    // Initialize Lenis
    lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        smoothTouch: false,
        touchMultiplier: 2
    });
    
    // Integrate with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);
    
    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });
    
    gsap.ticker.lagSmoothing(0);
    
    // Handle anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                lenis.scrollTo(target, {
                    offset: 0,
                    duration: 1.5
                });
                
                // Close mobile menu if open
                closeMobileMenu();
            }
        });
    });
}

// ==========================================
// CUSTOM CURSOR
// ==========================================

function initCursor() {
    const cursorElement = document.querySelector('.cursor');
    cursor.ball = document.querySelector('.cursor-ball');
    cursor.dot = document.querySelector('.cursor-dot');
    
    if (!cursorElement || !cursor.ball || !cursor.dot) return;
    
    // Check for touch device
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
        cursorElement.style.display = 'none';
        return;
    }
    
    // Track mouse position
    document.addEventListener('mousemove', (e) => {
        cursor.targetX = e.clientX;
        cursor.targetY = e.clientY;
    });
    
    // Animate cursor
    function animateCursor() {
        // Smooth follow for ball
        cursor.x += (cursor.targetX - cursor.x) * 0.15;
        cursor.y += (cursor.targetY - cursor.y) * 0.15;
        
        cursor.ball.style.left = `${cursor.x}px`;
        cursor.ball.style.top = `${cursor.y}px`;
        
        // Instant follow for dot
        cursor.dot.style.left = `${cursor.targetX}px`;
        cursor.dot.style.top = `${cursor.targetY}px`;
        
        requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
    
    // Handle cursor states
    setupCursorStates(cursorElement);
}

function setupCursorStates(cursorElement) {
    // Scale effect on interactive elements
    const scaleElements = document.querySelectorAll('[data-cursor="scale"], a, button');
    scaleElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorElement.classList.add('cursor-scale');
        });
        el.addEventListener('mouseleave', () => {
            cursorElement.classList.remove('cursor-scale');
        });
    });
    
    // View effect on project cards
    const viewElements = document.querySelectorAll('[data-cursor="view"]');
    viewElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorElement.classList.remove('cursor-scale');
            cursorElement.classList.add('cursor-view');
        });
        el.addEventListener('mouseleave', () => {
            cursorElement.classList.remove('cursor-view');
        });
    });
    
    // Text cursor on inputs
    const textElements = document.querySelectorAll('[data-cursor="text"], input, textarea');
    textElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorElement.classList.add('cursor-text');
        });
        el.addEventListener('mouseleave', () => {
            cursorElement.classList.remove('cursor-text');
        });
    });
    
    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
        cursorElement.classList.add('cursor-hidden');
    });
    
    document.addEventListener('mouseenter', () => {
        cursorElement.classList.remove('cursor-hidden');
    });
}

// ==========================================
// MAGNETIC BUTTONS
// ==========================================

function initMagneticButtons() {
    const magneticElements = document.querySelectorAll('.magnetic');
    
    // Check for touch device
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;
    
    magneticElements.forEach(el => {
        let boundingRect = el.getBoundingClientRect();
        let magnetStrength = 0.3;
        
        el.addEventListener('mouseenter', () => {
            boundingRect = el.getBoundingClientRect();
        });
        
        el.addEventListener('mousemove', (e) => {
            const x = e.clientX - boundingRect.left - boundingRect.width / 2;
            const y = e.clientY - boundingRect.top - boundingRect.height / 2;
            
            gsap.to(el, {
                x: x * magnetStrength,
                y: y * magnetStrength,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
        
        el.addEventListener('mouseleave', () => {
            gsap.to(el, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: 'elastic.out(1, 0.5)'
            });
        });
    });
}

// ==========================================
// NAVIGATION
// ==========================================

function initNavigation() {
    const nav = document.querySelector('.nav');
    const navToggle = document.querySelector('.nav-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    // Scroll effect on nav
    if (nav) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        });
    }
    
    // Mobile menu toggle
    if (navToggle && mobileMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            
            if (mobileMenu.classList.contains('active')) {
                lenis.stop();
                document.body.style.overflow = 'hidden';
            } else {
                lenis.start();
                document.body.style.overflow = '';
            }
        });
    }
    
    // Close mobile menu on link click
    const mobileLinks = document.querySelectorAll('.mobile-link');
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
}

function closeMobileMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (navToggle && mobileMenu) {
        navToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        lenis.start();
        document.body.style.overflow = '';
    }
}

// ==========================================
// SCROLL ANIMATIONS
// ==========================================

function initScrollAnimations() {
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);
    
    // Fade animations
    const fadeElements = document.querySelectorAll('[data-animation="fade"]');
    fadeElements.forEach(el => {
        gsap.fromTo(el, 
            {
                y: 50,
                opacity: 0
            },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: 'power4.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    end: 'bottom 15%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });
    
    // Parallax effect
    const parallaxElements = document.querySelectorAll('[data-animation="parallax"]');
    parallaxElements.forEach(el => {
        gsap.to(el, {
            y: -50,
            ease: 'none',
            scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            }
        });
    });
    
    // Project cards stagger animation
    const projectCards = document.querySelectorAll('.project-card');
    if (projectCards.length > 0) {
        gsap.fromTo(projectCards,
            {
                y: 100,
                opacity: 0
            },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.15,
                ease: 'power4.out',
                scrollTrigger: {
                    trigger: '.projects-grid',
                    start: 'top 80%'
                }
            }
        );
    }
    
    // Skill categories animation
    const skillCategories = document.querySelectorAll('.skill-category');
    if (skillCategories.length > 0) {
        gsap.fromTo(skillCategories,
            {
                y: 60,
                opacity: 0
            },
            {
                y: 0,
                opacity: 1,
                duration: 0.6,
                stagger: 0.1,
                ease: 'power4.out',
                scrollTrigger: {
                    trigger: '.skills-content',
                    start: 'top 80%'
                }
            }
        );
    }
    
    // Tech stack items animation
    const techItems = document.querySelectorAll('.tech-item');
    if (techItems.length > 0) {
        gsap.fromTo(techItems,
            {
                y: 40,
                opacity: 0,
                scale: 0.9
            },
            {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 0.5,
                stagger: 0.08,
                ease: 'back.out(1.5)',
                scrollTrigger: {
                    trigger: '.tech-grid',
                    start: 'top 85%'
                }
            }
        );
    }
    
    // Marquee animation trigger
    const marqueeSection = document.querySelector('.marquee-section');
    if (marqueeSection) {
        gsap.fromTo(marqueeSection,
            { opacity: 0 },
            {
                opacity: 1,
                duration: 1,
                scrollTrigger: {
                    trigger: marqueeSection,
                    start: 'top 90%'
                }
            }
        );
    }
    
    // Contact form animation
    const contactInfo = document.querySelector('.contact-info');
    const contactForm = document.querySelector('.contact-form');
    
    if (contactInfo) {
        gsap.fromTo(contactInfo,
            { x: -50, opacity: 0 },
            {
                x: 0,
                opacity: 1,
                duration: 0.8,
                ease: 'power4.out',
                scrollTrigger: {
                    trigger: '.contact-content',
                    start: 'top 80%'
                }
            }
        );
    }
    
    if (contactForm) {
        gsap.fromTo(contactForm,
            { x: 50, opacity: 0 },
            {
                x: 0,
                opacity: 1,
                duration: 0.8,
                ease: 'power4.out',
                scrollTrigger: {
                    trigger: '.contact-content',
                    start: 'top 80%'
                }
            }
        );
    }
}

// ==========================================
// TEXT REVEAL ANIMATIONS
// ==========================================

function initTextReveal() {
    const revealElements = document.querySelectorAll('[data-animation="reveal"]');
    
    revealElements.forEach(el => {
        // Don't animate hero headlines here - they're handled by entrance animation
        if (el.closest('.hero-headline')) return;
        
        const wrapper = document.createElement('span');
        wrapper.style.display = 'block';
        wrapper.style.overflow = 'hidden';
        
        el.parentNode.insertBefore(wrapper, el);
        wrapper.appendChild(el);
        
        gsap.fromTo(el,
            {
                y: '100%'
            },
            {
                y: 0,
                duration: 1,
                ease: 'power4.out',
                scrollTrigger: {
                    trigger: wrapper,
                    start: 'top 85%'
                }
            }
        );
    });
    
    // Section titles
    const sectionTitles = document.querySelectorAll('.section-title');
    sectionTitles.forEach(title => {
        if (title.dataset.animation === 'reveal') return; // Already processed
        
        gsap.fromTo(title,
            {
                y: 50,
                opacity: 0
            },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: 'power4.out',
                scrollTrigger: {
                    trigger: title,
                    start: 'top 85%'
                }
            }
        );
    });
}

// ==========================================
// PROGRESS BARS ANIMATION
// ==========================================

function initProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    
    progressBars.forEach(bar => {
        const progress = bar.dataset.progress || 0;
        
        gsap.to(bar, {
            width: `${progress}%`,
            duration: 1.5,
            ease: 'power4.out',
            scrollTrigger: {
                trigger: bar,
                start: 'top 90%'
            }
        });
    });
}

// ==========================================
// COUNTER ANIMATION
// ==========================================

function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    
    counters.forEach(counter => {
        const target = parseInt(counter.dataset.count);
        
        gsap.to(counter, {
            innerText: target,
            duration: 2,
            ease: 'power4.out',
            snap: { innerText: 1 },
            scrollTrigger: {
                trigger: counter,
                start: 'top 85%'
            }
        });
    });
}

// ==========================================
// CONTACT FORM
// ==========================================

function initContactForm() {
    const form = document.querySelector('.contact-form');
    
    if (!form) return;
    
    // Form input animations
    const inputs = form.querySelectorAll('.form-input');
    inputs.forEach(input => {
        const line = input.parentElement.querySelector('.input-line');
        
        input.addEventListener('focus', () => {
            if (line) {
                gsap.to(line, {
                    width: '100%',
                    duration: 0.4,
                    ease: 'power4.out'
                });
            }
        });
        
        input.addEventListener('blur', () => {
            if (line && !input.value) {
                gsap.to(line, {
                    width: 0,
                    duration: 0.4,
                    ease: 'power4.out'
                });
            }
        });
    });
    
    // Form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = form.querySelector('button[type="submit"]');
        const btnText = submitBtn.querySelector('.btn-text');
        const originalText = btnText.textContent;
        
        // Animate button
        gsap.to(submitBtn, {
            scale: 0.95,
            duration: 0.1,
            yoyo: true,
            repeat: 1,
            ease: 'power2.out'
        });
        
        btnText.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            btnText.textContent = 'Sent!';
            
            // Reset form
            setTimeout(() => {
                form.reset();
                btnText.textContent = originalText;
                submitBtn.disabled = false;
                
                // Reset input lines
                const lines = form.querySelectorAll('.input-line');
                lines.forEach(line => {
                    gsap.to(line, {
                        width: 0,
                        duration: 0.4,
                        ease: 'power4.out'
                    });
                });
            }, 2000);
        }, 1500);
    });
}

// ==========================================
// PAGE TRANSITIONS
// ==========================================

function initPageTransitions() {
    const transitionBlocks = document.querySelectorAll('.transition-block');
    
    // Transition in (page load)
    gsap.set(transitionBlocks, { scaleY: 0, transformOrigin: 'top' });
    
    // Transition out (for links to external pages)
    const externalLinks = document.querySelectorAll('a[target="_blank"]');
    externalLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const href = link.getAttribute('href');
            
            gsap.to(transitionBlocks, {
                scaleY: 1,
                duration: 0.5,
                stagger: 0.1,
                ease: 'power4.inOut',
                onComplete: () => {
                    window.open(href, '_blank');
                    
                    gsap.to(transitionBlocks, {
                        scaleY: 0,
                        transformOrigin: 'bottom',
                        duration: 0.5,
                        stagger: 0.1,
                        ease: 'power4.inOut',
                        delay: 0.3
                    });
                }
            });
        });
    });
}

// ==========================================
// HOVER ANIMATIONS FOR SKILL TAGS
// ==========================================

function initSkillTagAnimations() {
    const skillTags = document.querySelectorAll('.skill-tag');
    
    skillTags.forEach(tag => {
        tag.addEventListener('mouseenter', () => {
            gsap.to(tag, {
                y: -3,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
        
        tag.addEventListener('mouseleave', () => {
            gsap.to(tag, {
                y: 0,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
    });
}

// ==========================================
// PROJECT CARD HOVER EFFECTS
// ==========================================

function initProjectCardEffects() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        const image = card.querySelector('.project-placeholder');
        const title = card.querySelector('.project-title');
        
        card.addEventListener('mouseenter', () => {
            if (image) {
                gsap.to(image, {
                    scale: 1.05,
                    duration: 0.6,
                    ease: 'power4.out'
                });
            }
            if (title) {
                gsap.to(title, {
                    color: 'var(--color-accent)',
                    duration: 0.3
                });
            }
        });
        
        card.addEventListener('mouseleave', () => {
            if (image) {
                gsap.to(image, {
                    scale: 1,
                    duration: 0.6,
                    ease: 'power4.out'
                });
            }
            if (title) {
                gsap.to(title, {
                    color: 'var(--color-text)',
                    duration: 0.3
                });
            }
        });
    });
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function executedFunction(...args) {
        if (!inThrottle) {
            func(...args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// ==========================================
// RESIZE HANDLER
// ==========================================

window.addEventListener('resize', debounce(() => {
    // Update ScrollTrigger
    ScrollTrigger.refresh();
}, 250));

// ==========================================
// VISIBILITY CHANGE HANDLER
// ==========================================

document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
        // Resume animations when tab becomes visible
        gsap.ticker.wake();
    }
});

// ==========================================
// INITIALIZE ADDITIONAL MODULES ON LOAD
// ==========================================

window.addEventListener('load', () => {
    // Initialize modules that need DOM to be fully loaded
    initPageTransitions();
    initSkillTagAnimations();
    initProjectCardEffects();
    
    // Refresh ScrollTrigger after everything is loaded
    setTimeout(() => {
        ScrollTrigger.refresh();
    }, 100);
});
