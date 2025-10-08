// Professional Portfolio JavaScript - Pritam Kumar Gupta
// Enhanced with premium interactions and smooth animations

document.addEventListener('DOMContentLoaded', function() {
    // Initialize loading screen first
    initializeLoadingScreen();
    
    // Initialize all other components
    initializeThemeToggle();
    initializeNavigation();
    initializeHeroAnimations();
    initializeCounterAnimations();
    initializeSkillBars();
    initializeScrollAnimations();
    initializeContactForm();
    initializeScrollProgress();
    initializeBackToTop();
    initializeNotificationSystem();
    initializePerformanceOptimizations();
    initializeAccessibilityFeatures();
    
    // Professional loading sequence
    setTimeout(() => {
        document.body.classList.add('loaded');
        initializeProfessionalAnimations();
    }, 100);
});

// Simplified Loading Screen - Fix the critical bug
function initializeLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    
    if (!loadingScreen) {
        // If no loading screen, proceed normally
        document.body.classList.add('loaded');
        return;
    }
    
    // Simple timeout to ensure loading screen is dismissed
    const hideLoading = () => {
        loadingScreen.style.opacity = '0';
        loadingScreen.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            document.body.classList.add('loaded');
            triggerEntranceAnimations();
        }, 500);
    };
    
    // Hide after minimum time regardless of load state
    setTimeout(hideLoading, 1500);
    
    // Also hide when everything is loaded (whichever comes first)
    if (document.readyState === 'complete') {
        setTimeout(hideLoading, 800);
    } else {
        window.addEventListener('load', () => setTimeout(hideLoading, 800));
    }
    
    function triggerEntranceAnimations() {
        // Professional entrance sequence
        const heroElements = document.querySelectorAll('.hero-badge, .hero-title, .hero-subtitle, .hero-description, .hero-cta, .hero-social');
        
        heroElements.forEach((element, index) => {
            if (element) {
                element.style.opacity = '0';
                element.style.transform = 'translateY(20px)';
                element.style.transition = 'all 0.6s ease';
                
                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, index * 150);
            }
        });
    }
}

// Theme Toggle with Enhanced UX
function initializeThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;
    
    if (!themeToggle) return;
    
    // Check for saved theme preference or default to system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    
    html.setAttribute('data-color-scheme', initialTheme);
    updateThemeIcon(initialTheme);
    
    themeToggle.addEventListener('click', function(e) {
        e.preventDefault();
        const currentTheme = html.getAttribute('data-color-scheme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        // Add transition effect
        document.body.style.transition = 'all 0.3s ease';
        
        html.setAttribute('data-color-scheme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        
        // Show professional notification
        showNotification(`Switched to ${newTheme} mode`, 'success', 2000);
        
        // Remove transition after completion
        setTimeout(() => {
            document.body.style.transition = '';
        }, 300);
    });
    
    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            const newTheme = e.matches ? 'dark' : 'light';
            html.setAttribute('data-color-scheme', newTheme);
            updateThemeIcon(newTheme);
        }
    });
    
    function updateThemeIcon(theme) {
        const icon = themeToggle.querySelector('i');
        if (icon) {
            icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
        }
    }
}

// Enhanced Navigation System
function initializeNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');
    
    // Mobile menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function(e) {
            e.preventDefault();
            const isActive = hamburger.classList.contains('active');
            
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            document.body.style.overflow = isActive ? 'auto' : 'hidden';
            
            // Accessibility
            hamburger.setAttribute('aria-expanded', !isActive);
            navMenu.setAttribute('aria-hidden', isActive);
        });
    }
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (navMenu && hamburger && 
            !navMenu.contains(e.target) && 
            !hamburger.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    // Enhanced smooth scrolling with professional easing
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            
            if (target) {
                const navHeight = navbar ? navbar.offsetHeight : 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;
                
                // Professional smooth scroll
                smoothScrollTo(targetPosition, 800);
                
                // Update active nav link
                updateActiveNavLink(targetId);
                
                // Close mobile menu
                if (hamburger && navMenu) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                    document.body.style.overflow = 'auto';
                }
            }
        });
    });
    
    // Professional scroll-based navigation updates
    let ticking = false;
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(() => {
                updateNavigationOnScroll();
                ticking = false;
            });
            ticking = true;
        }
    });
    
    function updateNavigationOnScroll() {
        const scrollY = window.pageYOffset;
        
        // Navbar background enhancement
        if (navbar) {
            if (scrollY > 100) {
                navbar.classList.add('scrolled');
                navbar.style.backdropFilter = 'blur(30px)';
                navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.1)';
            } else {
                navbar.classList.remove('scrolled');
                navbar.style.backdropFilter = 'blur(20px)';
                navbar.style.boxShadow = 'none';
            }
        }
        
        // Active section highlighting
        let current = '';
        const sections = document.querySelectorAll('section[id]');
        const navHeight = navbar ? navbar.offsetHeight : 80;
        
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top + window.pageYOffset - navHeight - 100;
            const sectionHeight = section.offsetHeight;
            
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        if (current) {
            updateActiveNavLink(`#${current}`);
        }
    }
    
    function updateActiveNavLink(targetId) {
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === targetId) {
                link.classList.add('active');
            }
        });
    }
    
    function smoothScrollTo(target, duration) {
        const start = window.pageYOffset;
        const distance = target - start;
        let startTime = null;
        
        function animation(currentTime) {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const run = easeInOutCubic(timeElapsed, start, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
        }
        
        function easeInOutCubic(t, b, c, d) {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t * t + b;
            t -= 2;
            return c / 2 * (t * t * t + 2) + b;
        }
        
        requestAnimationFrame(animation);
    }
}

// Professional Hero Animations
function initializeHeroAnimations() {
    initializeTypingAnimation();
    initializeHeroParticles();
}

// Enhanced Typing Animation
function initializeTypingAnimation() {
    const typedTextSpan = document.querySelector('.typed-text');
    const cursorSpan = document.querySelector('.cursor');

    if (!typedTextSpan || !cursorSpan) return;

    const textArray = [
        'Electronics & Communication Engineer',
        'IoT Solution Architect',
        'Embedded Systems Expert',
        'Robotics Innovation Leader',
        'PCB Design Professional',
        'Arduino Programming Specialist',
        'AKTU Zonal Champion'
    ];
    
    const typingDelay = 80;
    const erasingDelay = 40;
    const newTextDelay = 2000;
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            if (!cursorSpan.classList.contains('typing')) cursorSpan.classList.add('typing');
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay + Math.random() * 50); // Natural variation
        } else {
            cursorSpan.classList.remove('typing');
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            if (!cursorSpan.classList.contains('typing')) cursorSpan.classList.add('typing');
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingDelay);
        } else {
            cursorSpan.classList.remove('typing');
            textArrayIndex++;
            if (textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingDelay + 1100);
        }
    }

    // Start animation after a brief delay
    setTimeout(type, 2000);
}

// Hero Particle System
function initializeHeroParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    // Add CSS for particle animation
    if (!document.querySelector('#particle-styles')) {
        const styles = document.createElement('style');
        styles.id = 'particle-styles';
        styles.textContent = `
            @keyframes floatUp {
                0% { 
                    transform: translateY(100vh) rotate(0deg); 
                    opacity: 0; 
                }
                10% { 
                    opacity: 0.6; 
                }
                90% { 
                    opacity: 0.6; 
                }
                100% { 
                    transform: translateY(-100px) rotate(360deg); 
                    opacity: 0; 
                }
            }
            .floating-particle {
                filter: blur(0.5px);
                pointer-events: none;
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Create particles periodically
    setInterval(createParticle, 3000);
    
    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        
        const size = Math.random() * 4 + 2;
        const x = Math.random() * window.innerWidth;
        const duration = Math.random() * 15 + 10;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: radial-gradient(circle, rgba(33, 128, 141, 0.4) 0%, transparent 70%);
            border-radius: 50%;
            left: ${x}px;
            top: 100vh;
            pointer-events: none;
            animation: floatUp ${duration}s linear;
            z-index: 0;
        `;
        
        hero.appendChild(particle);
        
        // Clean up after animation
        setTimeout(() => {
            if (particle.parentElement) {
                particle.remove();
            }
        }, duration * 1000);
    }
}

// Professional Counter Animations
function initializeCounterAnimations() {
    const counters = document.querySelectorAll('.stat-number');
    const observerOptions = {
        threshold: 0.7,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        observer.observe(counter);
    });

    function animateCounter(counter) {
        const target = parseFloat(counter.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.textContent = formatNumber(target);
                clearInterval(timer);
                // Add completion effect
                counter.style.transform = 'scale(1.1)';
                setTimeout(() => {
                    counter.style.transform = 'scale(1)';
                }, 200);
            } else {
                counter.textContent = formatNumber(current);
            }
        }, 16);
        
        function formatNumber(num) {
            if (num % 1 === 0) {
                return Math.floor(num);
            } else {
                return num.toFixed(2);
            }
        }
    }
}

// Enhanced Skill Bar Animations
function initializeSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBar = entry.target;
                const width = skillBar.getAttribute('data-width');
                
                // Staggered animation
                setTimeout(() => {
                    skillBar.style.width = width + '%';
                    skillBar.style.transition = 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)';
                }, Math.random() * 200);
                
                observer.unobserve(skillBar);
            }
        });
    }, observerOptions);

    skillBars.forEach(bar => {
        observer.observe(bar);
    });
}

// Professional Scroll Animations
function initializeScrollAnimations() {
    const animatedElements = document.querySelectorAll(`
        .hero-stats, .about-content, .expertise-category, .project-card, 
        .achievement-category, .service-card, .testimonial-card, 
        .contact-method, .highlight-item
    `);
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Staggered animations
                setTimeout(() => {
                    entry.target.classList.add('fade-in-up', 'visible');
                }, index * 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(element => {
        element.classList.add('fade-in-up');
        observer.observe(element);
    });
}

// Professional Contact Form
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const data = {
                name: formData.get('name') ? formData.get('name').trim() : '',
                email: formData.get('email') ? formData.get('email').trim() : '',
                company: formData.get('company') ? formData.get('company').trim() : '',
                subject: formData.get('subject') ? formData.get('subject').trim() : '',
                message: formData.get('message') ? formData.get('message').trim() : ''
            };
            
            // Professional validation
            if (!validateContactForm(data)) {
                return;
            }
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            // Professional loading state
            submitBtn.innerHTML = `
                <i class="fas fa-spinner fa-spin"></i>
                Sending Message...
            `;
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.8';
            
            try {
                // Simulate professional form submission
                await simulateFormSubmission(data);
                
                showNotification(
                    'Thank you! Your message has been sent successfully. I will respond within 24 hours.', 
                    'success', 
                    5000
                );
                
                contactForm.reset();
                
                // Professional success animation
                submitBtn.innerHTML = `
                    <i class="fas fa-check"></i>
                    Message Sent!
                `;
                submitBtn.style.background = 'var(--color-success)';
                
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                    submitBtn.style.opacity = '1';
                }, 3000);
                
            } catch (error) {
                showNotification(
                    'There was an error sending your message. Please try again or contact me directly.',
                    'error',
                    5000
                );
                
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
            }
        });
    }
    
    function validateContactForm(data) {
        if (!data.name || data.name.length < 2) {
            showNotification('Please enter your full name.', 'error');
            focusField('name');
            return false;
        }
        
        if (!data.email || !isValidEmail(data.email)) {
            showNotification('Please enter a valid email address.', 'error');
            focusField('email');
            return false;
        }
        
        if (!data.subject) {
            showNotification('Please select a subject for your inquiry.', 'error');
            focusField('subject');
            return false;
        }
        
        if (!data.message || data.message.length < 10) {
            showNotification('Please provide a detailed message (minimum 10 characters).', 'error');
            focusField('message');
            return false;
        }
        
        return true;
    }
    
    function focusField(fieldName) {
        const field = document.getElementById(fieldName);
        if (field) {
            field.focus();
            field.style.borderColor = 'var(--color-error)';
            setTimeout(() => {
                field.style.borderColor = '';
            }, 3000);
        }
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    async function simulateFormSubmission(data) {
        // Simulate API call delay
        return new Promise((resolve) => {
            setTimeout(resolve, 2000);
        });
    }
}

// Scroll Progress Indicator
function initializeScrollProgress() {
    const scrollProgress = document.getElementById('scrollProgress');
    
    if (!scrollProgress) return;
    
    let ticking = false;
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateScrollProgress);
            ticking = true;
        }
    });
    
    function updateScrollProgress() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        
        scrollProgress.style.width = Math.min(Math.max(scrollPercent, 0), 100) + '%';
        ticking = false;
    }
}

// Back to Top Button
function initializeBackToTop() {
    const backToTop = document.getElementById('backToTop');
    
    if (!backToTop) return;
    
    let ticking = false;
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(toggleBackToTop);
            ticking = true;
        }
    });
    
    backToTop.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Professional smooth scroll to top
        const scrollDuration = 800;
        const scrollHeight = window.pageYOffset;
        const scrollStep = Math.PI / (scrollDuration / 15);
        const cosParameter = scrollHeight / 2;
        let scrollCount = 0;
        let scrollMargin;
        
        const scrollAnimation = setInterval(function() {
            if (window.pageYOffset !== 0) {
                scrollCount = scrollCount + 1;
                scrollMargin = cosParameter - cosParameter * Math.cos(scrollCount * scrollStep);
                window.scrollTo(0, (scrollHeight - scrollMargin));
            } else {
                clearInterval(scrollAnimation);
            }
        }, 15);
        
        // Add click effect
        backToTop.style.transform = 'scale(0.95)';
        setTimeout(() => {
            backToTop.style.transform = '';
        }, 150);
    });
    
    function toggleBackToTop() {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
        ticking = false;
    }
}

// Professional Notification System
function initializeNotificationSystem() {
    // Add professional notification styles
    if (!document.querySelector('#notification-system-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-system-styles';
        styles.textContent = `
            .notification-container {
                position: fixed;
                top: 100px;
                right: 30px;
                z-index: 10000;
                pointer-events: none;
            }
            
            .notification {
                pointer-events: all;
                min-width: 350px;
                max-width: 500px;
                padding: 20px 25px;
                margin-bottom: 15px;
                background: var(--color-surface);
                border-radius: var(--radius-lg);
                box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
                border: 1px solid var(--color-border);
                display: flex;
                align-items: center;
                gap: 15px;
                font-family: inherit;
                font-weight: 500;
                animation: slideInRight 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                position: relative;
                overflow: hidden;
            }
            
            .notification::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                width: 4px;
                height: 100%;
                background: var(--notification-color, var(--color-primary));
            }
            
            .notification--success {
                --notification-color: var(--color-success);
            }
            
            .notification--error {
                --notification-color: var(--color-error);
            }
            
            .notification--info {
                --notification-color: var(--color-info);
            }
            
            .notification-icon {
                width: 24px;
                height: 24px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                background: rgba(var(--color-primary-rgb, 33, 128, 141), 0.1);
                color: var(--notification-color, var(--color-primary));
                flex-shrink: 0;
            }
            
            .notification-content {
                flex: 1;
                color: var(--color-text);
                line-height: 1.5;
            }
            
            .notification-close {
                background: none;
                border: none;
                color: var(--color-text-secondary);
                cursor: pointer;
                padding: 5px;
                border-radius: var(--radius-sm);
                transition: all var(--duration-fast) var(--ease-standard);
                flex-shrink: 0;
            }
            
            .notification-close:hover {
                color: var(--color-text);
                background: rgba(0, 0, 0, 0.05);
            }
            
            @keyframes slideInRight {
                from { 
                    transform: translateX(100%); 
                    opacity: 0; 
                }
                to { 
                    transform: translateX(0); 
                    opacity: 1; 
                }
            }
            
            @keyframes slideOutRight {
                to { 
                    transform: translateX(100%); 
                    opacity: 0; 
                }
            }
            
            @media (max-width: 768px) {
                .notification-container {
                    left: 20px;
                    right: 20px;
                    top: 90px;
                }
                
                .notification {
                    min-width: auto;
                }
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Create notification container
    let notificationContainer = document.querySelector('.notification-container');
    if (!notificationContainer) {
        notificationContainer = document.createElement('div');
        notificationContainer.className = 'notification-container';
        document.body.appendChild(notificationContainer);
    }
}

function showNotification(message, type = 'info', duration = 4000) {
    const container = document.querySelector('.notification-container');
    if (!container) {
        initializeNotificationSystem();
        return setTimeout(() => showNotification(message, type, duration), 100);
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    
    const icons = {
        success: 'fas fa-check',
        error: 'fas fa-exclamation-triangle',
        info: 'fas fa-info-circle'
    };
    
    notification.innerHTML = `
        <div class="notification-icon">
            <i class="${icons[type] || icons.info}"></i>
        </div>
        <div class="notification-content">${message}</div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    container.appendChild(notification);
    
    // Auto remove
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }
    }, duration);
    
    // Limit number of notifications
    const notifications = container.querySelectorAll('.notification');
    if (notifications.length > 3) {
        notifications[0].remove();
    }
}

// Performance Optimizations
function initializePerformanceOptimizations() {
    // Debounce resize events
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            handleResize();
        }, 250);
    });
    
    function handleResize() {
        // Update any size-dependent calculations
        if (window.innerWidth > 768) {
            const navMenu = document.getElementById('navMenu');
            const hamburger = document.getElementById('hamburger');
            
            if (navMenu) navMenu.classList.remove('active');
            if (hamburger) hamburger.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }
    
    // Optimize scroll performance
    let scrollTimer;
    window.addEventListener('scroll', function() {
        if (scrollTimer) {
            cancelAnimationFrame(scrollTimer);
        }
        
        scrollTimer = requestAnimationFrame(function() {
            // Batch DOM reads and writes
            const scrollY = window.pageYOffset;
            
            // Update scroll-based elements
            updateParallaxElements(scrollY);
        });
    });
    
    function updateParallaxElements(scrollY) {
        // Professional parallax effects
        const parallaxElements = document.querySelectorAll('.hero-bg-img');
        parallaxElements.forEach(element => {
            const speed = 0.3;
            const yPos = -(scrollY * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }
}

// Accessibility Features
function initializeAccessibilityFeatures() {
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        // Add visible focus for keyboard users
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
        
        // Escape key functionality
        if (e.key === 'Escape') {
            // Close mobile menu
            const hamburger = document.getElementById('hamburger');
            const navMenu = document.getElementById('navMenu');
            
            if (hamburger && hamburger.classList.contains('active')) {
                hamburger.classList.remove('active');
                if (navMenu) navMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
            
            // Close any notifications
            document.querySelectorAll('.notification').forEach(notification => {
                notification.remove();
            });
        }
    });
    
    // Remove keyboard navigation class on mouse use
    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });
}

// Professional Animation Initialization
function initializeProfessionalAnimations() {
    // Add professional entrance animations
    const heroElements = document.querySelectorAll(`
        .hero-badge, .hero-title, .hero-subtitle, 
        .hero-description, .hero-cta, .hero-social, .hero-stats
    `);
    
    heroElements.forEach((element, index) => {
        if (element) {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            
            setTimeout(() => {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, 200 + (index * 100));
        }
    });
}

// Error Handling
window.addEventListener('error', function(e) {
    console.warn('Portfolio error caught:', e.error);
    // Don't show error notifications to users for better UX
});

// Professional initialization complete
window.addEventListener('load', function() {
    // Add loaded class for CSS transitions
    document.body.classList.add('fully-loaded');
    
    // Professional completion notification (development only)
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        setTimeout(() => {
            console.log('%c🚀 Professional Portfolio Loaded Successfully!', 
                'color: #218381; font-size: 16px; font-weight: bold;');
        }, 1000);
    }
});