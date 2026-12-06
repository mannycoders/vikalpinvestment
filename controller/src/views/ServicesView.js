/**
 * Services View
 * Handles services section functionality
 */
class ServicesView {
    constructor() {
        this.servicesSection = document.querySelector('#services');
        this.serviceItems = document.querySelectorAll('.service-item');
    }

    /**
     * Initialize services section
     */
    initialize() {
        this.setupHoverEffects();
        this.setupClickHandlers();
        this.setupScrollAnimations();
    }

    /**
     * Setup hover effects
     */
    setupHoverEffects() {
        this.serviceItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                this.animateServiceItem(item, 'enter');
            });
            
            item.addEventListener('mouseleave', () => {
                this.animateServiceItem(item, 'leave');
            });
        });
    }

    /**
     * Animate service item
     */
    animateServiceItem(item, action) {
        const icon = item.querySelector('.service-icon');
        const title = item.querySelector('.service-title');
        const description = item.querySelector('.service-description');
        
        if (action === 'enter') {
            icon?.style.setProperty('transform', 'scale(1.1) rotate(5deg)');
            title?.style.setProperty('color', '#007bff');
            item.style.setProperty('transform', 'translateY(-5px)');
            item.style.setProperty('box-shadow', '0 10px 30px rgba(0,0,0,0.1)');
        } else {
            icon?.style.setProperty('transform', 'scale(1) rotate(0deg)');
            title?.style.setProperty('color', '');
            item.style.setProperty('transform', 'translateY(0)');
            item.style.setProperty('box-shadow', '');
        }
    }

    /**
     * Setup click handlers
     */
    setupClickHandlers() {
        this.serviceItems.forEach(item => {
            item.addEventListener('click', () => {
                this.handleServiceClick(item);
            });
        });
    }

    /**
     * Handle service item click
     */
    handleServiceClick(item) {
        const serviceId = item.dataset.serviceId;
        const serviceTitle = item.querySelector('.service-title')?.textContent;
        
        // Add click animation
        item.style.setProperty('transform', 'scale(0.95)');
        setTimeout(() => {
            item.style.setProperty('transform', '');
        }, 150);
        
        // Emit service click event
        this.emitServiceClickEvent(serviceId, serviceTitle);
    }

    /**
     * Emit service click event
     */
    emitServiceClickEvent(serviceId, serviceTitle) {
        const event = new CustomEvent('serviceClick', {
            detail: { serviceId, serviceTitle }
        });
        document.dispatchEvent(event);
    }

    /**
     * Setup scroll animations
     */
    setupScrollAnimations() {
        if (!this.servicesSection) return;

        const animatedElements = this.servicesSection.querySelectorAll('[data-aos]');
        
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
     * Update service content
     */
    updateService(serviceId, content) {
        const serviceItem = document.querySelector(`[data-service-id="${serviceId}"]`);
        if (!serviceItem) return;

        const titleElement = serviceItem.querySelector('.service-title');
        const descriptionElement = serviceItem.querySelector('.service-description');
        const iconElement = serviceItem.querySelector('.service-icon');

        if (titleElement && content.title) {
            titleElement.textContent = content.title;
        }

        if (descriptionElement && content.description) {
            descriptionElement.textContent = content.description;
        }

        if (iconElement && content.icon) {
            iconElement.className = `service-icon ${content.icon}`;
        }
    }

    /**
     * Add new service
     */
    addService(service) {
        const servicesContainer = this.servicesSection?.querySelector('.services-container');
        if (servicesContainer) {
            const serviceHTML = this.createServiceHTML(service);
            servicesContainer.insertAdjacentHTML('beforeend', serviceHTML);
            
            // Re-bind events for new service
            const newServiceItem = servicesContainer.lastElementChild;
            this.bindServiceEvents(newServiceItem);
        }
    }

    /**
     * Create service HTML
     */
    createServiceHTML(service) {
        return `
            <div class="service-item" data-service-id="${service.id}" data-aos="fade-up" data-aos-delay="100">
                <div class="service-icon">
                    <i class="${service.icon}"></i>
                </div>
                <h4 class="service-title">${service.title}</h4>
                <p class="service-description">${service.description}</p>
            </div>
        `;
    }

    /**
     * Bind events to service item
     */
    bindServiceEvents(serviceItem) {
        serviceItem.addEventListener('mouseenter', () => {
            this.animateServiceItem(serviceItem, 'enter');
        });
        
        serviceItem.addEventListener('mouseleave', () => {
            this.animateServiceItem(serviceItem, 'leave');
        });
        
        serviceItem.addEventListener('click', () => {
            this.handleServiceClick(serviceItem);
        });
    }

    /**
     * Get services data
     */
    getServicesData() {
        return Array.from(this.serviceItems).map(item => ({
            id: item.dataset.serviceId,
            title: item.querySelector('.service-title')?.textContent || '',
            description: item.querySelector('.service-description')?.textContent || '',
            icon: item.querySelector('.service-icon i')?.className || ''
        }));
    }

    /**
     * Filter services by keyword
     */
    filterServices(keyword) {
        this.serviceItems.forEach(item => {
            const title = item.querySelector('.service-title')?.textContent.toLowerCase() || '';
            const description = item.querySelector('.service-description')?.textContent.toLowerCase() || '';
            const searchTerm = keyword.toLowerCase();
            
            if (title.includes(searchTerm) || description.includes(searchTerm)) {
                item.style.display = 'block';
                item.style.opacity = '1';
            } else {
                item.style.display = 'none';
                item.style.opacity = '0';
            }
        });
    }

    /**
     * Clear service filter
     */
    clearFilter() {
        this.serviceItems.forEach(item => {
            item.style.display = 'block';
            item.style.opacity = '1';
        });
    }
}

export default ServicesView;