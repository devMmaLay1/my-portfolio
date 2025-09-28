// CLOTH Portfolio - Main JavaScript

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
    // Initialize all components
    initializeThemeSystem();
    initializeNavigation();
    initializeAnimations();
    initializeParticles();
    initializeTypingEffect();
    initializeScrollEffects();
    initializeContactTracking();

    console.log('Portfolio initialized successfully');
});

// Theme System
class ThemeManager {
    constructor() {
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.currentColorTheme = localStorage.getItem('colorTheme') || 'default';
        this.init();
    }

    init() {
        this.applyTheme();
        this.setupEventListeners();
        this.updateThemeButtons();
        this.updateDarkModeButtons();
    }

    setupEventListeners() {
        // Dark mode toggles (navbar and theme panel)
        const darkModeToggle = document.querySelector('.dark-mode-toggle');
        const themeDarkModeToggle = document.querySelector('.theme-dark-mode-toggle');

        if (darkModeToggle) {
            darkModeToggle.addEventListener('click', () => this.toggleDarkMode());
        }

        if (themeDarkModeToggle) {
            themeDarkModeToggle.addEventListener('click', () => this.toggleDarkMode());
        }

        // Theme panel toggle
        const themeToggle = document.getElementById('theme-panel-toggle');
        const themePanel = document.getElementById('floating-theme-panel');
        const themeClose = document.getElementById('theme-panel-close');
        const themeContent = document.getElementById('theme-panel-content');

        if (themeToggle && themePanel) {
            themeToggle.addEventListener('click', () => {
                themePanel.classList.toggle('active');
            });
        }

        if (themeClose && themePanel) {
            themeClose.addEventListener('click', () => {
                themePanel.classList.remove('active');
            });
        }

        // Close theme panel with ESC key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && themePanel && themePanel.classList.contains('active')) {
                themePanel.classList.remove('active');
            }
        });

        // Close theme panel when clicking outside of it
        document.addEventListener('click', (e) => {
            if (themePanel && themePanel.classList.contains('active')) {
                // Check if the click is outside the theme panel content
                if (themeContent && !themeContent.contains(e.target) && e.target !== themeToggle) {
                    // Make sure we're not clicking on the toggle button
                    if (e.target !== themePanel && !themePanel.contains(e.target)) {
                        themePanel.classList.remove('active');
                    }
                }
            }
        });

        // Color theme options
        const themeOptions = document.querySelectorAll('.theme-option');
        themeOptions.forEach(option => {
            option.addEventListener('click', () => {
                const theme = option.dataset.theme;
                this.setColorTheme(theme);
            });
        });
    }

    toggleDarkMode() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme();
        this.updateDarkModeButtons();
        this.savePreferences();
    }

    updateDarkModeButtons() {
        // Update navbar dark mode toggle icon
        const navbarToggle = document.querySelector('.dark-mode-toggle i');
        if (navbarToggle) {
            navbarToggle.className = this.currentTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }

        // Update theme panel dark mode toggle
        const themeToggle = document.querySelector('.theme-dark-mode-toggle');
        const themeToggleIcon = document.querySelector('.theme-dark-mode-toggle i');

        if (themeToggle) {
            themeToggle.classList.toggle('active', this.currentTheme === 'dark');
        }

        if (themeToggleIcon) {
            themeToggleIcon.className = this.currentTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
    }

    setColorTheme(theme) {
        this.currentColorTheme = theme;
        this.applyTheme();
        this.updateThemeButtons();
        this.savePreferences();
        // Update particles with new theme color
        updateParticlesTheme();
        // Update footer particles with new theme
        updateFooterTheme();
        
        // Dispatch custom event for theme changes
        document.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme: theme } }));
        
        // Debug logging
        console.log('Theme changed to:', theme);
    }

    applyTheme() {
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        document.documentElement.setAttribute('data-color-theme', this.currentColorTheme);
    }

    updateThemeButtons() {
        const themeOptions = document.querySelectorAll('.theme-option');
        themeOptions.forEach(option => {
            option.classList.toggle('active', option.dataset.theme === this.currentColorTheme);
        });
    }

    savePreferences() {
        localStorage.setItem('theme', this.currentTheme);
        localStorage.setItem('colorTheme', this.currentColorTheme);
    }
}

// Navigation System
class NavigationManager {
    constructor() {
        this.isMobile = window.innerWidth < 768;
        this.init();
    }

    init() {
        this.setupSmoothScrolling();
        this.setupMobileMenu();
        this.setupLogoClick();
        this.handleResize();
    }

    setupSmoothScrolling() {
        const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const targetId = link.getAttribute('href');
                
                // Check if it's an external link to another page with an anchor
                if (targetId.includes('.html#')) {
                    // Allow default behavior for links to other pages with anchors
                    // These will navigate to the other page and the browser will scroll to the anchor
                    return;
                }
                
                // Check if it's an external link (starts with http)
                if (targetId.startsWith('http')) {
                    // Allow default behavior for external links
                    return;
                }
                
                // Check if it's a mailto or tel link
                if (targetId.startsWith('mailto:') || targetId.startsWith('tel:')) {
                    // Allow default behavior for mailto and tel links
                    return;
                }
                
                // For anchor links on the same page
                if (targetId.startsWith('#')) {
                    e.preventDefault();
                    const targetSection = document.querySelector(targetId);

                    if (targetSection) {
                        const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                        window.scrollTo({
                            top: offsetTop,
                            behavior: 'smooth'
                        });

                        // Close mobile menu if open
                        this.closeMobileMenu();
                    }
                    return;
                }
            });
        });
    }

    setupMobileMenu() {
        const mobileToggle = document.querySelector('.mobile-menu-toggle');
        const mobileMenu = document.querySelector('.mobile-menu');

        if (mobileToggle && mobileMenu) {
            mobileToggle.addEventListener('click', () => {
                mobileMenu.classList.toggle('active');
                const isOpen = mobileMenu.classList.contains('active');
                mobileToggle.setAttribute('aria-expanded', isOpen);
                mobileMenu.setAttribute('aria-hidden', !isOpen);
            });
            
            // Close mobile menu when clicking on a link
            const mobileLinks = mobileMenu.querySelectorAll('.mobile-nav-link');
            mobileLinks.forEach(link => {
                link.addEventListener('click', () => {
                    this.closeMobileMenu();
                });
            });
        }
    }

    setupLogoClick() {
        const logo = document.querySelector('.mm-logo');
        if (logo) {
            logo.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
    }

    closeMobileMenu() {
        const mobileMenu = document.querySelector('.mobile-menu');
        const mobileToggle = document.querySelector('.mobile-menu-toggle');

        if (mobileMenu && mobileToggle) {
            mobileMenu.classList.remove('active');
            mobileToggle.setAttribute('aria-expanded', 'false');
            mobileMenu.setAttribute('aria-hidden', 'true');
        }
    }

    handleResize() {
        window.addEventListener('resize', () => {
            this.isMobile = window.innerWidth < 768;
            if (!this.isMobile) {
                this.closeMobileMenu();
            }
        });
    }
}

// Animation Controller
class AnimationController {
    constructor() {
        this.init();
    }

    init() {
        // Initialize AOS
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 800,
                easing: 'ease-out',
                once: true,
                offset: 100,
                disable: window.innerWidth < 768 ? 'mobile' : false
            });
        }

        // Initialize GSAP animations
        this.initGSAPAnimations();
        this.initCounterAnimations();
    }

    initGSAPAnimations() {
        if (typeof gsap !== 'undefined') {
            // Hero section animations
            const tl = gsap.timeline({ delay: 0.5 });

            tl.from('.hero-profile', {
                scale: 0,
                rotation: 180,
                duration: 1,
                ease: 'back.out(1.7)'
            })
                .from('.hero-greeting', {
                    y: 50,
                    opacity: 0,
                    duration: 0.8
                }, '-=0.5')
                .from('.hero-name', {
                    y: 50,
                    opacity: 0,
                    duration: 0.8
                }, '-=0.6')
                .from('.hero-description', {
                    y: 30,
                    opacity: 0,
                    duration: 0.6
                }, '-=0.4')
                .from('.hero-buttons', {
                    y: 30,
                    opacity: 0,
                    duration: 0.6
                }, '-=0.3');
        }
    }

    initCounterAnimations() {
        const counters = document.querySelectorAll('.stat-number');
        const observerOptions = {
            threshold: 0.5,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        counters.forEach(counter => observer.observe(counter));
    }

    animateCounter(element) {
        const target = parseInt(element.dataset.count);
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current);
        }, 16);
    }
}

// Particles Configuration
function initializeParticles() {
    if (typeof particlesJS !== 'undefined') {
        const isMobile = window.innerWidth < 768;

        // Get current theme color
        const getThemeColor = () => {
            const colorTheme = document.documentElement.getAttribute('data-color-theme') || 'default';
            const themeColors = {
                'default': '#8b5cf6',
                'ocean': '#0ea5e9',
                'sunset': '#f97316',
                'forest': '#059669',
                'gray': '#6b7280',
                'gold': '#ffd700',
                'cyan': '#00ffff',
                'magenta': '#ff00ff',
                'midnight': '#191970',
                'rose-gold': '#e91e63'
            };
            return themeColors[colorTheme] || themeColors.default;
        };

        const themeColor = getThemeColor();

        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 40,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: themeColor
                },
                shape: {
                    type: 'circle'
                },
                opacity: {
                    value: 0.6,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1,
                        opacity_min: 0.2,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 2,
                        size_min: 1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 155,
                    color: themeColor,
                    opacity: 0.6,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 1.5,
                    direction: 'none',
                    random: true,
                    straight: false,
                    out_mode: 'out',
                    bounce: false,
                    attract: {
                        enable: false,
                        rotateX: 600,
                        rotateY: 1200
                    }
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: !isMobile,
                        mode: 'grab'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 140,
                        line_linked: {
                            opacity: 0.8
                        }
                    },
                    bubble: {
                        distance: 400,
                        size: 40,
                        duration: 2,
                        opacity: 8,
                        speed: 3
                    },
                    repulse: {
                        distance: 200,
                        duration: 0.4
                    },
                    push: {
                        particles_nb: 4
                    },
                    remove: {
                        particles_nb: 2
                    }
                }
            },
            retina_detect: true
        });
    }
}

// Update particles when theme changes
function updateParticlesTheme() {
    if (typeof pJSDom !== 'undefined' && pJSDom.length > 0) {
        // Reinitialize particles with new theme
        initializeParticles();
    }
}



// Typing Effect
function initializeTypingEffect() {
    const typingElement = document.querySelector('.typing-text');
    if (!typingElement) return;

    const texts = [
        'Mobile App Developer',
        'UI/UX Designer',
        'Creative Web Developer'
    ];

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeText() {
        const currentText = texts[textIndex];

        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typeSpeed = 500; // Pause before next text
        }

        setTimeout(typeText, typeSpeed);
    }

    // Start typing effect
    setTimeout(typeText, 1000);
}

// Scroll Effects
function initializeScrollEffects() {
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // Navbar hide/show on scroll
        if (navbar) {
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                navbar.style.transform = 'translateY(-100%)';
            } else {
                navbar.style.transform = 'translateY(0)';
            }
        }

        lastScrollTop = scrollTop;
    });
}

// Contact interaction tracking function
function trackContactInteraction(method) {
    // Check if gtag is available (Google Analytics)
    if (typeof gtag !== 'undefined') {
        gtag('event', 'contact_interaction', {
            'contact_method': method,
            'event_category': 'engagement',
            'event_label': method
        });
    } else {
        // Fallback for when Google Analytics is not available
        console.log('Contact interaction tracked:', method);
    }
}

// Initialize Contact Tracking
function initializeContactTracking() {
    console.log('Contact tracking initialized');

    // Add click tracking for contact items
    const contactItems = document.querySelectorAll('.contact-item[href]');
    contactItems.forEach(item => {
        item.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href.startsWith('mailto:')) {
                trackContactInteraction('email');
            } else if (href.startsWith('tel:')) {
                trackContactInteraction('phone');
            }
        });
    });
}

// Scroll to section function (global)
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Initialize all systems
function initializeThemeSystem() {
    window.themeManager = new ThemeManager();
}

function initializeNavigation() {
    window.navigationManager = new NavigationManager();
}

function initializeAnimations() {
    window.animationController = new AnimationController();
}

// Performance monitoring
class PerformanceMonitor {
    constructor() {
        this.metrics = {
            loadTime: 0,
            animationFrames: 0
        };
        this.init();
    }

    init() {
        // Monitor page load time
        window.addEventListener('load', () => {
            this.metrics.loadTime = performance.now();
            console.log(`Page loaded in ${this.metrics.loadTime.toFixed(2)}ms`);
        });

        // Check for reduced motion preference
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            document.body.classList.add('reduced-motion');
        }
    }
}

// Initialize performance monitoring
window.performanceMonitor = new PerformanceMonitor();

// Error handling
window.addEventListener('error', (e) => {
    console.error('JavaScript error:', e.error);
});

// Export functions for global access
window.scrollToSection = scrollToSection;
window.trackContactInteraction = trackContactInteraction;

// Footer Functionality
class FooterManager {
    constructor() {
        this.init();
    }

    init() {
        this.initializeFooterParticles();
        this.setupSocialLinkTracking();
        this.setupFooterAnimations();
    }

    initializeFooterParticles() {
        const footerParticlesContainer = document.getElementById('footer-particles');
        if (!footerParticlesContainer) return;

        // Create animated particles for footer
        this.createFooterParticles();

        // Initialize footer-specific particles.js if available
        if (typeof particlesJS !== 'undefined') {
            const getThemeColor = () => {
                const colorTheme = document.documentElement.getAttribute('data-color-theme') || 'default';
                const themeColors = {
                    'default': '#8b5cf6',
                    'ocean': '#0ea5e9',
                    'sunset': '#f97316',
                    'forest': '#059669',
                    'gray': '#6b7280',
                    'gold': '#ffd700',
                    'cyan': '#00ffff',
                    'magenta': '#ff00ff',
                    'midnight': '#191970',
                    'rose-gold': '#e91e63'
                };
                return themeColors[colorTheme] || themeColors.default;
            };

            const themeColor = getThemeColor();

            particlesJS('footer-particles', {
                particles: {
                    number: {
                        value: 25,
                        density: {
                            enable: true,
                            value_area: 600
                        }
                    },
                    color: {
                        value: [themeColor, '#06b6d4', '#f59e0b']
                    },
                    shape: {
                        type: 'circle'
                    },
                    opacity: {
                        value: 0.4,
                        random: true,
                        anim: {
                            enable: true,
                            speed: 0.8,
                            opacity_min: 0.1,
                            sync: false
                        }
                    },
                    size: {
                        value: 2,
                        random: true,
                        anim: {
                            enable: true,
                            speed: 1,
                            size_min: 0.5,
                            sync: false
                        }
                    },
                    line_linked: {
                        enable: false
                    },
                    move: {
                        enable: true,
                        speed: 0.8,
                        direction: 'top',
                        random: true,
                        straight: false,
                        out_mode: 'out',
                        bounce: false
                    }
                },
                interactivity: {
                    detect_on: 'canvas',
                    events: {
                        onhover: {
                            enable: true,
                            mode: 'bubble'
                        },
                        onclick: {
                            enable: true,
                            mode: 'repulse'
                        },
                        resize: true
                    },
                    modes: {
                        bubble: {
                            distance: 100,
                            size: 4,
                            duration: 2,
                            opacity: 0.8,
                            speed: 3
                        },
                        repulse: {
                            distance: 150,
                            duration: 0.4
                        }
                    }
                },
                retina_detect: true
            });
        }
    }

    createFooterParticles() {
        const footerParticlesContainer = document.getElementById('footer-particles');
        if (!footerParticlesContainer) return;

        // Create floating particles as fallback
        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            particle.className = 'footer-particle';
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 4 + 1}px;
                height: ${Math.random() * 4 + 1}px;
                background: rgba(139, 92, 246, ${Math.random() * 0.5 + 0.2});
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: footerParticleFloat ${Math.random() * 10 + 5}s linear infinite;
                animation-delay: ${Math.random() * 5}s;
            `;
            footerParticlesContainer.appendChild(particle);
        }

        // Add CSS animation for particles
        if (!document.getElementById('footer-particle-styles')) {
            const style = document.createElement('style');
            style.id = 'footer-particle-styles';
            style.textContent = `
                @keyframes footerParticleFloat {
                    0% {
                        transform: translateY(100vh) rotate(0deg);
                        opacity: 0;
                    }
                    10% {
                        opacity: 1;
                    }
                    90% {
                        opacity: 1;
                    }
                    100% {
                        transform: translateY(-100px) rotate(360deg);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    setupSocialLinkTracking() {
        const socialLinks = document.querySelectorAll('.social-link');

        socialLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const platform = this.getSocialPlatform(link.href);
                this.trackSocialClick(platform);

                // Add click animation
                this.animateSocialClick(link);
            });

            // Add hover sound effect (optional)
            link.addEventListener('mouseenter', () => {
                this.addHoverEffect(link);
            });
        });
    }

    getSocialPlatform(href) {
        if (href.includes('github.com')) return 'GitHub';
        if (href.includes('linkedin.com')) return 'LinkedIn';
        if (href.includes('instagram.com')) return 'Instagram';
        if (href.includes('wa.me')) return 'WhatsApp';
        return 'Unknown';
    }

    trackSocialClick(platform) {
        // Track social media clicks
        if (typeof gtag !== 'undefined') {
            gtag('event', 'social_click', {
                'social_platform': platform,
                'event_category': 'social_engagement',
                'event_label': platform
            });
        }

        console.log(`Social click tracked: ${platform}`);
    }

    animateSocialClick(element) {
        // Add ripple effect
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(139, 92, 246, 0.3);
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
            left: 50%;
            top: 50%;
            width: 100px;
            height: 100px;
            margin-left: -50px;
            margin-top: -50px;
        `;

        element.style.position = 'relative';
        element.appendChild(ripple);

        // Add ripple animation
        if (!document.getElementById('ripple-animation')) {
            const style = document.createElement('style');
            style.id = 'ripple-animation';
            style.textContent = `
                @keyframes ripple {
                    to {
                        transform: scale(2);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        // Remove ripple after animation
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
    }

    addHoverEffect(element) {
        // Add subtle glow effect on hover
        element.style.transition = 'all 0.3s ease';
    }

    setupFooterAnimations() {
        // Animate footer elements when they come into view
        const footerObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateFooterElements();
                    footerObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.2
        });

        const footer = document.querySelector('.footer');
        if (footer) {
            footerObserver.observe(footer);
        }
    }

    animateFooterElements() {
        // Animate social links with stagger
        const socialLinks = document.querySelectorAll('.social-link');
        socialLinks.forEach((link, index) => {
            setTimeout(() => {
                link.style.transform = 'translateY(0) scale(1)';
                link.style.opacity = '1';
            }, index * 100);
        });

        // Animate footer brand
        const footerBrand = document.querySelector('.footer-brand');
        if (footerBrand) {
            setTimeout(() => {
                footerBrand.style.transform = 'translateY(0)';
                footerBrand.style.opacity = '1';
            }, 200);
        }

        // Animate footer bottom
        const footerBottom = document.querySelector('.footer-bottom');
        if (footerBottom) {
            setTimeout(() => {
                footerBottom.style.transform = 'translateY(0)';
                footerBottom.style.opacity = '1';
            }, 400);
        }
    }

    // Update footer particles when theme changes
    updateFooterTheme() {
        // Reinitialize footer particles with new theme
        const footerParticlesContainer = document.getElementById('footer-particles');
        if (footerParticlesContainer) {
            footerParticlesContainer.innerHTML = '';
            this.initializeFooterParticles();
        }
    }
}

// Initialize footer functionality
function initializeFooter() {
    window.footerManager = new FooterManager();
}

// Add footer initialization to main initialization
document.addEventListener('DOMContentLoaded', function () {
    // Add footer initialization to existing initialization
    setTimeout(() => {
        initializeFooter();
    }, 100);
});

// Update footer when theme changes
function updateFooterTheme() {
    if (window.footerManager) {
        window.footerManager.updateFooterTheme();
    }
}

// Export footer functions
window.initializeFooter = initializeFooter;
window.updateFooterTheme = updateFooterTheme;