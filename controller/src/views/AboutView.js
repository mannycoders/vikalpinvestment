/**
 * About View
 * Handles about section functionality
 */
class AboutView {
    constructor() {
        this.aboutSection = document.querySelector('#about');
        this.stats = document.querySelectorAll('.stats-item');
    }

    /**
     * Initialize about section
     */
    initialize() {
        this.setupCounters();
        this.setupScrollAnimations();
        this.setupImageLazyLoading();
    }

    /**
     * Setup counter animations
     */
    setupCounters() {
        if (this.stats.length === 0) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        this.stats.forEach(stat => {
            observer.observe(stat);
        });
    }

    /**
     * Animate counter
     */
    animateCounter(element) {
        const target = parseInt(element.dataset.count);
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current);
        }, 16);
    }

    /**
     * Setup scroll animations
     */
    setupScrollAnimations() {
        if (!this.aboutSection) return;

        const animatedElements = this.aboutSection.querySelectorAll('[data-aos]');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('aos-animate');
                }
            });
        }, { threshold: 0.1 });

        animatedElements.forEach(element => {
            observer.observe(element);
        });
    }

    /**
     * Setup image lazy loading
     */
    setupImageLazyLoading() {
        const images = this.aboutSection?.querySelectorAll('img[data-src]');
        
        if (images && images.length > 0) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });

            images.forEach(img => {
                imageObserver.observe(img);
            });
        }
    }

    /**
     * Update about content
     */
    updateContent(content) {
        const titleElement = this.aboutSection?.querySelector('.section-title');
        const descriptionElement = this.aboutSection?.querySelector('.about-description');
        
        if (titleElement && content.title) {
            titleElement.textContent = content.title;
        }
        
        if (descriptionElement && content.description) {
            descriptionElement.textContent = content.description;
        }
    }

    /**
     * Update statistics
     */
    updateStats(stats) {
        stats.forEach((stat, index) => {
            const statElement = this.stats[index];
            if (statElement) {
                statElement.dataset.count = stat.value;
                statElement.textContent = '0';
                
                const labelElement = statElement.querySelector('.stats-label');
                if (labelElement && stat.label) {
                    labelElement.textContent = stat.label;
                }
            }
        });
    }

    /**
     * Add new statistic
     */
    addStat(stat) {
        const statsContainer = this.aboutSection?.querySelector('.stats-container');
        if (statsContainer) {
            const statHTML = this.createStatHTML(stat);
            statsContainer.insertAdjacentHTML('beforeend', statHTML);
        }
    }

    /**
     * Create statistic HTML
     */
    createStatHTML(stat) {
        return `
            <div class="stats-item" data-count="${stat.value}">
                <span class="stats-number">0</span>
                <span class="stats-label">${stat.label}</span>
            </div>
        `;
    }

    /**
     * Get about section data
     */
    getAboutData() {
        return {
            title: this.aboutSection?.querySelector('.section-title')?.textContent || '',
            description: this.aboutSection?.querySelector('.about-description')?.textContent || '',
            stats: Array.from(this.stats).map(stat => ({
                value: parseInt(stat.dataset.count) || 0,
                label: stat.querySelector('.stats-label')?.textContent || ''
            }))
        };
    }
}

export default AboutView;