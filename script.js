/* ==========================================================================
   Dappili Lakshmi Prasanna Portfolio - Dynamic Functionality (script.js)
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    /* ==========================================================
       1. Floating Navbar Scroll Styles
       ========================================================== */
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    /* ==========================================================
       2. Mobile Navigation Toggle
       ========================================================== */
    const menuBtn = document.getElementById('menu-btn');
    const navLinksMenu = document.getElementById('nav-links');
    const navLinks = document.querySelectorAll('.nav-link');
    if (menuBtn && navLinksMenu) {
        menuBtn.addEventListener('click', () => {
            navLinksMenu.classList.toggle('active');
            
            // Toggle hamburger icon animation/state
            const isOpened = navLinksMenu.classList.contains('active');
            menuBtn.innerHTML = isOpened ? `
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            ` : `
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="4" y1="12" x2="20" y2="12"></line>
                    <line x1="4" y1="6" x2="20" y2="6"></line>
                    <line x1="4" y1="18" x2="20" y2="18"></line>
                </svg>
            `;
        });
        // Close menu on click of nav items
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navLinksMenu.classList.remove('active');
                menuBtn.innerHTML = `
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="4" y1="12" x2="20" y2="12"></line>
                        <line x1="4" y1="6" x2="20" y2="6"></line>
                        <line x1="4" y1="18" x2="20" y2="18"></line>
                    </svg>
                `;
            });
        });
    }
    /* ==========================================================
       3. Dynamic Auto-Typing Text Effect
       ========================================================== */
    const roleTextElement = document.getElementById('role-text');
    const roles = [
        "Computer Science Student",
        "Python Programmer",
        "Web Developer Enthusiast",
        "Leader & Problem Solver"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    function typeEffect() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            // Subtract letters
            roleTextElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deletes faster
        } else {
            // Add letters
            roleTextElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120; // Natural typing speed
        }
        // State changes
        if (!isDeleting && charIndex === currentRole.length) {
            // Finished typing the entire word, pause
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // Deleted all characters, switch to next word
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // brief pause before next word
        }
        setTimeout(typeEffect, typingSpeed);
    }
    if (roleTextElement) {
        setTimeout(typeEffect, 1000);
    }
    /* ==========================================================
       4. Scroll-Spy (Auto-active Link on Scroll)
       ========================================================== */
    const sections = document.querySelectorAll('section');
    
    function scrollSpy() {
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    }
    window.addEventListener('scroll', scrollSpy);
    /* ==========================================================
       5. Scroll Reveal Animation (Intersection Observer)
       ========================================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                
                // If it's the about section, animate the soft skills bars!
                if (entry.target.id === 'about') {
                    animateSkillsBars();
                }
                
                observer.unobserve(entry.target); // Reveal once
            }
        });
    }, {
        threshold: 0.15
    });
    revealElements.forEach(el => revealObserver.observe(el));
    // Skill Bar filling helper
    function animateSkillsBars() {
        const progressBars = document.querySelectorAll('.skill-bar-inner');
        progressBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => {
                bar.style.width = width;
            }, 100);
        });
    }
    /* ==========================================================
       6. Back to Top Button Interaction
       ========================================================== */
    const scrollTopBtn = document.getElementById('scroll-top-btn');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    /* ==========================================================
       7. Glassmorphic Contact Form Client-side Validation & Mock Sending
       ========================================================== */
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const subjectInput = document.getElementById('form-subject');
    const messageInput = document.getElementById('form-message');
    const successAlert = document.getElementById('form-success');
    const submitBtn = document.getElementById('form-submit-btn');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isFormValid = true;
            // Name field validation
            if (!nameInput.value.trim()) {
                nameInput.classList.add('invalid');
                isFormValid = false;
            } else {
                nameInput.classList.remove('invalid');
            }
            // Email validation (regex checklist)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
                emailInput.classList.add('invalid');
                isFormValid = false;
            } else {
                emailInput.classList.remove('invalid');
            }
            // Subject validation
            if (!subjectInput.value.trim()) {
                subjectInput.classList.add('invalid');
                isFormValid = false;
            } else {
                subjectInput.classList.remove('invalid');
            }
            // Message validation
            if (!messageInput.value.trim()) {
                messageInput.classList.add('invalid');
                isFormValid = false;
            } else {
                messageInput.classList.remove('invalid');
            }
            // If form passes all inputs, trigger mock success states
            if (isFormValid) {
                // Lock button, show sending
                submitBtn.disabled = true;
                submitBtn.textContent = 'Sending...';
                setTimeout(() => {
                    // Show custom success banner
                    successAlert.style.display = 'flex';
                    
                    // Reset text form fields
                    contactForm.reset();
                    
                    // Restore button state after animation
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Send Message';
                    
                    // Hide success message after 5 seconds
                    setTimeout(() => {
                        successAlert.style.display = 'none';
                    }, 5000);
                }, 1500);
            }
        });
        // Realtime typing input validation listener resets
        const formInputs = [nameInput, emailInput, subjectInput, messageInput];
        formInputs.forEach(input => {
            input.addEventListener('input', () => {
                if (input.value.trim()) {
                    input.classList.remove('invalid');
                }
            });
        });
    }
});
