/**
 * SEO Service
 * Handles all SEO-related functionality
 */
class SEOService {
    constructor(config) {
        this.config = config;
        this.metaTags = {};
    }

    /**
     * Initialize SEO
     */
    initialize() {
        this.setupMetaTags();
        this.setupStructuredData();
        this.setupOpenGraph();
        this.setupTwitterCards();
        this.optimizeImages();
        this.setupCanonicalURL();
    }

    /**
     * Setup meta tags
     */
    setupMetaTags() {
        this.updateMetaTag('title', this.config.title);
        this.updateMetaTag('description', this.config.description);
        this.updateMetaTag('keywords', this.config.keywords);
        this.updateMetaTag('author', 'Vikalp Investment');
        this.updateMetaTag('robots', 'index, follow');
        this.updateMetaTag('viewport', 'width=device-width, initial-scale=1.0');
    }

    /**
     * Setup structured data (JSON-LD)
     */
    setupStructuredData() {
        const structuredData = {
            "@context": "https://schema.org",
            "@type": "FinancialService",
            "name": "Vikalp Investment",
            "description": this.config.description,
            "url": this.config.canonicalUrl || window.location.origin,
            "logo": this.config.ogImage
        };

        this.injectStructuredData(structuredData);
    }

    /**
     * Setup Open Graph tags
     */
    setupOpenGraph() {
        this.updateMetaTag('og:title', this.config.title, 'property');
        this.updateMetaTag('og:description', this.config.description, 'property');
        this.updateMetaTag('og:image', this.config.ogImage, 'property');
        this.updateMetaTag('og:url', this.config.canonicalUrl || window.location.href, 'property');
        this.updateMetaTag('og:type', 'website', 'property');
        this.updateMetaTag('og:site_name', 'Vikalp Investment', 'property');
    }

    /**
     * Setup Twitter Card tags
     */
    setupTwitterCards() {
        this.updateMetaTag('twitter:card', 'summary_large_image');
        this.updateMetaTag('twitter:title', this.config.title);
        this.updateMetaTag('twitter:description', this.config.description);
        this.updateMetaTag('twitter:image', this.config.ogImage);
    }

    /**
     * Optimize images for SEO
     */
    optimizeImages() {
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            if (!img.alt) {
                img.alt = this.generateAltText(img.src);
            }
            if (!img.loading) {
                img.loading = 'lazy';
            }
        });
    }

    /**
     * Setup canonical URL
     */
    setupCanonicalURL() {
        let canonical = document.querySelector('link[rel="canonical"]');
        if (!canonical) {
            canonical = document.createElement('link');
            canonical.rel = 'canonical';
            document.head.appendChild(canonical);
        }
        canonical.href = this.config.canonicalUrl || window.location.href;
    }

    /**
     * Update meta tag
     */
    updateMetaTag(name, content, attribute = 'name') {
        let meta = document.querySelector(`meta[${attribute}="${name}"]`);
        if (!meta) {
            meta = document.createElement('meta');
            meta.setAttribute(attribute, name);
            document.head.appendChild(meta);
        }
        meta.setAttribute('content', content);
    }

    /**
     * Inject structured data
     */
    injectStructuredData(data) {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify(data);
        document.head.appendChild(script);
    }

    /**
     * Generate alt text for images
     */
    generateAltText(src) {
        const filename = src.split('/').pop().split('.')[0];
        return filename.replace(/[-_]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    }

    /**
     * Update page title dynamically
     */
    updatePageTitle(section) {
        const titles = {
            'about': 'About Us - Vikalp Investment',
            'services': 'Our Services - Vikalp Investment',
            'portfolio': 'Portfolio - Vikalp Investment',
            'team': 'Our Team - Vikalp Investment',
            'contact': 'Contact Us - Vikalp Investment'
        };
        
        const title = titles[section] || this.config.title;
        document.title = title;
        this.updateMetaTag('og:title', title, 'property');
    }
}

export default SEOService;
