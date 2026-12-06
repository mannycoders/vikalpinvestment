/**
 * Hero View
 * Handles hero section functionality
 */
class HeroView {
    constructor() {
        this.heroSection = document.querySelector('#hero');
        this.carousel = document.querySelector('.hero-carousel');
        this.swiper = null;
    }

    /**
     * Initialize hero section
     */
    initialize() {
        this.setupHeroCarousel();
        this.setupParallaxEffect();
        this.setupCTAButtons();
    }

    /**
     * Setup hero carousel
     */
    setupHeroCarousel() {
        if (!this.carousel) return;

        if (typeof Swiper !== 'undefined') {
            this.initializeSwiper();
        } else {
            this.initializeFallbackCarousel();
        }
    }

    /**
     * Initialize Swiper carousel
     */
    initializeSwiper() {
        this.swiper = new Swiper('.hero-carousel', {
            slidesPerView: 1,
            spaceBetween: 0,
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            effect: 'fade',
            fadeEffect: {
                crossFade: true
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            }
        });
    }

    /**
     * Initialize fallback carousel
     */
    initializeFallbackCarousel() {
        const slides = this.carousel.querySelectorAll('.hero-slide');
        let currentSlide = 0;
        
        if (slides.length === 0) return;

        // Hide all slides except first
        slides.forEach((slide, index) => {
            slide.style.display = index === 0 ? 'block' : 'none';
            slide.style.opacity = index === 0 ? '1' : '0';
        });

        // Auto-advance slides
        setInterval(() => {
            slides[currentSlide].style.opacity = '0';
            setTimeout(() => {
                slides[currentSlide].style.display = 'none';
                currentSlide = (currentSlide + 1) % slides.length;
                slides[currentSlide].style.display = 'block';
                slides[currentSlide].style.opacity = '1';
            }, 500);
        }, 5000);
    }

    /**
     * Setup parallax effect
     */
    setupParallaxEffect() {
        if (!this.heroSection) return;

        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = this.heroSection.querySelectorAll('.parallax-element');
            
            parallaxElements.forEach(element => {
                const speed = element.dataset.speed || 0.5;
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });
    }

    /**
     * Setup CTA buttons
     */
    setupCTAButtons() {
        const ctaButtons = this.heroSection?.querySelectorAll('.cta-button');
        
        ctaButtons?.forEach(button => {
            button.addEventListener('click', (e) => {
                const href = button.getAttribute('href');
                
                if (href && href.startsWith('#')) {
                    e.preventDefault();
                    this.scrollToSection(href.substring(1));
                }
            });
        });
    }

    /**
     * Scroll to section
     */
    scrollToSection(sectionId) {
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }

    /**
     * Update hero content
     */
    updateContent(title, subtitle, description) {
        const titleElement = this.heroSection?.querySelector('.hero-title');
        const subtitleElement = this.heroSection?.querySelector('.hero-subtitle');
        const descriptionElement = this.heroSection?.querySelector('.hero-description');
        
        if (titleElement) titleElement.textContent = title;
        if (subtitleElement) subtitleElement.textContent = subtitle;
        if (descriptionElement) descriptionElement.textContent = description;
    }

    /**
     * Add hero slide
     */
    addSlide(slideData) {
        const slideHTML = this.createSlideHTML(slideData);
        const swiperWrapper = this.carousel?.querySelector('.swiper-wrapper');
        
        if (swiperWrapper) {
            swiperWrapper.insertAdjacentHTML('beforeend', slideHTML);
            
            if (this.swiper) {
                this.swiper.update();
            }
        }
    }

    /**
     * Create slide HTML
     */
    createSlideHTML(data) {
        return `
            <div class="swiper-slide">
                <div class="hero-slide" style="background-image: url('${data.backgroundImage}')">
                    <div class="container">
                        <div class="row justify-content-center">
                            <div class="col-lg-8 text-center">
                                <h1 class="hero-title" data-aos="fade-up">${data.title}</h1>
                                <h2 class="hero-subtitle" data-aos="fade-up" data-aos-delay="100">${data.subtitle}</h2>
                                <p class="hero-description" data-aos="fade-up" data-aos-delay="200">${data.description}</p>
                                <div class="hero-buttons" data-aos="fade-up" data-aos-delay="300">
                                    <a href="${data.primaryButton.link}" class="btn btn-primary cta-button">${data.primaryButton.text}</a>
                                    <a href="${data.secondaryButton.link}" class="btn btn-outline-light cta-button">${data.secondaryButton.text}</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Pause autoplay
     */
    pauseAutoplay() {
        if (this.swiper && this.swiper.autoplay) {
            this.swiper.autoplay.pause();
        }
    }

    /**
     * Resume autoplay
     */
    resumeAutoplay() {
        if (this.swiper && this.swiper.autoplay) {
            this.swiper.autoplay.resume();
        }
    }
}

export default HeroView;