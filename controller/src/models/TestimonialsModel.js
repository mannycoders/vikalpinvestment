/**
 * Testimonials Data Model
 * Manages testimonials data
 */
class TestimonialsModel {
    constructor() {
        this.testimonials = [
            {
                id: 1,
                name: 'Saul Goodman',
                position: 'Ceo & Founder',
                company: 'Proin',
                image: 'assets/img/testimonials/testimonials-2.jpg',
                content: 'Vikalp Investment has been instrumental in growing my portfolio. Their expertise and personalized approach have exceeded my expectations.',
                rating: 5
            },
            {
                id: 2,
                name: 'Sara Wilsson',
                position: 'Designer',
                company: 'Design Co.',
                image: 'assets/img/testimonials/testimonials-2.jpg',
                content: 'The team at Vikalp Investment provided excellent guidance and helped me achieve my financial goals faster than I ever imagined.',
                rating: 5
            },
            {
                id: 3,
                name: 'Jena Karlis',
                position: 'Store Owner',
                company: 'Store Inc.',
                image: 'assets/img/testimonials/testimonials-2.jpg',
                content: 'Professional, reliable, and results-driven. Vikalp Investment is the best choice for anyone serious about their financial future.',
                rating: 5
            }
        ];
    }

    /**
     * Get all testimonials
     */
    getAllTestimonials() {
        return this.testimonials;
    }

    /**
     * Get testimonial by ID
     */
    getTestimonialById(id) {
        return this.testimonials.find(testimonial => testimonial.id === id);
    }
}

export default TestimonialsModel;