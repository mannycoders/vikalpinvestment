/**
 * Vikalp Investment - Main Application Entry Point
 * MVC Architecture with clean separation of concerns
 * 
 * @author Vikalp Investment Team
 * @version 1.0.0
 */

// Import configuration
import AppConfig from './controller/src/config/app.config.js';

// Import Models
import PortfolioModel from './controller/src/models/PortfolioModel.js';
import ServicesModel from './controller/src/models/ServicesModel.js';
import TeamModel from './controller/src/models/TeamModel.js';
import TestimonialsModel from './controller/src/models/TestimonialsModel.js';

// Import Services
import SEOService from './controller/src/services/SEOService.js';
import AnalyticsService from './controller/src/services/AnalyticsService.js';
import PortfolioService from './controller/src/services/PortfolioService.js';
import ContactService from './controller/src/services/ContactService.js';

// Import Views
import NavbarView from './controller/src/views/NavbarView.js';
import HeroView from './controller/src/views/HeroView.js';
import AboutView from './controller/src/views/AboutView.js';
import ServicesView from './controller/src/views/ServicesView.js';
import PortfolioView from './controller/src/views/PortfolioView.js';
import TeamView from './controller/src/views/TeamView.js';
import TestimonialsView from './controller/src/views/TestimonialsView.js';
import ContactView from './controller/src/views/ContactView.js';
import FooterView from './controller/src/views/FooterView.js';

// Import Controllers
import AppController from './controller/src/controllers/AppController.js';

/**
 * Main Application Class
 * Coordinates all MVC components
 */
class VikalpInvestmentApp {
    constructor() {
        this.config = AppConfig;
        this.models = {};
        this.services = {};
        this.views = {};
        this.controller = null;
        this.isInitialized = false;
    }

    /**
     * Initialize the application
     */
    async init() {
        try {
            console.log('🚀 Initializing Vikalp Investment Application...');
            
            // Initialize models
            this.initializeModels();
            
            // Initialize services
            this.initializeServices();
            
            // Initialize views
            this.initializeViews();
            
            // Initialize main controller
            this.initializeController();
            
            // Start the application
            await this.start();
            
            this.isInitialized = true;
            console.log('✅ Vikalp Investment Application initialized successfully!');
            
        } catch (error) {
            console.error('❌ Failed to initialize application:', error);
            this.handleError(error);
        }
    }

    /**
     * Initialize data models
     */
    initializeModels() {
        console.log('📊 Initializing models...');
        
        this.models = {
            portfolio: new PortfolioModel(),
            services: new ServicesModel(),
            team: new TeamModel(),
            testimonials: new TestimonialsModel()
        };
        
        console.log('✅ Models initialized');
    }

    /**
     * Initialize services
     */
    initializeServices() {
        console.log('🔧 Initializing services...');
        
        this.services = {
            seo: new SEOService(this.config.seo),
            analytics: new AnalyticsService(),
            portfolio: new PortfolioService(this.models.portfolio),
            contact: new ContactService()
        };
        
        console.log('✅ Services initialized');
    }

    /**
     * Initialize views
     */
    initializeViews() {
        console.log('🎨 Initializing views...');
        
        this.views = {
            navbar: new NavbarView(),
            hero: new HeroView(),
            about: new AboutView(),
            services: new ServicesView(),
            portfolio: new PortfolioView(),
            team: new TeamView(),
            testimonials: new TestimonialsView(),
            contact: new ContactView(),
            footer: new FooterView()
        };
        
        console.log('✅ Views initialized');
    }

    /**
     * Initialize main controller
     */
    initializeController() {
        console.log('🎮 Initializing controller...');
        
        this.controller = new AppController({
            models: this.models,
            services: this.services,
            views: this.views,
            config: this.config
        });
        
        console.log('✅ Controller initialized');
    }

    /**
     * Start the application
     */
    async start() {
        console.log('🚀 Starting application...');
        
        // Initialize SEO
        this.services.seo.initialize();
        
        // Initialize analytics
        this.services.analytics.initialize();
        
        // Initialize all views
        Object.values(this.views).forEach(view => {
            if (view.initialize) {
                view.initialize();
            }
        });
        
        // Start main controller
        if (this.controller.start) {
            await this.controller.start();
        }
        
        console.log('✅ Application started');
    }

    /**
     * Handle application errors
     */
    handleError(error) {
        console.error('Application Error:', error);
        
        // Show user-friendly error message
        this.showErrorMessage('An error occurred while loading the application. Please refresh the page.');
        
        // Track error in analytics
        if (this.services.analytics) {
            this.services.analytics.trackEvent('application_error', error.message);
        }
    }

    /**
     * Show error message to user
     */
    showErrorMessage(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'alert alert-danger position-fixed';
        errorDiv.style.cssText = 'top: 20px; right: 20px; z-index: 9999; max-width: 400px;';
        errorDiv.innerHTML = `
            <strong>Error:</strong> ${message}
            <button type="button" class="btn-close" onclick="this.parentElement.remove()"></button>
        `;
        document.body.appendChild(errorDiv);
        
        // Auto-remove after 10 seconds
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.remove();
            }
        }, 10000);
    }

    /**
     * Get application instance
     */
    static getInstance() {
        if (!VikalpInvestmentApp.instance) {
            VikalpInvestmentApp.instance = new VikalpInvestmentApp();
        }
        return VikalpInvestmentApp.instance;
    }

    /**
     * Get application status
     */
    getStatus() {
        return {
            isInitialized: this.isInitialized,
            models: Object.keys(this.models),
            services: Object.keys(this.services),
            views: Object.keys(this.views),
            config: this.config
        };
    }
}

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', async () => {
    const app = VikalpInvestmentApp.getInstance();
    await app.init();
});

// Export for module usage
export default VikalpInvestmentApp;

// Make app globally available for debugging
window.VikalpInvestmentApp = VikalpInvestmentApp;
