// ==========================================
// GivebackForAnimals - JavaScript
// Interactive functionality and animations
// ==========================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {

    // ==========================================
    // MOBILE MENU TOGGLE
    // ==========================================
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', function () {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // ==========================================
    // SMOOTH SCROLL
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ==========================================
    // HEADER SCROLL EFFECT
    // ==========================================
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', function () {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // ==========================================
    // STATISTICS COUNTER ANIMATION
    // ==========================================
    const statNumbers = document.querySelectorAll('.stat-number');
    let hasAnimated = false;

    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60 FPS
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                element.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target.toLocaleString();
            }
        };

        updateCounter();
    }

    // Intersection Observer for stats
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                statNumbers.forEach(stat => {
                    animateCounter(stat);
                });
            }
        });
    }, { threshold: 0.5 });

    const impactSection = document.querySelector('.impact');
    if (impactSection) {
        statsObserver.observe(impactSection);
    }

    // ==========================================
    // SCROLL REVEAL ANIMATIONS
    // ==========================================
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });



    // ==========================================
    // NEWSLETTER FORM
    // ==========================================
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            alert(`Thank you for subscribing! We'll send updates to ${email}`);
            this.reset();
        });
    }

    // ==========================================
    // PARALLAX EFFECT FOR HERO
    // ==========================================
    const heroBackground = document.querySelector('.hero-background');

    if (heroBackground) {
        window.addEventListener('scroll', function () {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.5;
            if (heroBackground) {
                heroBackground.style.transform = `translate3d(0, ${rate}px, 0)`;
            }
        });
    }

    // ==========================================
    // LAZY LOADING IMAGES
    // ==========================================
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));

    // ==========================================
    // ADD TO PAGE ANIMATIONS
    // ==========================================
    // Add fade-in-up to main sections
    const sections = document.querySelectorAll('.section');
    sections.forEach((section, index) => {
        section.style.animationDelay = `${index * 0.1}s`;
    });

    // ==========================================
    // ACCESSIBILITY ENHANCEMENTS
    // ==========================================
    // Add keyboard navigation for amount options
    amountOptions.forEach(option => {
        option.setAttribute('tabindex', '0');
        option.setAttribute('role', 'button');

        option.addEventListener('keypress', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    // Add aria-labels to social links
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach((link, index) => {
        const platforms = ['Facebook', 'Twitter', 'Instagram', 'YouTube'];
        if (!link.hasAttribute('aria-label')) {
            link.setAttribute('aria-label', platforms[index] || 'Social media');
        }
    });

    console.log('🐾 GivebackForAnimals website loaded successfully!');
});

// ==========================================
// COPY SOLANA ADDRESS FUNCTION
// ==========================================
// ==========================================
// COPY CRYPTO ADDRESS FUNCTION
// ==========================================
function copyAddress(currency) {
    let inputId;
    switch (currency) {
        case 'eth':
            inputId = 'eth-address';
            break;
        case 'btc':
            inputId = 'btc-address';
            break;
        case 'bnb':
            inputId = 'bnb-address';
            break;
        case 'sol':
            inputId = 'sol-address';
            break;
        default:
            // Fallback for older calls if any
            inputId = 'solana-address';
    }

    const addressInput = document.getElementById(inputId);
    if (!addressInput) return;

    // Select the text
    addressInput.select();
    addressInput.setSelectionRange(0, 99999); // For mobile devices

    // Copy to clipboard
    navigator.clipboard.writeText(addressInput.value).then(function () {
        // Show success feedback
        const copyBtn = event.currentTarget || event.target;
        const originalText = copyBtn.innerHTML;

        copyBtn.innerHTML = '✓ Copied';
        copyBtn.style.background = '#2d7a4e';
        copyBtn.style.borderColor = '#2d7a4e';

        // Reset button after 2 seconds
        setTimeout(function () {
            copyBtn.innerHTML = originalText;
            copyBtn.style.background = '';
            copyBtn.style.borderColor = '';
        }, 2000);
    }).catch(function (err) {
        console.error('Could not copy text: ', err);
        // Fallback
        document.execCommand('copy');
        alert('Address copied to clipboard!');
    });
}

// ==========================================
// PERFORMANCE OPTIMIZATION
// ==========================================
// Debounce function for scroll events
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

// Apply debounce to scroll-heavy functions
const debouncedScroll = debounce(function () {
    // Any scroll-based logic that doesn't need to run on every scroll event
}, 100);

window.addEventListener('scroll', debouncedScroll);
