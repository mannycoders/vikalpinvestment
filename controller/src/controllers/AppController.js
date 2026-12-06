/**
 * Main Application Controller
 * Handles all business logic and coordinates between models and views
 */

// Import Models
import PortfolioModel from '../models/PortfolioModel.js';
import ServicesModel from '../models/ServicesModel.js';
import TeamModel from '../models/TeamModel.js';
import TestimonialsModel from '../models/TestimonialsModel.js';

// Import Services
import SEOService from '../services/SEOService.js';
import AnalyticsService from '../services/AnalyticsService.js';
import PortfolioService from '../services/PortfolioService.js';
import ContactService from '../services/ContactService.js';

// Import Views
import NavbarView from '../views/NavbarView.js';
import HeroView from '../views/HeroView.js';
import AboutView from '../views/AboutView.js';
import ServicesView from '../views/ServicesView.js';
import PortfolioView from '../views/PortfolioView.js';
import TeamView from '../views/TeamView.js';
import TestimonialsView from '../views/TestimonialsView.js';
import ContactView from '../views/ContactView.js';
import FooterView from '../views/FooterView.js';

class AppController {
    constructor() {
        this.models = {};
        this.services = {};
        this.views = {};
        this.config = {};
        this.init();
    }

    /**
     * Initialize the application
     */
    init() {
        this.loadConfig();
        this.initializeModels();
        this.initializeServices();
        this.initializeViews();
        this.bindEvents();
        this.startApplication();
    }

    /**
     * Load configuration
     */
    loadConfig() {
        this.config = {
            api: {
                baseUrl: '/api',
                timeout: 5000
            },
            seo: {
                title: 'Vikalp Investment - Your Trusted Investment Partner',
                description: 'Professional investment services with expert guidance. Maximize your returns with Vikalp Investment.',
                keywords: 'investment, broker, financial services, portfolio management, wealth management',
                ogImage: 'assets/img/logo.png'
            },
            animation: {
                duration: 300,
                easing: 'ease-in-out'
            }
        };
    }

    /**
     * Initialize data models
     */
    initializeModels() {
        this.models.portfolio = new PortfolioModel();
        this.models.services = new ServicesModel();
        this.models.team = new TeamModel();
        this.models.testimonials = new TestimonialsModel();
    }

    /**
     * Initialize services
     */
    initializeServices() {
        this.services.seo = new SEOService(this.config.seo);
        this.services.analytics = new AnalyticsService();
        this.services.portfolio = new PortfolioService(this.models.portfolio);
        this.services.contact = new ContactService();
    }

    /**
     * Initialize views
     */
    initializeViews() {
        this.views.navbar = new NavbarView();
        this.views.hero = new HeroView();
        this.views.about = new AboutView();
        this.views.services = new ServicesView();
        this.views.portfolio = new PortfolioView();
        this.views.team = new TeamView();
        this.views.testimonials = new TestimonialsView();
        this.views.contact = new ContactView();
        this.views.footer = new FooterView();
    }

    /**
     * Bind global events
     */
    bindEvents() {
        // SEO and analytics events
        this.services.seo.initialize();
        this.services.analytics.initialize();

        // Portfolio filtering
        this.bindPortfolioEvents();
        
        // Contact form
        this.bindContactEvents();
        
        // Smooth scrolling
        this.bindSmoothScrollEvents();
        
        // Mobile menu
        this.bindMobileMenuEvents();
    }

    /**
     * Start the application
     */
    startApplication() {
        // Initialize AOS animations
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 800,
                easing: 'ease-in-out',
                once: true
            });
        }

        // Initialize portfolio filtering
        this.services.portfolio.initializeFiltering();
        
        // Initialize testimonials carousel
        this.views.testimonials.initializeCarousel();
        
        // Contact form submission is bound once by bindContactEvents above.
        
        console.log('Vikalp Investment Application Started Successfully');
    }

    /**
     * Bind portfolio filtering events
     */
    bindPortfolioEvents() {
        const filterButtons = document.querySelectorAll('.portfolio-filter button');
        filterButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const filter = e.target.getAttribute('data-filter');
                this.services.portfolio.filterPortfolio(filter);
            });
        });
    }

    /**
     * Bind contact form events
     */
    bindContactEvents() {
        const contactForm = document.querySelector('#contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.services.contact.handleFormSubmission(contactForm);
            });
        }
    }

    /**
     * Bind smooth scroll events
     */
    bindSmoothScrollEvents() {
        const navLinks = document.querySelectorAll('a[href^="#"]');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    /**
     * Bind mobile menu events
     */
    bindMobileMenuEvents() {
        const mobileMenuToggle = document.querySelector('.mobile-nav-toggle');
        const mobileMenu = document.querySelector('.mobile-nav');
        
        if (mobileMenuToggle && mobileMenu) {
            mobileMenuToggle.addEventListener('click', () => {
                mobileMenu.classList.toggle('mobile-nav-active');
                mobileMenuToggle.classList.toggle('bi-list');
                mobileMenuToggle.classList.toggle('bi-x');
            });
        }
    }

    /**
     * Get application instance
     */
    static getInstance() {
        if (!AppController.instance) {
            AppController.instance = new AppController();
        }
        return AppController.instance;
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    AppController.getInstance();
});

export default AppController;
