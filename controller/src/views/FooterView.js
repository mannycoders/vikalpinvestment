/**
 * Footer View
 * Handles footer functionality
 */
class FooterView {
    constructor() {
        this.footer = document.querySelector('#footer');
        this.footerLinks = document.querySelectorAll('.footer-links a');
        this.socialLinks = document.querySelectorAll('.social-links a');
    }

    /**
     * Initialize footer
     */
    initialize() {
        this.setupFooterLinks();
        this.setupSocialLinks();
        this.setupNewsletterForm();
        this.setupScrollToTop();
        this.setupCopyrightYear();
    }

    /**
     * Setup footer links
     */
    setupFooterLinks() {
        this.footerLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                
                if (href && href.startsWith('#')) {
                    e.preventDefault();
                    this.scrollToSection(href.substring(1));
                }
            });
        });
    }

    /**
     * Setup social links
     */
    setupSocialLinks() {
        this.socialLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleSocialLinkClick(link);
            });
        });
    }

    /**
     * Handle social link click
     */
    handleSocialLinkClick(link) {
        const platform = link.dataset.platform;
        const url = link.getAttribute('href');
        
        // Track social link click
        this.trackSocialClick(platform);
        
        // Open link in new tab
        if (url && url !== '#') {
            window.open(url, '_blank', 'noopener,noreferrer');
        }
    }

    /**
     * Track social link click
     */
    trackSocialClick(platform) {
        const event = new CustomEvent('footerSocialClick', {
            detail: { platform }
        });
        document.dispatchEvent(event);
    }

    /**
     * Setup newsletter form
     */
    setupNewsletterForm() {
        const newsletterForm = this.footer?.querySelector('.newsletter-form');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleNewsletterSubmission(newsletterForm);
            });
        }
    }

    /**
     * Handle newsletter submission
     */
    async handleNewsletterSubmission(form) {
        const email = form.querySelector('input[type="email"]')?.value;
        
        if (!email || !this.isValidEmail(email)) {
            this.showNewsletterError('Please enter a valid email address');
            return;
        }

        try {
            this.showNewsletterLoading();
            
            // Simulate API call
            await this.subscribeToNewsletter(email);
            
            this.showNewsletterSuccess();
            form.reset();
            
        } catch (error) {
            this.showNewsletterError('Failed to subscribe. Please try again.');
        } finally {
            this.hideNewsletterLoading();
        }
    }

    /**
     * Validate email
     */
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Subscribe to newsletter
     */
    async subscribeToNewsletter(email) {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log('Newsletter subscription:', email);
        return { success: true };
    }

    /**
     * Show newsletter loading
     */
    showNewsletterLoading() {
        const submitBtn = this.footer?.querySelector('.newsletter-form button');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Subscribing...';
        }
    }

    /**
     * Hide newsletter loading
     */
    hideNewsletterLoading() {
        const submitBtn = this.footer?.querySelector('.newsletter-form button');
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Subscribe';
        }
    }

    /**
     * Show newsletter success
     */
    showNewsletterSuccess() {
        this.showNewsletterAlert('success', 'Thank you for subscribing to our newsletter!');
    }

    /**
     * Show newsletter error
     */
    showNewsletterError(message) {
        this.showNewsletterAlert('danger', message);
    }

    /**
     * Show newsletter alert
     */
    showNewsletterAlert(type, message) {
        const alertContainer = this.footer?.querySelector('.newsletter-alerts') || this.createNewsletterAlertContainer();
        
        const alert = document.createElement('div');
        alert.className = `alert alert-${type} alert-dismissible fade show`;
        alert.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        alertContainer.appendChild(alert);
        
        setTimeout(() => {
            if (alert.parentNode) {
                alert.remove();
            }
        }, 5000);
    }

    /**
     * Create newsletter alert container
     */
    createNewsletterAlertContainer() {
        const container = document.createElement('div');
        container.className = 'newsletter-alerts mt-3';
        
        const newsletterForm = this.footer?.querySelector('.newsletter-form');
        if (newsletterForm) {
            newsletterForm.appendChild(container);
        }
        
        return container;
    }

    /**
     * Setup scroll to top button
     */
    setupScrollToTop() {
        const scrollToTopBtn = this.footer?.querySelector('.scroll-to-top');
        if (scrollToTopBtn) {
            scrollToTopBtn.addEventListener('click', () => {
                this.scrollToTop();
            });
        }
    }

    /**
     * Scroll to top
     */
    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    /**
     * Setup copyright year
     */
    setupCopyrightYear() {
        const copyrightYear = this.footer?.querySelector('.copyright-year');
        if (copyrightYear) {
            const currentYear = new Date().getFullYear();
            copyrightYear.textContent = currentYear;
        }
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
     * Update footer content
     */
    updateContent(content) {
        const companyName = this.footer?.querySelector('.company-name');
        const description = this.footer?.querySelector('.company-description');
        const address = this.footer?.querySelector('.company-address');
        const phone = this.footer?.querySelector('.company-phone');
        const email = this.footer?.querySelector('.company-email');

        if (companyName && content.companyName) {
            companyName.textContent = content.companyName;
        }

        if (description && content.description) {
            description.textContent = content.description;
        }

        if (address && content.address) {
            address.textContent = content.address;
        }

        if (phone && content.phone) {
            phone.textContent = content.phone;
        }

        if (email && content.email) {
            email.textContent = content.email;
        }
    }

    /**
     * Get footer data
     */
    getFooterData() {
        return {
            companyName: this.footer?.querySelector('.company-name')?.textContent || '',
            description: this.footer?.querySelector('.company-description')?.textContent || '',
            address: this.footer?.querySelector('.company-address')?.textContent || '',
            phone: this.footer?.querySelector('.company-phone')?.textContent || '',
            email: this.footer?.querySelector('.company-email')?.textContent || ''
        };
    }
}

export default FooterView;