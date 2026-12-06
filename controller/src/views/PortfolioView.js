/**
 * Portfolio View
 * Handles portfolio display and interactions
 */
class PortfolioView {
    constructor() {
        this.container = document.querySelector('.portfolio-container');
        this.filterButtons = document.querySelectorAll('.portfolio-filter button');
    }

    /**
     * Initialize portfolio view
     */
    initialize() {
        this.renderPortfolioItems();
        this.bindEvents();
    }

    /**
     * Render portfolio items
     */
    renderPortfolioItems() {
        if (!this.container) return;

        // Portfolio items are already in HTML, just ensure proper structure
        const items = this.container.querySelectorAll('.portfolio-item');
        items.forEach((item, index) => {
            this.enhancePortfolioItem(item, index);
        });
    }

    /**
     * Enhance portfolio item with additional functionality
     */
    enhancePortfolioItem(item, index) {
        // Add data attributes for filtering
        const category = this.getCategoryFromItem(item);
        item.setAttribute('data-category', category);
        
        // Add hover effects
        item.addEventListener('mouseenter', () => {
            this.showItemOverlay(item);
        });
        
        item.addEventListener('mouseleave', () => {
            this.hideItemOverlay(item);
        });
    }

    /**
     * Get category from portfolio item
     */
    getCategoryFromItem(item) {
        const img = item.querySelector('img');
        if (img) {
            const src = img.src;
            if (src.includes('app-')) return 'app';
            if (src.includes('books-')) return 'books';
            if (src.includes('branding-')) return 'branding';
            if (src.includes('product-')) return 'product';
        }
        return 'all';
    }

    /**
     * Show item overlay on hover
     */
    showItemOverlay(item) {
        const overlay = item.querySelector('.portfolio-info');
        if (overlay) {
            overlay.style.opacity = '1';
            overlay.style.transform = 'translateY(0)';
        }
    }

    /**
     * Hide item overlay on mouse leave
     */
    hideItemOverlay(item) {
        const overlay = item.querySelector('.portfolio-info');
        if (overlay) {
            overlay.style.opacity = '0';
            overlay.style.transform = 'translateY(20px)';
        }
    }

    /**
     * Bind events
     */
    bindEvents() {
        // Filter button clicks
        this.filterButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const filter = button.getAttribute('data-filter');
                this.handleFilterClick(filter, button);
            });
        });
    }

    /**
     * Handle filter button click
     */
    handleFilterClick(filter, button) {
        // Update active button
        this.updateActiveButton(button);
        
        // Filter items
        this.filterItems(filter);
    }

    /**
     * Update active filter button
     */
    updateActiveButton(activeButton) {
        this.filterButtons.forEach(button => {
            button.classList.remove('filter-active');
        });
        activeButton.classList.add('filter-active');
    }

    /**
     * Filter portfolio items
     */
    filterItems(filter) {
        const items = this.container.querySelectorAll('.portfolio-item');
        
        items.forEach(item => {
            const category = item.getAttribute('data-category');
            const shouldShow = filter === 'all' || category === filter;
            
            if (shouldShow) {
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
     * Get portfolio statistics
     */
    getStatistics() {
        const items = this.container.querySelectorAll('.portfolio-item');
        const categories = {};
        
        items.forEach(item => {
            const category = item.getAttribute('data-category');
            categories[category] = (categories[category] || 0) + 1;
        });

        return {
            total: items.length,
            categories: categories
        };
    }
}

export default PortfolioView;