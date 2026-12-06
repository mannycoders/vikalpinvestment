/**
 * Portfolio Data Model
 * Manages portfolio data and filtering logic
 */
class PortfolioModel {
    constructor() {
        this.portfolioItems = [
            {
                id: 1,
                title: 'Investment Portfolio 1',
                category: 'app',
                image: 'assets/img/portfolio/app-1.jpg',
                description: 'Comprehensive investment portfolio management solution.',
                link: '#portfolio-details-1'
            },
            {
                id: 2,
                title: 'Financial Books',
                category: 'books',
                image: 'assets/img/portfolio/books-1.jpg',
                description: 'Educational resources for financial literacy.',
                link: '#portfolio-details-2'
            },
            {
                id: 3,
                title: 'Brand Strategy',
                category: 'branding',
                image: 'assets/img/portfolio/branding-1.jpg',
                description: 'Strategic branding for financial services.',
                link: '#portfolio-details-3'
            },
            {
                id: 4,
                title: 'Investment Product',
                category: 'product',
                image: 'assets/img/portfolio/product-1.jpg',
                description: 'Innovative investment product development.',
                link: '#portfolio-details-4'
            }
        ];
        
        this.currentFilter = 'all';
    }

    /**
     * Get all portfolio items
     */
    getAllItems() {
        return this.portfolioItems;
    }

    /**
     * Get portfolio items by category
     */
    getItemsByCategory(category) {
        if (category === 'all') {
            return this.portfolioItems;
        }
        return this.portfolioItems.filter(item => item.category === category);
    }

    /**
     * Get portfolio item by ID
     */
    getItemById(id) {
        return this.portfolioItems.find(item => item.id === id);
    }

    /**
     * Set current filter
     */
    setCurrentFilter(filter) {
        this.currentFilter = filter;
    }

    /**
     * Get current filter
     */
    getCurrentFilter() {
        return this.currentFilter;
    }
}

export default PortfolioModel;