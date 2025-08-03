// ===== CHARTS AND VISUALIZATIONS =====

class ChartsManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupSkillsRadar();
        this.setupProgressBars();
        this.setupMetricsCharts();
    }

    setupSkillsRadar() {
        const canvas = document.getElementById('skillsRadar');
        if (!canvas || typeof Chart === 'undefined') return;

        const ctx = canvas.getContext('2d');
        
        // Skills data based on Mahmoud's CV
        const skillsData = {
            labels: [
                'AI/ML',
                'Embedded Systems', 
                'Computer Vision',
                'Real-Time OS',
                'Firmware Development',
                'Leadership'
            ],
            datasets: [{
                label: 'Skill Level',
                data: [95, 92, 88, 85, 90, 88], // Based on projects and certifications
                fill: true,
                backgroundColor: 'rgba(37, 99, 235, 0.1)',
                borderColor: 'rgba(37, 99, 235, 1)',
                borderWidth: 2,
                pointBackgroundColor: 'rgba(37, 99, 235, 1)',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8,
                pointHoverBackgroundColor: 'rgba(245, 158, 11, 1)',
                pointHoverBorderColor: '#fff'
            }]
        };

        const config = {
            type: 'radar',
            data: skillsData,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        borderColor: 'rgba(37, 99, 235, 1)',
                        borderWidth: 1,
                        cornerRadius: 8,
                        displayColors: false,
                        callbacks: {
                            label: function(context) {
                                return `${context.label}: ${context.raw}%`;
                            }
                        }
                    }
                },
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        min: 0,
                        ticks: {
                            stepSize: 20,
                            display: false
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)',
                            lineWidth: 1
                        },
                        angleLines: {
                            color: 'rgba(0, 0, 0, 0.1)',
                            lineWidth: 1
                        },
                        pointLabels: {
                            font: {
                                size: 12,
                                weight: '600'
                            },
                            color: '#374151',
                            padding: 20
                        }
                    }
                },
                animation: {
                    duration: 2000,
                    easing: 'easeOutCubic'
                },
                interaction: {
                    intersect: false,
                    mode: 'point'
                }
            }
        };

        // Create chart with animation
        const radarChart = new Chart(ctx, config);

        // Animate on scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        radarChart.update();
                    }, 300);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(canvas);
    }

    setupProgressBars() {
        const progressBars = document.querySelectorAll('.progress-fill');
        
        const animateProgress = (bar) => {
            const targetWidth = bar.style.width || '0%';
            bar.style.width = '0%';
            
            setTimeout(() => {
                bar.style.transition = 'width 2s cubic-bezier(0.4, 0, 0.2, 1)';
                bar.style.width = targetWidth;
            }, 300);
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const progressFills = entry.target.querySelectorAll('.progress-fill');
                    progressFills.forEach((fill, index) => {
                        setTimeout(() => animateProgress(fill), index * 200);
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        document.querySelectorAll('.progress-bars').forEach(container => {
            observer.observe(container);
        });
    }

    setupMetricsCharts() {
        // Achievement metrics visualization
        this.createMetricChart('eegAccuracy', 93.3, 'EEG Classification Accuracy');
        this.createMetricChart('omrAccuracy', 99.2, 'OMR System Precision');
        this.createMetricChart('teamRetention', 95, 'Team Retention Rate');
        this.createMetricChart('fundingIncrease', 100, 'Funding Increase %', 900);
    }

    createMetricChart(elementId, value, label, maxValue = 100) {
        const element = document.getElementById(elementId);
        if (!element) return;

        // Create SVG circle chart
        const size = 120;
        const strokeWidth = 8;
        const radius = (size - strokeWidth) / 2;
        const circumference = radius * 2 * Math.PI;
        const normalizedValue = maxValue === 100 ? value : (value / maxValue) * 100;
        const strokeDasharray = `${(normalizedValue / 100) * circumference} ${circumference}`;

        const svg = `
            <svg width="${size}" height="${size}" class="metric-chart">
                <circle
                    cx="${size / 2}"
                    cy="${size / 2}"
                    r="${radius}"
                    stroke="#e5e7eb"
                    stroke-width="${strokeWidth}"
                    fill="none"
                />
                <circle
                    cx="${size / 2}"
                    cy="${size / 2}"
                    r="${radius}"
                    stroke="url(#gradient-${elementId})"
                    stroke-width="${strokeWidth}"
                    fill="none"
                    stroke-dasharray="${strokeDasharray}"
                    stroke-dashoffset="${circumference}"
                    stroke-linecap="round"
                    transform="rotate(-90 ${size / 2} ${size / 2})"
                    class="metric-progress"
                />
                <defs>
                    <linearGradient id="gradient-${elementId}" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" style="stop-color:#667eea"/>
                        <stop offset="100%" style="stop-color:#764ba2"/>
                    </linearGradient>
                </defs>
                <text x="${size / 2}" y="${size / 2 - 5}" text-anchor="middle" 
                      class="metric-value" font-size="20" font-weight="700" fill="#1f2937">
                    ${maxValue === 100 ? value + '%' : value + (maxValue === 900 ? '%' : '')}
                </text>
                <text x="${size / 2}" y="${size / 2 + 15}" text-anchor="middle" 
                      class="metric-label" font-size="10" fill="#6b7280">
                    ${label}
                </text>
            </svg>
        `;

        element.innerHTML = svg;

        // Animate on scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const progressCircle = entry.target.querySelector('.metric-progress');
                    if (progressCircle) {
                        progressCircle.style.transition = 'stroke-dashoffset 2s cubic-bezier(0.4, 0, 0.2, 1)';
                        progressCircle.style.strokeDashoffset = '0';
                    }
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(element);
    }

    // Technology proficiency chart
    createTechChart(containerId, technologies) {
        const container = document.getElementById(containerId);
        if (!container || typeof Chart === 'undefined') return;

        const canvas = document.createElement('canvas');
        container.appendChild(canvas);
        const ctx = canvas.getContext('2d');

        const chart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: technologies.map(tech => tech.name),
                datasets: [{
                    data: technologies.map(tech => tech.level),
                    backgroundColor: [
                        'rgba(37, 99, 235, 0.8)',
                        'rgba(124, 58, 237, 0.8)',
                        'rgba(245, 158, 11, 0.8)',
                        'rgba(16, 185, 129, 0.8)',
                        'rgba(239, 68, 68, 0.8)',
                        'rgba(99, 102, 241, 0.8)'
                    ],
                    borderWidth: 0,
                    hoverOffset: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true,
                            font: {
                                size: 12,
                                weight: '500'
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        cornerRadius: 8,
                        callbacks: {
                            label: function(context) {
                                return `${context.label}: ${context.raw}%`;
                            }
                        }
                    }
                },
                cutout: '60%',
                animation: {
                    animateRotate: true,
                    duration: 2000,
                    easing: 'easeOutCubic'
                }
            }
        });

        return chart;
    }

    // Project timeline visualization
    createTimelineChart(containerId, projects) {
        const container = document.getElementById(containerId);
        if (!container) return;

        // Create custom timeline visualization
        const timelineHTML = projects.map((project, index) => `
            <div class="timeline-item" style="animation-delay: ${index * 0.1}s">
                <div class="timeline-marker"></div>
                <div class="timeline-content">
                    <h4>${project.title}</h4>
                    <p class="timeline-date">${project.date}</p>
                    <p class="timeline-description">${project.description}</p>
                    <div class="timeline-tech">
                        ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                    </div>
                </div>
            </div>
        `).join('');

        container.innerHTML = `<div class="custom-timeline">${timelineHTML}</div>`;

        // Animate timeline items on scroll
        const timelineItems = container.querySelectorAll('.timeline-item');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, { threshold: 0.2 });

        timelineItems.forEach(item => observer.observe(item));
    }

    // Real-time stats animation
    animateStats() {
        const stats = [
            { element: 'projectsCount', target: 25, suffix: '+' },
            { element: 'certificationsCount', target: 5, suffix: '' },
            { element: 'accuracyRate', target: 93.3, suffix: '%' },
            { element: 'teamSize', target: 120, suffix: '+' }
        ];

        stats.forEach(stat => {
            const element = document.getElementById(stat.element);
            if (element) {
                this.countUp(element, 0, stat.target, 2000, stat.suffix);
            }
        });
    }

    countUp(element, start, end, duration, suffix = '') {
        let startTime = null;
        const step = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const current = progress * (end - start) + start;
            
            element.textContent = Math.floor(current) + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                element.textContent = end + suffix;
            }
        };
        
        requestAnimationFrame(step);
    }

    // Skills comparison chart
    createSkillsComparison(containerId, skillsData) {
        const container = document.getElementById(containerId);
        if (!container || typeof Chart === 'undefined') return;

        const canvas = document.createElement('canvas');
        container.appendChild(canvas);
        const ctx = canvas.getContext('2d');

        const chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: skillsData.map(skill => skill.name),
                datasets: [{
                    label: 'Proficiency Level',
                    data: skillsData.map(skill => skill.level),
                    backgroundColor: 'rgba(37, 99, 235, 0.8)',
                    borderColor: 'rgba(37, 99, 235, 1)',
                    borderWidth: 1,
                    borderRadius: 8,
                    borderSkipped: false,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        cornerRadius: 8,
                        callbacks: {
                            label: function(context) {
                                return `${context.label}: ${context.raw}%`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                },
                animation: {
                    duration: 2000,
                    easing: 'easeOutCubic'
                }
            }
        });

        return chart;
    }
}

// Initialize charts when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new ChartsManager();
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ChartsManager;
}
