/**
 * Testimonials View
 * Handles testimonials carousel and display
 */
class TestimonialsView {
    constructor() {
        this.carousel = document.querySelector('.testimonials-carousel');
        this.swiper = null;
    }

    /**
     * Initialize testimonials carousel
     */
    initializeCarousel() {
        if (!this.carousel) return;

        // Check if Swiper is available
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
        this.swiper = new Swiper('.testimonials-carousel', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            breakpoints: {
                768: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                }
            }
        });
    }

    /**
     * Initialize fallback carousel (if Swiper not available)
     */
    initializeFallbackCarousel() {
        const slides = this.carousel.querySelectorAll('.testimonial-item');
        let currentSlide = 0;
        
        if (slides.length === 0) return;

        // Hide all slides except first
        slides.forEach((slide, index) => {
            slide.style.display = index === 0 ? 'block' : 'none';
        });

        // Auto-advance slides
        setInterval(() => {
            slides[currentSlide].style.display = 'none';
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].style.display = 'block';
        }, 5000);
    }

    /**
     * Get testimonials data
     */
    getTestimonialsData() {
        const testimonials = [];
        const items = this.carousel.querySelectorAll('.testimonial-item');
        
        items.forEach(item => {
            const testimonial = {
                name: item.querySelector('.testimonial-name')?.textContent || '',
                position: item.querySelector('.testimonial-position')?.textContent || '',
                content: item.querySelector('.testimonial-content')?.textContent || '',
                image: item.querySelector('.testimonial-img')?.src || '',
                rating: this.getRating(item)
            };
            testimonials.push(testimonial);
        });
        
        return testimonials;
    }

    /**
     * Get rating from testimonial item
     */
    getRating(item) {
        const stars = item.querySelectorAll('.star-rating .star');
        return stars.length;
    }

    /**
     * Add testimonial
     */
    addTestimonial(testimonialData) {
        const testimonialHTML = this.createTestimonialHTML(testimonialData);
        const swiperWrapper = this.carousel.querySelector('.swiper-wrapper');
        
        if (swiperWrapper) {
            swiperWrapper.insertAdjacentHTML('beforeend', testimonialHTML);
            
            // Reinitialize Swiper if it exists
            if (this.swiper) {
                this.swiper.update();
            }
        }
    }

    /**
     * Create testimonial HTML
     */
    createTestimonialHTML(data) {
        const stars = '★'.repeat(data.rating || 5);
        
        return `
            <div class="swiper-slide">
                <div class="testimonial-item">
                    <div class="testimonial-img">
                        <img src="${data.image}" alt="${data.name}">
                    </div>
                    <div class="testimonial-content">
                        <div class="star-rating">
                            <span class="star">${stars}</span>
                        </div>
                        <p>"${data.content}"</p>
                        <h3 class="testimonial-name">${data.name}</h3>
                        <h4 class="testimonial-position">${data.position}</h4>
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

    /**
     * Go to next slide
     */
    nextSlide() {
        if (this.swiper) {
            this.swiper.slideNext();
        }
    }

    /**
     * Go to previous slide
     */
    prevSlide() {
        if (this.swiper) {
            this.swiper.slidePrev();
        }
    }

    /**
     * Go to specific slide
     */
    goToSlide(index) {
        if (this.swiper) {
            this.swiper.slideTo(index);
        }
    }
}

export default TestimonialsView;