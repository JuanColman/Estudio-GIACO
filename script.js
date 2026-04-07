// =============================================
// ESTUDIO GIACO — Main Script
// =============================================

// --- WhatsApp Configuration ---
// ⚠️ Reemplazar con el número real (código de país + área + número, sin espacios ni guiones)
const WHATSAPP_NUMBER = '5492235000000'; // Ejemplo: +54 9 223 500-0000

function contactWhatsApp(message) {
    const encodedMsg = encodeURIComponent(message);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMsg}`;
    window.open(url, '_blank');
}


// --- Initialize on DOM Ready ---
document.addEventListener('DOMContentLoaded', () => {

    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }


    // =============================================
    // Scroll Reveal (IntersectionObserver)
    // =============================================
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                // Stagger siblings for grid items
                const parent = entry.target.parentElement;
                const siblings = parent.querySelectorAll('.reveal, .reveal-left, .reveal-right');
                
                if (siblings.length > 1) {
                    const index = Array.from(siblings).indexOf(entry.target);
                    entry.target.style.transitionDelay = `${index * 80}ms`;
                }

                // Small requestAnimationFrame for paint sync
                requestAnimationFrame(() => {
                    entry.target.classList.add('active');
                });

                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));


    // =============================================
    // Sticky Header
    // =============================================
    const header = document.getElementById('header');

    const handleScroll = () => {
        if (window.scrollY > 60) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // check on load


    // =============================================
    // Mobile Menu
    // =============================================
    const menuToggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');

    if (menuToggle && mobileNav) {
        menuToggle.addEventListener('click', () => {
            const isOpen = menuToggle.classList.contains('active');

            if (isOpen) {
                menuToggle.classList.remove('active');
                mobileNav.classList.remove('open');
                setTimeout(() => { mobileNav.style.display = 'none'; }, 300);
                document.body.style.overflow = '';
            } else {
                menuToggle.classList.add('active');
                mobileNav.style.display = 'block';
                // Force reflow before adding class for transition
                void mobileNav.offsetHeight;
                mobileNav.classList.add('open');
                document.body.style.overflow = 'hidden';
            }
        });

        // Close menu on link click
        mobileNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                mobileNav.classList.remove('open');
                setTimeout(() => { mobileNav.style.display = 'none'; }, 300);
                document.body.style.overflow = '';
            });
        });
    }


    // =============================================
    // Hero CTA Pulse
    // =============================================
    const heroCta = document.getElementById('hero-cta');
    if (heroCta) {
        setInterval(() => {
            heroCta.classList.add('pulse');
            setTimeout(() => heroCta.classList.remove('pulse'), 700);
        }, 4000);
    }


    // =============================================
    // Smooth Scroll for anchor links
    // =============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });


    // =============================================
    // Counter Animation for hero stats
    // =============================================
    const animateValue = (element, start, end, suffix, duration) => {
        let startTime = null;
        const step = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
            const current = Math.floor(eased * (end - start) + start);
            element.textContent = current + suffix;
            if (progress < 1) {
                requestAnimationFrame(step);
            }
        };
        requestAnimationFrame(step);
    };

    // Observe hero stats for counter animation
    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const numbers = statsSection.querySelectorAll('.hero-stat-number');
                    numbers.forEach(num => {
                        const text = num.textContent.trim();
                        if (text === '100%') {
                            animateValue(num, 0, 100, '%', 1500);
                        } else if (text === '24hs') {
                            animateValue(num, 0, 24, 'hs', 1200);
                        }
                        // emoji stat stays as is
                    });
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statsObserver.observe(statsSection);
    }

});
