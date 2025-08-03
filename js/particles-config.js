// ===== PARTICLES.JS CONFIGURATION =====

class ParticlesConfig {
    constructor() {
        this.initializeParticles();
    }

    initializeParticles() {
        if (typeof particlesJS === 'undefined') {
            console.warn('Particles.js not loaded');
            return;
        }

        // Advanced particle configuration
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: this.getParticleCount(),
                    density: {
                        enable: true,
                        value_area: 1000
                    }
                },
                color: {
                    value: ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe']
                },
                shape: {
                    type: ['circle', 'triangle'],
                    stroke: {
                        width: 0,
                        color: '#000000'
                    },
                    polygon: {
                        nb_sides: 6
                    },
                    image: {
                        src: 'assets/icons/atom.svg',
                        width: 100,
                        height: 100
                    }
                },
                opacity: {
                    value: 0.15,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1,
                        opacity_min: 0.05,
                        sync: false
                    }
                },
                size: {
                    value: 4,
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
                    distance: 150,
                    color: '#667eea',
                    opacity: 0.15,
                    width: 1.5,
                    shadow: {
                        enable: true,
                        color: '#667eea',
                        blur: 10
                    }
                },
                move: {
                    enable: true,
                    speed: 1.5,
                    direction: 'none',
                    random: true,
                    straight: false,
                    out_mode: 'bounce',
                    bounce: true,
                    attract: {
                        enable: false,
                        rotateX: 600,
                        rotateY: 1200
                    },
                    trail: {
                        enable: false,
                        length: 10,
                        fillColor: '#667eea'
                    }
                }
            },
            interactivity: {
                detect_on: 'window',
                events: {
                    onhover: {
                        enable: true,
                        mode: ['grab', 'bubble']
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 200,
                        line_linked: {
                            opacity: 0.4
                        }
                    },
                    bubble: {
                        distance: 250,
                        size: 8,
                        duration: 2,
                        opacity: 0.8,
                        speed: 3
                    },
                    repulse: {
                        distance: 150,
                        duration: 0.4
                    },
                    push: {
                        particles_nb: 3
                    },
                    remove: {
                        particles_nb: 2
                    }
                }
            },
            retina_detect: true,
            fps_limit: 60,
            background: {
                color: 'transparent',
                image: '',
                position: '50% 50%',
                repeat: 'no-repeat',
                size: 'cover'
            }
        });

        // Custom particle effects for different sections
        this.setupSectionParticles();
        this.setupParticleInteractions();
    }

    getParticleCount() {
        const width = window.innerWidth;
        if (width < 768) return 30;
        if (width < 1024) return 40;
        return 60;
    }

    setupSectionParticles() {
        // Different particle effects for different sections
        const sections = [
            { id: 'about', config: this.getAboutParticles() },
            { id: 'expertise', config: this.getExpertiseParticles() },
            { id: 'projects', config: this.getProjectsParticles() }
        ];

        sections.forEach(section => {
            const element = document.getElementById(section.id);
            if (element) {
                this.createSectionParticles(element, section.config);
            }
        });
    }

    getAboutParticles() {
        return {
            particles: {
                number: { value: 20 },
                color: { value: '#10b981' },
                shape: { type: 'circle' },
                opacity: { value: 0.1 },
                size: { value: 2 },
                move: { speed: 0.5 }
            }
        };
    }

    getExpertiseParticles() {
        return {
            particles: {
                number: { value: 25 },
                color: { value: ['#3b82f6', '#8b5cf6'] },
                shape: { type: 'triangle' },
                opacity: { value: 0.12 },
                size: { value: 3 },
                move: { speed: 1 }
            }
        };
    }

    getProjectsParticles() {
        return {
            particles: {
                number: { value: 30 },
                color: { value: '#f59e0b' },
                shape: { type: 'circle' },
                opacity: { value: 0.08 },
                size: { value: 4 },
                move: { speed: 0.8 }
            }
        };
    }

    createSectionParticles(element, config) {
        // Create a canvas for section-specific particles
        const canvas = document.createElement('canvas');
        canvas.className = 'section-particles';
        canvas.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1;
        `;
        
        element.style.position = 'relative';
        element.appendChild(canvas);

        // Initialize particles for this section
        this.initSectionParticles(canvas, config);
    }

    initSectionParticles(canvas, config) {
        const ctx = canvas.getContext('2d');
        const particles = [];
        
        // Set canvas size
        const resizeCanvas = () => {
            const rect = canvas.parentElement.getBoundingClientRect();
            canvas.width = rect.width;
            canvas.height = rect.height;
        };
        
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Create particles
        for (let i = 0; i < config.particles.number.value; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * config.particles.move.speed,
                vy: (Math.random() - 0.5) * config.particles.move.speed,
                size: Math.random() * config.particles.size.value + 1,
                color: Array.isArray(config.particles.color.value) 
                    ? config.particles.color.value[Math.floor(Math.random() * config.particles.color.value.length)]
                    : config.particles.color.value,
                opacity: config.particles.opacity.value + Math.random() * 0.05
            });
        }

        // Animation loop
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            particles.forEach(particle => {
                // Update position
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                // Bounce off edges
                if (particle.x <= 0 || particle.x >= canvas.width) particle.vx *= -1;
                if (particle.y <= 0 || particle.y >= canvas.height) particle.vy *= -1;
                
                // Draw particle
                ctx.save();
                ctx.globalAlpha = particle.opacity;
                ctx.fillStyle = particle.color;
                ctx.beginPath();
                
                if (config.particles.shape.type === 'triangle') {
                    ctx.moveTo(particle.x, particle.y - particle.size);
                    ctx.lineTo(particle.x - particle.size, particle.y + particle.size);
                    ctx.lineTo(particle.x + particle.size, particle.y + particle.size);
                    ctx.closePath();
                } else {
                    ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                }
                
                ctx.fill();
                ctx.restore();
            });
            
            requestAnimationFrame(animate);
        };
        
        animate();
    }

    setupParticleInteractions() {
        // Mouse interaction effects
        let mouseX = 0;
        let mouseY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // Create ripple effect
            this.createRipple(mouseX, mouseY);
        });

        // Click explosion effect
        document.addEventListener('click', (e) => {
            if (e.target.closest('.cta-button, .project-card, .expertise-card')) {
                this.createExplosion(e.clientX, e.clientY);
            }
        });
    }

    createRipple(x, y) {
        const ripple = document.createElement('div');
        ripple.className = 'particle-ripple';
        ripple.style.cssText = `
            position: fixed;
            top: ${y}px;
            left: ${x}px;
            width: 20px;
            height: 20px;
            border: 2px solid rgba(102, 126, 234, 0.6);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            pointer-events: none;
            z-index: 9999;
            animation: rippleExpand 0.6s ease-out forwards;
        `;

        document.body.appendChild(ripple);

        // Remove after animation
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    createExplosion(x, y) {
        const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c'];
        
        for (let i = 0; i < 12; i++) {
            const particle = document.createElement('div');
            const color = colors[Math.floor(Math.random() * colors.length)];
            const angle = (i / 12) * Math.PI * 2;
            const velocity = 100 + Math.random() * 50;
            
            particle.style.cssText = `
                position: fixed;
                top: ${y}px;
                left: ${x}px;
                width: 4px;
                height: 4px;
                background: ${color};
                border-radius: 50%;
                transform: translate(-50%, -50%);
                pointer-events: none;
                z-index: 9999;
                animation: particleExplode 1s ease-out forwards;
                --dx: ${Math.cos(angle) * velocity}px;
                --dy: ${Math.sin(angle) * velocity}px;
            `;

            document.body.appendChild(particle);

            // Remove after animation
            setTimeout(() => {
                particle.remove();
            }, 1000);
        }
    }

    // Adaptive particle system based on performance
    adaptiveParticles() {
        let fps = 60;
        let lastTime = performance.now();
        let frameCount = 0;

        const measureFPS = () => {
            frameCount++;
            const currentTime = performance.now();
            
            if (currentTime >= lastTime + 1000) {
                fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
                frameCount = 0;
                lastTime = currentTime;
                
                // Adjust particle count based on FPS
                if (fps < 30) {
                    this.reduceParticles();
                } else if (fps > 50) {
                    this.increaseParticles();
                }
            }
            
            requestAnimationFrame(measureFPS);
        };

        measureFPS();
    }

    reduceParticles() {
        // Reduce particle count for better performance
        if (window.pJSDom && window.pJSDom[0] && window.pJSDom[0].pJS) {
            const pJS = window.pJSDom[0].pJS;
            if (pJS.particles.array.length > 20) {
                pJS.particles.array.splice(0, 10);
            }
        }
    }

    increaseParticles() {
        // Increase particle count if performance allows
        if (window.pJSDom && window.pJSDom[0] && window.pJSDom[0].pJS) {
            const pJS = window.pJSDom[0].pJS;
            if (pJS.particles.array.length < 80) {
                for (let i = 0; i < 5; i++) {
                    pJS.particles.array.push(new pJS.fn.particle(pJS.particles.color, pJS.particles.opacity.value));
                }
            }
        }
    }
}

// CSS animations for particle effects
const particleStyles = `
@keyframes rippleExpand {
    0% {
        transform: translate(-50%, -50%) scale(0);
        opacity: 1;
    }
    100% {
        transform: translate(-50%, -50%) scale(4);
        opacity: 0;
    }
}

@keyframes particleExplode {
    0% {
        transform: translate(-50%, -50%) translate(0, 0);
        opacity: 1;
    }
    100% {
        transform: translate(-50%, -50%) translate(var(--dx), var(--dy));
        opacity: 0;
    }
}

.section-particles {
    opacity: 0.7;
    mix-blend-mode: screen;
}
`;

// Inject styles
const styleSheet = document.createElement('style');
styleSheet.textContent = particleStyles;
document.head.appendChild(styleSheet);

// Initialize particles configuration
document.addEventListener('DOMContentLoaded', () => {
    new ParticlesConfig();
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ParticlesConfig;
}
