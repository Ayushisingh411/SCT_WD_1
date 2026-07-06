// ==========================================================================
// GLOBAL INITIALIZATION & HANDLERS
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    // Selectors
    const scrollProgress = document.getElementById('scrollProgress');
    const backToTop = document.getElementById('backToTop');
    const header = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Helper to convert HSL to comma-separated RGB string (for rgba transparency)
    const hslToRgbString = (h, s, l) => {
        let r, g, b;
        h = h / 360;
        if (s === 0) {
            r = g = b = l; // achromatic
        } else {
            const hue2rgb = (p, q, t) => {
                if (t < 0) t += 1;
                if (t > 1) t -= 1;
                if (t < 1/6) return p + (q - p) * 6 * t;
                if (t < 1/2) return q;
                if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
                return p;
            };
            const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
            const p = 2 * l - q;
            r = hue2rgb(p, q, h + 1/3);
            g = hue2rgb(p, q, h);
            b = hue2rgb(p, q, h - 1/3);
        }
        return `${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}`;
    };

    // 1. Scroll Handlers (Progress, Shrinking Header, Back to Top, Dynamic Color Shift)
    const handleScroll = () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        
        // Update CSS scroll progress variable
        document.documentElement.style.setProperty('--scroll-progress', `${scrollPercent}%`);
        
        // Dynamic Hue color cycling based on scroll position (cycles through full color wheel)
        const hue1 = (180 + (scrollPercent * 3.6)) % 360; // Cyan cycles through rainbow
        const hue2 = (270 + (scrollPercent * 3.6)) % 360; // Purple cycles through rainbow
        
        // Update global accent CSS variables dynamically
        document.documentElement.style.setProperty('--accent-cyan', `hsl(${hue1}, 100%, 50%)`);
        document.documentElement.style.setProperty('--accent-cyan-rgb', hslToRgbString(hue1, 1, 0.5));
        document.documentElement.style.setProperty('--accent-purple', `hsl(${hue2}, 100%, 50%)`);
        document.documentElement.style.setProperty('--accent-purple-rgb', hslToRgbString(hue2, 1, 0.5));
        
        // Navbar scroll effect
        if (scrollTop > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Show/hide Back to Top button
        if (scrollTop > 500) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    };
    
    // Back to Top click handler
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Initial scroll trigger
    handleScroll();

    // 2. Mobile Menu Navigation Trigger
    hamburger.addEventListener('click', () => {
        const expanded = hamburger.getAttribute('aria-expanded') === 'true';
        hamburger.setAttribute('aria-expanded', !expanded);
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu on clicking any navigation link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.setAttribute('aria-expanded', 'false');
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // 3. Active Link Highlight (Intersection Observer)
    const sections = document.querySelectorAll('section');
    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -50% 0px', // Trigger when section occupies center window area
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // 4. Mouse Glow & Parallax Cards Effect
    const mouseGlow = document.getElementById('mouseGlow');
    const heroSection = document.getElementById('hero');
    const heroGraphic = document.getElementById('heroGraphic');
    
    // Mouse Glow position tracker
    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;
    let isMoving = false;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        if (!isMoving) {
            isMoving = true;
            requestAnimationFrame(updateGlowPosition);
        }
        
        // Show mouse glow when inside viewport
        mouseGlow.style.opacity = '1';
    });
    
    document.addEventListener('mouseleave', () => {
        mouseGlow.style.opacity = '0';
    });
    
    function updateGlowPosition() {
        // Smooth interpolation (lerp) for cursor follow
        glowX += (mouseX - glowX) * 0.1;
        glowY += (mouseY - glowY) * 0.1;
        
        mouseGlow.style.left = `${glowX}px`;
        mouseGlow.style.top = `${glowY}px`;
        
        if (Math.abs(mouseX - glowX) > 0.1 || Math.abs(mouseY - glowY) > 0.1) {
            requestAnimationFrame(updateGlowPosition);
        } else {
            isMoving = false;
        }
    }
    
    // Parallax on hero graphic card elements
    if (heroSection && heroGraphic) {
        heroSection.addEventListener('mousemove', (e) => {
            const rect = heroSection.getBoundingClientRect();
            // Get mouse position relative to hero section bounds (-0.5 to 0.5)
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            
            // Rotate the graphic wrapper slightly
            const rotateX = -y * 15;
            const rotateY = x * 15;
            
            heroGraphic.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        // Reset transform on mouse leave
        heroSection.addEventListener('mouseleave', () => {
            heroGraphic.style.transform = `rotateX(0deg) rotateY(0deg)`;
        });
    }

    // 5. Features Card Mouse Glow Border Effect
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // 6. Services 3D Card Tilt Interaction
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            
            const tiltX = -y * 15; // Max tilt rotation angle
            const tiltY = x * 15;
            
            card.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-5px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0)';
        });
    });

    // 7. Animated Statistics Counters
    const statsSection = document.getElementById('statistics');
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;
    
    const countUp = (element) => {
        const target = +element.getAttribute('data-target');
        const suffix = element.getAttribute('data-suffix') || '';
        const duration = 2000; // 2 seconds animation duration
        const startTime = performance.now();
        
        const updateCount = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            // Ease out quad formula for smooth decelerating count
            const easedProgress = progress * (2 - progress);
            const value = Math.floor(easedProgress * target);
            
            element.textContent = value + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(updateCount);
            } else {
                element.textContent = target + suffix; // Ensure precise end value
            }
        };
        
        requestAnimationFrame(updateCount);
    };
    
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                statNumbers.forEach(num => countUp(num));
                statsObserver.unobserve(entry.target); // Trigger only once
            }
        });
    }, { threshold: 0.2 });
    
    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // 8. Testimonials Autoplay Slider
    const track = document.getElementById('testimonialTrack');
    const dots = document.querySelectorAll('.slider-dot');
    const cards = document.querySelectorAll('.testimonial-card');
    const slideCount = dots.length;
    let currentSlide = 0;
    let slideInterval = null;
    
    const updateSlider = (index) => {
        currentSlide = index;
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        dots.forEach((dot, idx) => {
            if (idx === currentSlide) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    };
    
    const startSlideShow = () => {
        stopSlideShow();
        slideInterval = setInterval(() => {
            let nextSlide = (currentSlide + 1) % slideCount;
            updateSlider(nextSlide);
        }, 5000);
    };
    
    const stopSlideShow = () => {
        if (slideInterval) {
            clearInterval(slideInterval);
        }
    };
    
    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
            updateSlider(idx);
            startSlideShow();
        });
    });
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', stopSlideShow);
        card.addEventListener('mouseleave', startSlideShow);
    });
    
    startSlideShow();

    // 9. FAQ Accordion Trigger
    const faqHeaders = document.querySelectorAll('.faq-header');
    faqHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const isExpanded = header.getAttribute('aria-expanded') === 'true';
            const bodyId = header.getAttribute('aria-controls');
            const body = document.getElementById(bodyId);
            
            // Close other FAQ items
            faqHeaders.forEach(otherHeader => {
                if (otherHeader !== header) {
                    otherHeader.setAttribute('aria-expanded', 'false');
                    const otherBodyId = otherHeader.getAttribute('aria-controls');
                    const otherBody = document.getElementById(otherBodyId);
                    if (otherBody) {
                        otherBody.style.height = '0';
                        otherBody.classList.remove('active');
                        otherBody.setAttribute('aria-hidden', 'true');
                    }
                }
            });
            
            // Toggle current FAQ
            if (isExpanded) {
                header.setAttribute('aria-expanded', 'false');
                body.style.height = '0';
                body.classList.remove('active');
                body.setAttribute('aria-hidden', 'true');
            } else {
                header.setAttribute('aria-expanded', 'true');
                body.style.height = `${body.scrollHeight}px`;
                body.classList.add('active');
                body.setAttribute('aria-hidden', 'false');
            }
        });
    });

    // 10. Contact Form Validation & Success Toast
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const messageInput = document.getElementById('contactMessage');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    const validateField = (input, condition) => {
        if (condition) {
            input.classList.remove('invalid');
            return true;
        } else {
            input.classList.add('invalid');
            return false;
        }
    };
    
    if (form && nameInput && emailInput && messageInput) {
        nameInput.addEventListener('input', () => validateField(nameInput, nameInput.value.trim() !== ''));
        emailInput.addEventListener('input', () => validateField(emailInput, emailRegex.test(emailInput.value.trim())));
        messageInput.addEventListener('input', () => validateField(messageInput, messageInput.value.trim() !== ''));
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const isNameValid = validateField(nameInput, nameInput.value.trim() !== '');
            const isEmailValid = validateField(emailInput, emailRegex.test(emailInput.value.trim()));
            const isMessageValid = validateField(messageInput, messageInput.value.trim() !== '');
            
            if (isNameValid && isEmailValid && isMessageValid) {
                showToast('Message sent successfully! We will get back to you shortly.');
                form.reset();
            }
        });
    }
    
    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast-notification';
        toast.setAttribute('role', 'status');
        toast.innerHTML = `
            <span class="toast-icon">✓</span>
            <span class="toast-message">${message}</span>
        `;
        
        document.body.appendChild(toast);
        setTimeout(() => toast.classList.add('show'), 50);
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 4000);
    }

    // 11. Newsletter Form Subscription
    const subscribeForm = document.getElementById('subscribeForm');
    if (subscribeForm) {
        subscribeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = subscribeForm.querySelector('.subscribe-input');
            if (input && input.value.trim() !== '') {
                showToast('Thank you for subscribing to our newsletter!');
                subscribeForm.reset();
            }
        });
    }

    // 12. Intersection Observer for Scroll Reveals
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const revealObserverOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, revealObserverOptions);
    
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });
});
