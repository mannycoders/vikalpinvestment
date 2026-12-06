/**
 * Portfolio Service
 * Handles portfolio-related business logic
 */
class PortfolioService {
    constructor(portfolioModel) {
        this.model = portfolioModel;
        this.isotope = null;
    }

    /**
     * Initialize portfolio filtering
     */
    initializeFiltering() {
        // Wait for Isotope to load
        if (typeof Isotope !== 'undefined') {
            this.setupIsotope();
        } else {
            // Fallback to manual filtering
            this.setupManualFiltering();
        }
    }

    /**
     * Setup Isotope filtering
     */
    setupIsotope() {
        const portfolioContainer = document.querySelector('.portfolio-container');
        if (portfolioContainer) {
            this.isotope = new Isotope(portfolioContainer, {
                itemSelector: '.portfolio-item',
                layoutMode: 'fitRows'
            });
        }
    }

    /**
     * Setup manual filtering (fallback)
     */
    setupManualFiltering() {
        const portfolioItems = document.querySelectorAll('.portfolio-item');
        portfolioItems.forEach(item => {
            item.style.display = 'block';
        });
    }

    /**
     * Filter portfolio items
     */
    filterPortfolio(filter) {
        this.model.setCurrentFilter(filter);
        
        if (this.isotope) {
            this.isotope.arrange({
                filter: filter === 'all' ? '*' : `.${filter}`
            });
        } else {
            this.manualFilter(filter);
        }

        // Update active filter button
        this.updateActiveFilterButton(filter);
    }

    /**
     * Manual filtering implementation
     */
    manualFilter(filter) {
        const portfolioItems = document.querySelectorAll('.portfolio-item');
        
        portfolioItems.forEach(item => {
            if (filter === 'all' || item.classList.contains(filter)) {
                item.style.display = 'block';
                item.style.opacity = '0';
                setTimeout(() => {
                    item.style.opacity = '1';
                }, 100);
            } else {
                item.style.display = 'none';
            }
        });
    }

    /**
     * Update active filter button
     */
    updateActiveFilterButton(filter) {
        const filterButtons = document.querySelectorAll('.portfolio-filter button');
        filterButtons.forEach(button => {
            button.classList.remove('filter-active');
            if (button.getAttribute('data-filter') === filter) {
                button.classList.add('filter-active');
            }
        });
    }

    /**
     * Get portfolio statistics
     */
    getPortfolioStats() {
        const allItems = this.model.getAllItems();
        const categories = {};
        
        allItems.forEach(item => {
            categories[item.category] = (categories[item.category] || 0) + 1;
        });

        return {
            total: allItems.length,
            categories: categories
        };
    }
}

export default PortfolioService;