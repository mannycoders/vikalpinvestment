/**
 * Application Configuration
 * Central configuration for the Vikalp Investment application
 */
const AppConfig = {
    // Application metadata
    app: {
        name: 'Vikalp Investment',
        version: '1.0.0',
        description: 'Professional investment services with expert guidance',
        author: 'Vikalp Investment Team',
        url: window.location.origin
    },

    // SEO Configuration
    seo: {
        title: 'Vikalp Investment - Your Trusted Investment Partner',
        description: 'Professional investment services with expert guidance. Maximize your returns with Vikalp Investment.',
        keywords: 'investment, broker, financial services, portfolio management, wealth management, investment advice',
        ogImage: 'https://vikalpinvestment.com/model/assets/img/logo.png',
        twitterCard: 'summary_large_image',
        canonicalUrl: 'https://vikalpinvestment.com/view/'
    },

    // API Configuration
    api: {
        baseUrl: '/api',
        timeout: 5000,
        retryAttempts: 3,
        endpoints: {
            contact: '/contact',
            newsletter: '/newsletter',
            portfolio: '/portfolio',
            services: '/services'
        }
    },

    // Analytics Configuration
    analytics: {
        googleAnalytics: {
            measurementId: 'G-XXXXXXXXXX', // Replace with actual GA4 measurement ID
            enabled: true
        },
        events: {
            portfolioFilter: 'portfolio_filter',
            contactForm: 'contact_form_submit',
            newsletterSignup: 'newsletter_signup',
            socialClick: 'social_link_click',
            smoothScroll: 'smooth_scroll'
        }
    },

    // Animation Configuration
    animation: {
        duration: 300,
        easing: 'ease-in-out',
        aos: {
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            offset: 100
        }
    },

    // Portfolio Configuration
    portfolio: {
        itemsPerPage: 12,
        filterAnimationDuration: 300,
        categories: ['all', 'app', 'books', 'branding', 'product']
    },

    // Contact Form Configuration
    contact: {
        // Set this to the deployed Google Apps Script web app URL ending in /exec.
        googleSheetsWebAppUrl: '',
        validation: {
            name: {
                minLength: 2,
                maxLength: 50,
                required: true
            },
            email: {
                required: true,
                pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
            },
            enquiry: {
                minLength: 5,
                maxLength: 100,
                required: true
            },
            message: {
                minLength: 10,
                maxLength: 1000,
                required: true
            }
        },
        messages: {
            success: 'Thank you! Your message has been sent successfully.',
            error: 'An error occurred. Please try again later.',
            validation: {
                required: 'This field is required',
                email: 'Please enter a valid email address',
                minLength: 'Must be at least {min} characters long',
                maxLength: 'Must not exceed {max} characters'
            }
        }
    },

    // Newsletter Configuration
    newsletter: {
        validation: {
            email: {
                required: true,
                pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
            }
        },
        messages: {
            success: 'Thank you for subscribing to our newsletter!',
            error: 'Failed to subscribe. Please try again.',
            validation: {
                email: 'Please enter a valid email address'
            }
        }
    },

    // Social Media Configuration
    social: {
        platforms: {
            twitter: {
                url: 'https://twitter.com/vikalpinvestment',
                icon: 'bi bi-twitter'
            },
            facebook: {
                url: 'https://facebook.com/vikalpinvestment',
                icon: 'bi bi-facebook'
            },
            instagram: {
                url: 'https://instagram.com/vikalpinvestment',
                icon: 'bi bi-instagram'
            },
            linkedin: {
                url: 'https://linkedin.com/company/vikalp-investment',
                icon: 'bi bi-linkedin'
            }
        }
    },

    // Performance Configuration
    performance: {
        lazyLoading: {
            enabled: true,
            threshold: 0.1
        },
        imageOptimization: {
            enabled: true,
            quality: 80,
            format: 'webp'
        },
        caching: {
            enabled: true,
            duration: 300000 // 5 minutes
        }
    },

    // Error Handling Configuration
    errorHandling: {
        showUserFriendlyErrors: true,
        logErrors: true,
        fallbackMessages: {
            network: 'Network error. Please check your connection.',
            server: 'Server error. Please try again later.',
            validation: 'Please check your input and try again.',
            unknown: 'An unexpected error occurred. Please try again.'
        }
    },

    // Feature Flags
    features: {
        portfolioFiltering: true,
        contactForm: true,
        newsletterSignup: true,
        socialSharing: true,
        analytics: true,
        animations: true,
        lazyLoading: true
    },

    // Development Configuration
    development: {
        debug: false,
        verboseLogging: false,
        mockApi: true
    }
};

// Export configuration
export default AppConfig;

// Also make it available globally for backward compatibility
if (typeof window !== 'undefined') {
    window.AppConfig = AppConfig;
}
