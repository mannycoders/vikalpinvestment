/**
 * Services Data Model
 * Manages services data
 */
class ServicesModel {
    constructor() {
        this.services = [
            {
                id: 1,
                title: 'Portfolio Management',
                description: 'Professional portfolio management services tailored to your investment goals.',
                icon: 'bi bi-graph-up',
                features: ['Risk Assessment', 'Asset Allocation', 'Performance Monitoring']
            },
            {
                id: 2,
                title: 'Investment Advisory',
                description: 'Expert investment advice to help you make informed financial decisions.',
                icon: 'bi bi-lightbulb',
                features: ['Market Analysis', 'Investment Strategy', 'Regular Reviews']
            },
            {
                id: 3,
                title: 'Wealth Planning',
                description: 'Comprehensive wealth planning for long-term financial success.',
                icon: 'bi bi-piggy-bank',
                features: ['Estate Planning', 'Tax Optimization', 'Retirement Planning']
            }
        ];
    }

    /**
     * Get all services
     */
    getAllServices() {
        return this.services;
    }

    /**
     * Get service by ID
     */
    getServiceById(id) {
        return this.services.find(service => service.id === id);
    }
}

export default ServicesModel;