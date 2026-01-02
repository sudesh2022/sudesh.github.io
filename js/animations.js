// ===================================
// Scroll Animations
// Simple AOS (Animate On Scroll) Implementation
// ===================================

(function() {
    'use strict';
    
    // Configuration
    const config = {
        offset: 100,
        duration: 600,
        easing: 'ease',
        once: true,
        mirror: false
    };
    
    // Store animated elements
    let animatedElements = [];
    
    // ===================================
    // Initialize AOS
    // ===================================
    
    function init() {
        // Get all elements with data-aos attribute
        const elements = document.querySelectorAll('[data-aos]');
        
        elements.forEach(element => {
            const animation = element.getAttribute('data-aos');
            const delay = element.getAttribute('data-aos-delay') || 0;
            const duration = element.getAttribute('data-aos-duration') || config.duration;
            
            animatedElements.push({
                element: element,
                animation: animation,
                delay: parseInt(delay),
                duration: parseInt(duration),
                animated: false
            });
            
            // Set initial state
            element.style.opacity = '0';
            element.style.transition = `opacity ${duration}ms ${config.easing}, transform ${duration}ms ${config.easing}`;
            element.style.transitionDelay = `${delay}ms`;
        });
        
        // Check on scroll
        window.addEventListener('scroll', throttle(checkElements, 100));
        
        // Check on load
        checkElements();
    }
    
    // ===================================
    // Check if elements are in viewport
    // ===================================
    
    function checkElements() {
        animatedElements.forEach(item => {
            if (!item.animated || !config.once) {
                if (isElementInViewport(item.element)) {
                    animateElement(item);
                } else if (config.mirror && item.animated) {
                    resetElement(item);
                }
            }
        });
    }
    
    // ===================================
    // Check if element is in viewport
    // ===================================
    
    function isElementInViewport(element) {
        const rect = element.getBoundingClientRect();
        const windowHeight = window.innerHeight || document.documentElement.clientHeight;
        
        return (
            rect.top <= windowHeight - config.offset &&
            rect.bottom >= 0
        );
    }
    
    // ===================================
    // Animate element
    // ===================================
    
    function animateElement(item) {
        const element = item.element;
        
        // Add animated class
        element.classList.add('aos-animate');
        
        // Set opacity
        element.style.opacity = '1';
        
        // Apply animation based on type
        switch(item.animation) {
            case 'fade-up':
                element.style.transform = 'translateY(0)';
                break;
            case 'fade-down':
                element.style.transform = 'translateY(0)';
                break;
            case 'fade-left':
                element.style.transform = 'translateX(0)';
                break;
            case 'fade-right':
                element.style.transform = 'translateX(0)';
                break;
            case 'fade':
                // Just fade in, no transform
                break;
            case 'zoom-in':
                element.style.transform = 'scale(1)';
                break;
            case 'zoom-out':
                element.style.transform = 'scale(1)';
                break;
            case 'flip-left':
                element.style.transform = 'perspective(1000px) rotateY(0)';
                break;
            case 'flip-right':
                element.style.transform = 'perspective(1000px) rotateY(0)';
                break;
            default:
                element.style.transform = 'translateY(0)';
        }
        
        item.animated = true;
    }
    
    // ===================================
    // Reset element (for mirror mode)
    // ===================================
    
    function resetElement(item) {
        const element = item.element;
        
        element.classList.remove('aos-animate');
        element.style.opacity = '0';
        
        // Reset transform based on animation type
        switch(item.animation) {
            case 'fade-up':
                element.style.transform = 'translateY(30px)';
                break;
            case 'fade-down':
                element.style.transform = 'translateY(-30px)';
                break;
            case 'fade-left':
                element.style.transform = 'translateX(30px)';
                break;
            case 'fade-right':
                element.style.transform = 'translateX(-30px)';
                break;
            case 'zoom-in':
                element.style.transform = 'scale(0.9)';
                break;
            case 'zoom-out':
                element.style.transform = 'scale(1.1)';
                break;
            case 'flip-left':
                element.style.transform = 'perspective(1000px) rotateY(-90deg)';
                break;
            case 'flip-right':
                element.style.transform = 'perspective(1000px) rotateY(90deg)';
                break;
        }
        
        item.animated = false;
    }
    
    // ===================================
    // Throttle function
    // ===================================
    
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
    
    // ===================================
    // Parallax Effect for Hero Section
    // ===================================
    
    function initParallax() {
        const hero = document.querySelector('.hero');
        
        if (hero) {
            window.addEventListener('scroll', throttle(() => {
                const scrolled = window.pageYOffset;
                const parallaxSpeed = 0.5;
                
                if (scrolled < window.innerHeight) {
                    hero.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
                    hero.style.opacity = 1 - (scrolled / window.innerHeight);
                }
            }, 10));
        }
    }
    
    // ===================================
    // Stagger Animation for Lists
    // ===================================
    
    function initStaggerAnimation() {
        const staggerContainers = document.querySelectorAll('[data-aos-stagger]');
        
        staggerContainers.forEach(container => {
            const children = container.children;
            const staggerDelay = parseInt(container.getAttribute('data-aos-stagger')) || 100;
            
            Array.from(children).forEach((child, index) => {
                if (!child.hasAttribute('data-aos-delay')) {
                    child.setAttribute('data-aos-delay', index * staggerDelay);
                }
            });
        });
    }
    
    // ===================================
    // Mouse Move Parallax Effect
    // ===================================
    
    function initMouseParallax() {
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        
        if (parallaxElements.length > 0) {
            document.addEventListener('mousemove', throttle((e) => {
                const mouseX = e.clientX / window.innerWidth - 0.5;
                const mouseY = e.clientY / window.innerHeight - 0.5;
                
                parallaxElements.forEach(element => {
                    const speed = parseFloat(element.getAttribute('data-parallax')) || 1;
                    const x = mouseX * speed * 20;
                    const y = mouseY * speed * 20;
                    
                    element.style.transform = `translate(${x}px, ${y}px)`;
                });
            }, 50));
        }
    }
    
    // ===================================
    // Reveal Text Animation
    // ===================================
    
    function initTextReveal() {
        const textElements = document.querySelectorAll('[data-text-reveal]');
        
        textElements.forEach(element => {
            const text = element.textContent;
            element.textContent = '';
            element.style.opacity = '1';
            
            const words = text.split(' ');
            words.forEach((word, index) => {
                const span = document.createElement('span');
                span.textContent = word + ' ';
                span.style.opacity = '0';
                span.style.display = 'inline-block';
                span.style.transform = 'translateY(20px)';
                span.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                span.style.transitionDelay = `${index * 0.05}s`;
                element.appendChild(span);
            });
            
            // Trigger animation when in viewport
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const spans = entry.target.querySelectorAll('span');
                        spans.forEach(span => {
                            span.style.opacity = '1';
                            span.style.transform = 'translateY(0)';
                        });
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(element);
        });
    }
    
    // ===================================
    // Number Counter Animation
    // ===================================
    
    function initCounterAnimation() {
        const counters = document.querySelectorAll('[data-counter]');
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-counter'));
            const duration = parseInt(counter.getAttribute('data-counter-duration')) || 2000;
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                        entry.target.classList.add('counted');
                        animateCounter(entry.target, target, duration);
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(counter);
        });
    }
    
    function animateCounter(element, target, duration) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        const suffix = element.getAttribute('data-counter-suffix') || '';
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target + suffix;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + suffix;
            }
        }, 16);
    }
    
    // ===================================
    // Progress Bar Animation
    // ===================================
    
    function initProgressBars() {
        const progressBars = document.querySelectorAll('[data-progress]');
        
        progressBars.forEach(bar => {
            const progress = parseInt(bar.getAttribute('data-progress'));
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                        entry.target.classList.add('animated');
                        entry.target.style.width = progress + '%';
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(bar);
        });
    }
    
    // ===================================
    // Initialize all animations
    // ===================================
    
    function initAll() {
        init();
        initStaggerAnimation();
        // initParallax(); // Uncomment if you want parallax effect
        // initMouseParallax(); // Uncomment if you want mouse parallax
        // initTextReveal(); // Uncomment if you want text reveal
        initCounterAnimation();
        initProgressBars();
    }
    
    // ===================================
    // Start when DOM is ready
    // ===================================
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAll);
    } else {
        initAll();
    }
    
    // ===================================
    // Refresh on window resize
    // ===================================
    
    window.addEventListener('resize', throttle(() => {
        checkElements();
    }, 200));
    
    // ===================================
    // Public API
    // ===================================
    
    window.AOS = {
        init: initAll,
        refresh: checkElements
    };
    
})();

// ===================================
// Additional Animation Utilities
// ===================================

// Smooth reveal on page load
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Add entrance animation to hero section
document.addEventListener('DOMContentLoaded', () => {
    const heroContent = document.querySelector('.hero-content');
    
    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateY(30px)';
        heroContent.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        setTimeout(() => {
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 300);
    }
});

// Made with Bob
