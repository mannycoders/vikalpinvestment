/**
 * Analytics Service
 * Handles analytics and tracking
 */
class AnalyticsService {
    constructor() {
        this.events = [];
        this.isInitialized = false;
    }

    /**
     * Initialize analytics
     */
    initialize() {
        this.setupGoogleAnalytics();
        this.setupEventTracking();
        this.isInitialized = true;
    }

    /**
     * Setup Google Analytics (placeholder)
     */
    setupGoogleAnalytics() {
        // Google Analytics 4 setup
        // Replace GA_MEASUREMENT_ID with actual measurement ID
        const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX';
        
        // Load Google Analytics script
        const script = document.createElement('script');
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
        document.head.appendChild(script);

        // Initialize gtag
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', GA_MEASUREMENT_ID, {
            page_title: document.title,
            page_location: window.location.href
        });
    }

    /**
     * Setup event tracking
     */
    setupEventTracking() {
        // Track portfolio filter clicks
        document.addEventListener('click', (e) => {
            if (e.target.matches('.portfolio-filter button')) {
                this.trackEvent('portfolio_filter', e.target.textContent.trim());
            }
        });

        // Track contact form submissions
        document.addEventListener('submit', (e) => {
            if (e.target.matches('#contact-form')) {
                this.trackEvent('contact_form_submit', 'form_submission');
            }
        });

        // Track smooth scroll navigation
        document.addEventListener('click', (e) => {
            if (e.target.matches('a[href^="#"]')) {
                const target = e.target.getAttribute('href').substring(1);
                this.trackEvent('smooth_scroll', target);
            }
        });
    }

    /**
     * Track custom event
     */
    trackEvent(eventName, eventValue) {
        if (typeof gtag !== 'undefined') {
            gtag('event', eventName, {
                event_category: 'engagement',
                event_label: eventValue
            });
        }
        
        // Store event locally
        this.events.push({
            name: eventName,
            value: eventValue,
            timestamp: new Date().toISOString()
        });
    }

    /**
     * Track page view
     */
    trackPageView(pageName) {
        if (typeof gtag !== 'undefined') {
            gtag('event', 'page_view', {
                page_title: pageName,
                page_location: window.location.href
            });
        }
    }

    /**
     * Get analytics data
     */
    getAnalyticsData() {
        return {
            events: this.events,
            isInitialized: this.isInitialized,
            timestamp: new Date().toISOString()
        };
    }
}

export default AnalyticsService;