document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll & Sticky Navigation Logic
    const nav = document.querySelector('.main-nav');
    const snapContainer = document.querySelector('.snap-container');
    const scrollElement = snapContainer || window;

    scrollElement.addEventListener('scroll', () => {
        const scrollPos = snapContainer ? snapContainer.scrollTop : window.scrollY;
        if (scrollPos > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    // 3. Scroll Reveal Animation for normal pages
    const revealElements = document.querySelectorAll('.reveal:not(.snap-section .reveal)');
    
    if(revealElements.length > 0) {
        const revealCallback = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        };

        const revealObserver = new IntersectionObserver(revealCallback, {
            threshold: 0.15,
            rootMargin: "0px 0px -50px 0px"
        });
        
        revealElements.forEach(el => revealObserver.observe(el));
    }

    // 4. Snap Section Observer (Dynamic Homepage)
    const snapSections = document.querySelectorAll('.snap-section');
    if(snapSections.length > 0) {
        const snapCallback = (entries) => {
            entries.forEach(entry => {
                if(entry.isIntersecting) {
                    // Add active class to trigger CSS animations inside the section
                    entry.target.classList.add('active');
                    
                    // Trigger counters if this section has them
                    const counters = entry.target.querySelectorAll('.counter-value');
                    if(counters.length > 0 && !entry.target.dataset.counted) {
                        entry.target.dataset.counted = 'true';
                        counters.forEach(counter => {
                            const target = +counter.getAttribute('data-target');
                            const duration = 2000; // 2 seconds
                            const increment = target / (duration / 16); // 60fps
                            let current = 0;
                            
                            const updateCounter = () => {
                                current += increment;
                                if(current < target) {
                                    counter.innerText = Math.ceil(current);
                                    requestAnimationFrame(updateCounter);
                                } else {
                                    counter.innerText = target;
                                }
                            };
                            
                            // slight delay to sync with CSS fade in
                            setTimeout(updateCounter, 500);
                        });
                    }
                } else {
                    // Optional: remove active class if you want animations to replay on scroll up
                    // entry.target.classList.remove('active');
                }
            });
        };

        const snapObserver = new IntersectionObserver(snapCallback, {
            threshold: 0.5 // Trigger when 50% of the section is visible
        });

        snapSections.forEach(section => snapObserver.observe(section));
    }

    // 5. 3D Hover Tilt Effect
    const tiltCards = document.querySelectorAll('.tilt-card');
    
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
            card.style.transition = 'transform 0.5s ease';
        });
        
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'none';
        });
    });

    // 6. Modal Logic for Team Page
    const modalBtns = document.querySelectorAll('.read-more-btn');
    const modals = document.querySelectorAll('.executive-modal');
    const closeBtns = document.querySelectorAll('.close-modal');

    modalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetId = e.target.getAttribute('data-target');
            const modal = document.getElementById(targetId);
            if(modal) {
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modals.forEach(modal => {
                modal.classList.remove('active');
            });
            document.body.style.overflow = '';
        });
    });

    window.addEventListener('click', (e) => {
        if(e.target.classList.contains('executive-modal')) {
            e.target.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    // 7. Hero Carousel Logic
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    const nextBtn = document.querySelector('.carousel-btn.next');
    const prevBtn = document.querySelector('.carousel-btn.prev');
    let currentSlide = 0;
    let slideInterval;

    if (slides.length > 0 && dots.length === slides.length) {
        const showSlide = (index) => {
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            slides[index].classList.add('active');
            dots[index].classList.add('active');
            currentSlide = index;
        };

        const nextSlide = () => {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        };

        const prevSlide = () => {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
        };

        const startSlider = () => {
            slideInterval = setInterval(nextSlide, 6000); // 6 seconds
        };

        const resetSlider = () => {
            clearInterval(slideInterval);
            startSlider();
        };

        if (nextBtn && prevBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                resetSlider();
            });

            prevBtn.addEventListener('click', () => {
                prevSlide();
                resetSlider();
            });
        }

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showSlide(index);
                resetSlider();
            });
        });

        startSlider(); // Initialize auto-play
    }

    // --- NEW ENHANCEMENTS ---

    // --- NEW ENHANCEMENTS ---    // Scroll-Triggered Animations [data-animate]
    const dataAnimateElements = document.querySelectorAll('[data-animate]');
    if (dataAnimateElements.length > 0) {
        const animateObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });
        
        dataAnimateElements.forEach(el => animateObserver.observe(el));
    }

    // Stats Bar Counters [data-count]
    const statItems = document.querySelectorAll('.stat-item');
    if (statItems.length > 0) {
        const statsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const numberEl = target.querySelector('.stat-number');
                    const targetCount = parseFloat(target.getAttribute('data-count'));
                    const suffix = target.getAttribute('data-suffix') || '';
                    let currentCount = 0;
                    const increment = targetCount / 50; // Adjust speed here

                    const updateCount = () => {
                        currentCount += increment;
                        if (currentCount < targetCount) {
                            numberEl.textContent = `${Math.ceil(currentCount)}${suffix}`;
                            requestAnimationFrame(updateCount);
                        } else {
                            numberEl.textContent = `${targetCount}${suffix}`;
                        }
                    };
                    updateCount();
                    observer.unobserve(target);
                }
            });
        }, { threshold: 0.5 });

        statItems.forEach(el => statsObserver.observe(el));
    }

    // Contact Form Feedback
    const contactForm = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');
    if (contactForm && feedback) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');
            const isValid = name && email && message && name.value.trim() && email.value.trim() && message.value.trim();

            if (!isValid) {
                feedback.style.display = 'block';
                feedback.style.color = '#ff6b6b';
                feedback.textContent = 'Please complete all required fields before sending.';
                return;
            }

            feedback.style.display = 'block';
            feedback.style.color = '#22c55e';
            feedback.textContent = 'Message sent successfully. We will get back to you shortly.';
            contactForm.reset();
        });
    }

    // End of logic
});
