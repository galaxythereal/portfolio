// ===== ADVANCED ANIMATIONS =====

class AnimationsManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupGSAPAnimations();
        this.setupScrollAnimations();
        this.setupHoverEffects();
        this.setupMorphingAnimations();
        this.setupTextAnimations();
        this.setupLoadingAnimations();
    }

    setupGSAPAnimations() {
        if (typeof gsap === 'undefined') return;

        // Register GSAP plugins
        gsap.registerPlugin(ScrollTrigger);

        // Master timeline for page load
        const masterTL = gsap.timeline();

        // Navbar animation
        masterTL.from('.navbar', {
            y: -100,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });

        // Hero section complex animation
        const heroTL = gsap.timeline();
        
        heroTL.from('.hero-greeting', {
            opacity: 0,
            y: 50,
            duration: 0.8,
            ease: 'power2.out'
        })
        .from('.title-main', {
            opacity: 0,
            y: 100,
            rotationX: -90,
            transformOrigin: '50% 50% -100px',
            duration: 1.2,
            ease: 'power3.out'
        }, '-=0.3')
        .from('.title-last', {
            opacity: 0,
            scale: 0,
            rotation: 180,
            duration: 1,
            ease: 'back.out(1.7)'
        }, '-=0.6')
        .from('.typewriter', {
            width: 0,
            duration: 0.8,
            ease: 'power2.inOut'
        }, '-=0.3')
        .from('.hero-badges .badge', {
            opacity: 0,
            y: 30,
            rotation: 360,
            duration: 0.6,
            stagger: 0.1,
            ease: 'back.out(1.7)'
        }, '-=0.4')
        .from('.hero-description', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: 'power2.out'
        }, '-=0.2')
        .from('.hero-stats .stat-item', {
            opacity: 0,
            scale: 0,
            rotation: 180,
            duration: 0.6,
            stagger: 0.1,
            ease: 'back.out(1.7)'
        }, '-=0.3')
        .from('.hero-cta .cta-button', {
            opacity: 0,
            y: 50,
            scale: 0.8,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power3.out'
        }, '-=0.2');

        // Profile image complex animation
        const profileTL = gsap.timeline();
        
        profileTL.from('.profile-image-wrapper', {
            scale: 0,
            rotation: 360,
            duration: 1.5,
            ease: 'back.out(1.7)'
        })
        .from('.profile-rings .ring', {
            scale: 0,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out'
        }, '-=1')
        .from('.floating-card', {
            opacity: 0,
            scale: 0,
            rotation: 360,
            duration: 0.8,
            stagger: 0.1,
            ease: 'back.out(1.7)'
        }, '-=0.5')
        .from('.tech-orbits .orbit', {
            scale: 0,
            opacity: 0,
            duration: 1.5,
            stagger: 0.3,
            ease: 'power3.out'
        }, '-=0.8');

        // Add to master timeline
        masterTL.add(heroTL, '-=0.5')
                .add(profileTL, '-=1.5');

        // Scroll-triggered animations
        this.setupScrollTriggerAnimations();
    }

    setupScrollTriggerAnimations() {
        if (typeof ScrollTrigger === 'undefined') return;

        // Section headers animation
        gsap.utils.toArray('.section-header').forEach(header => {
            gsap.from(header.children, {
                opacity: 0,
                y: 50,
                duration: 1,
                stagger: 0.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: header,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            });
        });

        // Expertise cards with complex animations
        gsap.utils.toArray('.expertise-card').forEach((card, i) => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: card,
                    start: 'top 85%',
                    end: 'bottom 15%',
                    toggleActions: 'play none none reverse'
                }
            });

            tl.from(card, {
                opacity: 0,
                y: 100,
                rotationY: 90,
                transformOrigin: 'center center',
                duration: 1,
                ease: 'power3.out'
            })
            .from(card.querySelector('.card-icon'), {
                scale: 0,
                rotation: 360,
                duration: 0.8,
                ease: 'back.out(1.7)'
            }, '-=0.5')
            .from(card.querySelectorAll('.tech-tag'), {
                opacity: 0,
                scale: 0,
                duration: 0.4,
                stagger: 0.05,
                ease: 'back.out(1.7)'
            }, '-=0.3');
        });

        // Project cards with stagger and complex effects
        gsap.utils.toArray('.project-card').forEach((card, i) => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: card,
                    start: 'top 90%',
                    end: 'bottom 10%',
                    toggleActions: 'play none none reverse'
                }
            });

            tl.from(card, {
                opacity: 0,
                y: 80,
                scale: 0.8,
                rotationX: 45,
                transformOrigin: 'center bottom',
                duration: 1,
                ease: 'power3.out'
            })
            .from(card.querySelector('.project-image'), {
                scale: 1.2,
                duration: 1.5,
                ease: 'power2.out'
            }, '-=1')
            .from(card.querySelectorAll('.metric'), {
                opacity: 0,
                x: -50,
                duration: 0.6,
                stagger: 0.1,
                ease: 'power2.out'
            }, '-=0.5');
        });

        // Achievement cards with morphing effect
        gsap.utils.toArray('.achievement-card').forEach((card, i) => {
            gsap.from(card, {
                opacity: 0,
                scale: 0,
                rotation: 180,
                transformOrigin: 'center center',
                duration: 1,
                delay: i * 0.1,
                ease: 'back.out(1.7)',
                scrollTrigger: {
                    trigger: card,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            });
        });

        // Timeline items with cascade effect
        gsap.utils.toArray('.timeline-item').forEach((item, i) => {
            gsap.from(item, {
                opacity: 0,
                x: i % 2 === 0 ? -100 : 100,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: item,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            });
        });

        // Contact form animation
        gsap.from('.contact-form .form-group', {
            opacity: 0,
            y: 30,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: '.contact-form',
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            }
        });

        // Footer animation
        gsap.from('.footer-content > *', {
            opacity: 0,
            y: 50,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.footer',
                start: 'top 90%',
                toggleActions: 'play none none reverse'
            }
        });
    }

    setupScrollAnimations() {
        // Parallax scrolling effects
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.parallax || 0.5;
            
            gsap.to(element, {
                yPercent: -50 * speed,
                ease: 'none',
                scrollTrigger: {
                    trigger: element,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true
                }
            });
        });

        // Smooth reveal animations
        const revealElements = document.querySelectorAll('[data-reveal]');
        
        revealElements.forEach(element => {
            const direction = element.dataset.reveal || 'up';
            let animationProps = {};

            switch (direction) {
                case 'up':
                    animationProps = { y: 50, opacity: 0 };
                    break;
                case 'down':
                    animationProps = { y: -50, opacity: 0 };
                    break;
                case 'left':
                    animationProps = { x: 50, opacity: 0 };
                    break;
                case 'right':
                    animationProps = { x: -50, opacity: 0 };
                    break;
                case 'scale':
                    animationProps = { scale: 0.8, opacity: 0 };
                    break;
            }

            gsap.from(element, {
                ...animationProps,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: element,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            });
        });

        // Progress bars animation
        const progressBars = document.querySelectorAll('.progress-fill');
        
        progressBars.forEach(bar => {
            const width = bar.style.width || '0%';
            bar.style.width = '0%';
            
            gsap.to(bar, {
                width: width,
                duration: 2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: bar,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            });
        });
    }

    setupHoverEffects() {
        // Enhanced button hover effects
        const buttons = document.querySelectorAll('.cta-button, .filter-btn, .submit-btn');
        
        buttons.forEach(button => {
            button.addEventListener('mouseenter', () => {
                gsap.to(button, {
                    scale: 1.05,
                    y: -2,
                    duration: 0.3,
                    ease: 'power2.out'
                });

                // Ripple effect
                this.createButtonRipple(button);
            });

            button.addEventListener('mouseleave', () => {
                gsap.to(button, {
                    scale: 1,
                    y: 0,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            });

            button.addEventListener('click', (e) => {
                this.createClickEffect(e.target, e.clientX, e.clientY);
            });
        });

        // Card hover effects
        const cards = document.querySelectorAll('.project-card, .expertise-card, .achievement-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                gsap.to(card, {
                    y: -10,
                    scale: 1.02,
                    rotationY: 2,
                    duration: 0.4,
                    ease: 'power2.out'
                });

                // Animate card elements
                const cardIcon = card.querySelector('.card-icon, .achievement-icon');
                if (cardIcon) {
                    gsap.to(cardIcon, {
                        rotation: 360,
                        scale: 1.1,
                        duration: 0.6,
                        ease: 'power2.out'
                    });
                }

                const techTags = card.querySelectorAll('.tech-tag');
                if (techTags.length) {
                    gsap.to(techTags, {
                        y: -2,
                        duration: 0.3,
                        stagger: 0.05,
                        ease: 'power2.out'
                    });
                }
            });

            card.addEventListener('mouseleave', () => {
                gsap.to(card, {
                    y: 0,
                    scale: 1,
                    rotationY: 0,
                    duration: 0.4,
                    ease: 'power2.out'
                });

                const cardIcon = card.querySelector('.card-icon, .achievement-icon');
                if (cardIcon) {
                    gsap.to(cardIcon, {
                        rotation: 0,
                        scale: 1,
                        duration: 0.6,
                        ease: 'power2.out'
                    });
                }

                const techTags = card.querySelectorAll('.tech-tag');
                if (techTags.length) {
                    gsap.to(techTags, {
                        y: 0,
                        duration: 0.3,
                        stagger: 0.05,
                        ease: 'power2.out'
                    });
                }
            });
        });

        // Navigation links hover effect
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.addEventListener('mouseenter', () => {
                gsap.to(link.querySelector('.nav-icon'), {
                    rotation: 360,
                    scale: 1.2,
                    duration: 0.4,
                    ease: 'back.out(1.7)'
                });
            });

            link.addEventListener('mouseleave', () => {
                gsap.to(link.querySelector('.nav-icon'), {
                    rotation: 0,
                    scale: 1,
                    duration: 0.4,
                    ease: 'back.out(1.7)'
                });
            });
        });

        // Social links hover effect
        const socialLinks = document.querySelectorAll('.social-link');
        
        socialLinks.forEach(link => {
            link.addEventListener('mouseenter', () => {
                gsap.to(link, {
                    scale: 1.2,
                    rotation: 15,
                    duration: 0.3,
                    ease: 'back.out(1.7)'
                });
            });

            link.addEventListener('mouseleave', () => {
                gsap.to(link, {
                    scale: 1,
                    rotation: 0,
                    duration: 0.3,
                    ease: 'back.out(1.7)'
                });
            });
        });
    }

    setupMorphingAnimations() {
        // Morphing shapes animation
        const shapes = document.querySelectorAll('.shape');
        
        shapes.forEach((shape, i) => {
            gsap.to(shape, {
                morphSVG: this.getRandomMorphTarget(),
                duration: 4 + i,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
            });
        });

        // Profile rings morphing
        const rings = document.querySelectorAll('.profile-rings .ring');
        
        rings.forEach((ring, i) => {
            gsap.to(ring, {
                rotation: 360,
                duration: 20 + i * 5,
                repeat: -1,
                ease: 'none'
            });

            // Scale pulsing effect
            gsap.to(ring, {
                scale: 1.1,
                duration: 3 + i,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
            });
        });

        // Floating elements continuous animation
        const floatingElements = document.querySelectorAll('.floating-card');
        
        floatingElements.forEach((element, i) => {
            // Floating motion
            gsap.to(element, {
                y: '+=20',
                duration: 2 + i * 0.3,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
            });

            // Rotation
            gsap.to(element, {
                rotation: 360,
                duration: 10 + i * 2,
                repeat: -1,
                ease: 'none'
            });

            // Scale breathing effect
            gsap.to(element, {
                scale: 1.1,
                duration: 1.5 + i * 0.2,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
            });
        });
    }

    setupTextAnimations() {
        // Animated text effects
        const animatedTexts = document.querySelectorAll('[data-text-animation]');
        
        animatedTexts.forEach(text => {
            const animation = text.dataset.textAnimation;
            
            switch (animation) {
                case 'typewriter':
                    this.typewriterEffect(text);
                    break;
                case 'fade-in-words':
                    this.fadeInWords(text);
                    break;
                case 'slide-in-chars':
                    this.slideInChars(text);
                    break;
                case 'glitch':
                    this.glitchEffect(text);
                    break;
            }
        });

        // Counter animations with easing
        const counters = document.querySelectorAll('[data-counter]');
        
        counters.forEach(counter => {
            const target = parseInt(counter.dataset.counter);
            const suffix = counter.dataset.suffix || '';
            
            gsap.to(counter, {
                innerHTML: target,
                duration: 2,
                ease: 'power2.out',
                snap: { innerHTML: 1 },
                onUpdate: function() {
                    counter.innerHTML = Math.ceil(counter.innerHTML) + suffix;
                },
                scrollTrigger: {
                    trigger: counter,
                    start: 'top 80%',
                    toggleActions: 'play none none reset'
                }
            });
        });
    }

    setupLoadingAnimations() {
        // Enhanced loading screen animations
        const loadingTL = gsap.timeline();
        
        loadingTL.from('.neural-network .node', {
            scale: 0,
            opacity: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: 'back.out(1.7)'
        })
        .to('.neural-network .node', {
            scale: 1.2,
            duration: 0.8,
            repeat: -1,
            yoyo: true,
            stagger: 0.1,
            ease: 'sine.inOut'
        })
        .from('.loading-name', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: 'power3.out'
        }, '-=1')
        .from('.loading-title', {
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out'
        }, '-=0.3');

        // Progress bar animation
        const progressBar = document.querySelector('.progress-fill');
        if (progressBar) {
            gsap.to(progressBar, {
                width: '100%',
                duration: 3,
                ease: 'power2.inOut'
            });
        }
    }

    // Utility methods for text animations
    typewriterEffect(element) {
        const text = element.textContent;
        element.textContent = '';
        
        gsap.to(element, {
            duration: text.length * 0.05,
            ease: 'none',
            onUpdate: function() {
                const progress = this.progress();
                const currentLength = Math.floor(progress * text.length);
                element.textContent = text.substring(0, currentLength);
            }
        });
    }

    fadeInWords(element) {
        const text = element.textContent;
        const words = text.split(' ');
        element.innerHTML = words.map(word => `<span class="word">${word}</span>`).join(' ');
        
        gsap.from(element.querySelectorAll('.word'), {
            opacity: 0,
            y: 20,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out'
        });
    }

    slideInChars(element) {
        const text = element.textContent;
        const chars = text.split('');
        element.innerHTML = chars.map(char => `<span class="char">${char === ' ' ? '&nbsp;' : char}</span>`).join('');
        
        gsap.from(element.querySelectorAll('.char'), {
            opacity: 0,
            x: -20,
            duration: 0.5,
            stagger: 0.02,
            ease: 'power2.out'
        });
    }

    glitchEffect(element) {
        const text = element.textContent;
        const glitchChars = '!<>-_\\/[]{}—=+*^?#________';
        
        const glitchTL = gsap.timeline({ repeat: -1, repeatDelay: 3 });
        
        glitchTL.to(element, {
            duration: 0.1,
            repeat: 5,
            yoyo: true,
            ease: 'power2.inOut',
            onRepeat: function() {
                if (Math.random() > 0.5) {
                    element.textContent = text.split('').map(char => 
                        Math.random() > 0.85 ? glitchChars[Math.floor(Math.random() * glitchChars.length)] : char
                    ).join('');
                }
            },
            onComplete: function() {
                element.textContent = text;
            }
        });
    }

    // Button ripple effect
    createButtonRipple(button) {
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        
        ripple.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: translate(-50%, -50%) scale(0);
            pointer-events: none;
            z-index: 1;
        `;
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        gsap.to(ripple, {
            scale: 2,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
            onComplete: () => ripple.remove()
        });
    }

    // Click effect animation
    createClickEffect(element, x, y) {
        const effect = document.createElement('div');
        effect.className = 'click-effect';
        effect.style.cssText = `
            position: fixed;
            top: ${y}px;
            left: ${x}px;
            width: 20px;
            height: 20px;
            background: radial-gradient(circle, rgba(102, 126, 234, 0.8) 0%, transparent 70%);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            pointer-events: none;
            z-index: 9999;
        `;
        
        document.body.appendChild(effect);
        
        gsap.to(effect, {
            scale: 4,
            opacity: 0,
            duration: 0.5,
            ease: 'power2.out',
            onComplete: () => effect.remove()
        });
    }

    // Random morph targets for shapes
    getRandomMorphTarget() {
        const morphTargets = [
            'M50,50 L90,90 L50,90 L10,90 Z',
            'M50,10 L90,50 L50,90 L10,50 Z',
            'M50,50 m-40,0 a40,40 0 1,0 80,0 a40,40 0 1,0 -80,0',
            'M20,50 Q50,20 80,50 Q50,80 20,50 Z'
        ];
        
        return morphTargets[Math.floor(Math.random() * morphTargets.length)];
    }

    // Smooth page transitions
    setupPageTransitions() {
        // Fade transition for SPA-like navigation
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    // Fade out current view
                    gsap.to('main', {
                        opacity: 0.3,
                        duration: 0.3,
                        ease: 'power2.out',
                        onComplete: () => {
                            // Scroll to target
                            targetElement.scrollIntoView({
                                behavior: 'smooth',
                                block: 'start'
                            });
                            
                            // Fade back in
                            gsap.to('main', {
                                opacity: 1,
                                duration: 0.5,
                                ease: 'power2.out'
                            });
                        }
                    });
                }
            });
        });
    }

    // Performance-optimized animations
    optimizeAnimations() {
        // Reduce animations on low-performance devices
        const isLowPerformance = this.detectLowPerformance();
        
        if (isLowPerformance) {
            // Disable complex animations
            gsap.globalTimeline.timeScale(0.5);
            
            // Reduce particle count
            if (window.pJSDom && window.pJSDom[0]) {
                window.pJSDom[0].pJS.particles.number.value = Math.floor(
                    window.pJSDom[0].pJS.particles.number.value * 0.5
                );
            }
            
            // Simplify scroll animations
            ScrollTrigger.batch('.project-card, .expertise-card', {
                onEnter: (elements) => {
                    gsap.from(elements, {
                        opacity: 0,
                        y: 50,
                        duration: 0.5,
                        stagger: 0.1,
                        ease: 'power2.out'
                    });
                }
            });
        }
    }

    detectLowPerformance() {
        // Check device capabilities
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        
        if (!gl) return true;
        
        const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
        if (debugInfo) {
            const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
            // Basic check for integrated graphics
            if (renderer.includes('Intel') || renderer.includes('Mali')) {
                return true;
            }
        }
        
        // Check memory and connection
        const memory = navigator.deviceMemory || 4;
        const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        const effectiveType = connection ? connection.effectiveType : '4g';
        
        return memory < 4 || effectiveType === 'slow-2g' || effectiveType === '2g';
    }

    // Intersection Observer for performance
    setupIntersectionObserver() {
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -20% 0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    
                    // Trigger specific animations based on element type
                    if (entry.target.classList.contains('expertise-card')) {
                        this.animateExpertiseCard(entry.target);
                    } else if (entry.target.classList.contains('project-card')) {
                        this.animateProjectCard(entry.target);
                    } else if (entry.target.classList.contains('achievement-card')) {
                        this.animateAchievementCard(entry.target);
                    }
                    
                    observer.unobserve(entry.target);
                } else {
                    entry.target.classList.remove('in-view');
                }
            });
        }, observerOptions);

        // Observe all animatable elements
        document.querySelectorAll('.expertise-card, .project-card, .achievement-card, .timeline-item').forEach(el => {
            observer.observe(el);
        });
    }

    animateExpertiseCard(card) {
        const tl = gsap.timeline();
        
        tl.from(card, {
            opacity: 0,
            y: 50,
            rotationY: 45,
            duration: 0.8,
            ease: 'power3.out'
        })
        .from(card.querySelector('.card-icon'), {
            scale: 0,
            rotation: 180,
            duration: 0.6,
            ease: 'back.out(1.7)'
        }, '-=0.4')
        .from(card.querySelectorAll('.tech-tag'), {
            opacity: 0,
            scale: 0,
            duration: 0.4,
            stagger: 0.05,
            ease: 'back.out(1.7)'
        }, '-=0.2');
    }

    animateProjectCard(card) {
        const tl = gsap.timeline();
        
        tl.from(card, {
            opacity: 0,
            y: 80,
            scale: 0.9,
            duration: 0.8,
            ease: 'power3.out'
        })
        .from(card.querySelector('.project-image'), {
            scale: 1.1,
            duration: 1,
            ease: 'power2.out'
        }, '-=0.8')
        .from(card.querySelectorAll('.metric'), {
            opacity: 0,
            x: -30,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out'
        }, '-=0.3');
    }

    animateAchievementCard(card) {
        gsap.from(card, {
            opacity: 0,
            scale: 0,
            rotation: 45,
            duration: 0.8,
            ease: 'back.out(1.7)'
        });
        
        gsap.from(card.querySelector('.achievement-icon'), {
            scale: 0,
            rotation: 360,
            duration: 1,
            delay: 0.2,
            ease: 'back.out(1.7)'
        });
    }

    // Cleanup method
    destroy() {
        // Kill all GSAP animations and ScrollTriggers
        gsap.killTweensOf('*');
        ScrollTrigger.killAll();
        
        // Remove event listeners
        window.removeEventListener('scroll', this.handleScroll);
        window.removeEventListener('resize', this.handleResize);
        
        // Clear intervals and timeouts
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
        }
    }
}

// Initialize animations when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const animationsManager = new AnimationsManager();
    
    // Store reference for cleanup
    window.animationsManager = animationsManager;
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (window.animationsManager) {
        window.animationsManager.destroy();
    }
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AnimationsManager;
}
        
