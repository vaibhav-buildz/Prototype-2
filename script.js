document.addEventListener('DOMContentLoaded', () => {

    // 1. Hero Entrance Stagger
    const heroWords = document.querySelectorAll('.hero-title .word');
    heroWords.forEach((word, index) => {
        setTimeout(() => {
            word.classList.add('is-visible');
        }, 100 + (index * 80)); // 80ms stagger per word
    });

    // 2. Marquee Duplication for infinite loop
    const marqueeTrack = document.querySelector('.marquee-track');
    const marqueeContent = document.querySelector('.marquee-content');
    if (marqueeTrack && marqueeContent) {
        const clone = marqueeContent.cloneNode(true);
        marqueeTrack.appendChild(clone);
    }

    // 3. Scroll Watcher for Navbar
    const scrollWatcher = document.querySelector('[data-scroll-watcher]');
    const navbar = document.getElementById('navbar');
    if (scrollWatcher && navbar) {
        const navObserver = new IntersectionObserver((entries) => {
            if (!entries[0].isIntersecting) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }, { rootMargin: '0px 0px 0px 0px' });
        navObserver.observe(scrollWatcher);
    }

    // 4. Section Intersection Observers
    const observerOptions = { root: null, rootMargin: '0px', threshold: 0.15 };
    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: stop observing once visible
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    // Standard fade sections
    document.querySelectorAll('.fade-in-section, .slide-in-right').forEach(el => {
        sectionObserver.observe(el);
    });

    // Stagger pillars observer
    const pillarObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            const pillars = entries[0].target.querySelectorAll('.stagger-pillar');
            pillars.forEach((pillar, index) => {
                setTimeout(() => {
                    pillar.classList.add('is-visible');
                }, index * 100);
            });
            pillarObserver.disconnect();
        }
    }, { threshold: 0.2 });
    
    const pillarsGrid = document.querySelector('.pillars-grid');
    if (pillarsGrid) pillarObserver.observe(pillarsGrid);

    // 5. Mobile overlay
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileOverlay = document.getElementById('mobile-overlay');
    if (mobileToggle && mobileOverlay) {
        mobileToggle.addEventListener('click', () => {
            document.body.classList.toggle('menu-open');
            mobileOverlay.classList.toggle('open');
            document.body.style.overflow = mobileOverlay.classList.contains('open') ? 'hidden' : '';
        });
        mobileOverlay.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                document.body.classList.remove('menu-open');
                mobileOverlay.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    // 6. Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const offsetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - 75;
                window.scrollTo({ top: offsetPosition, behavior: "smooth" });
            }
        });
    });

    // 7. Newsletter Submission
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterContainer = document.getElementById('newsletter-form-container');
    if (newsletterForm && newsletterContainer) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            newsletterContainer.innerHTML = '<div class="success-msg">You\'re in. We\'ll be in touch. ⚡</div>';
        });
    }

    // 8. Custom Interactions (Cursor & Kinetic Scroll)
    const cursorGlow = document.getElementById('cursor-glow');
    if (cursorGlow) {
        document.addEventListener('mousemove', (e) => {
            requestAnimationFrame(() => {
                cursorGlow.style.left = e.clientX + 'px';
                cursorGlow.style.top = e.clientY + 'px';
            });
        });
    }

    const kineticText = document.getElementById('kinetic-text');
    if (kineticText) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            requestAnimationFrame(() => {
                kineticText.style.transform = `translateY(-50%) translateX(${-scrolled * 0.15}px)`;
            });
        });
    }

    // 9. Canvas Background Particles
    initCanvasParticles();
});

function initCanvasParticles() {
    const canvas = document.getElementById('hero-particles');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    
    function resize() {
        width = canvas.parentElement.clientWidth;
        height = canvas.parentElement.clientHeight;
        canvas.width = width;
        canvas.height = height;
    }
    
    window.addEventListener('resize', resize);
    resize();
    
    const numParticles = Math.min(Math.floor((width * height) / 11000), 120);

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.radius = Math.random() * 1.5 + 0.5;
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            
            if (this.x < 0 || this.x > width) this.vx = -this.vx;
            if (this.y < 0 || this.y > height) this.vy = -this.vy;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(249, 115, 22, 0.2)';
            ctx.fill();
        }
    }
    
    for (let i = 0; i < numParticles; i++) {
        particles.push(new Particle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
            
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 150) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    const opacity = (1 - (dist / 150)) * 0.15;
                    ctx.strokeStyle = `rgba(249, 115, 22, ${opacity})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }
    
    animate();
}
