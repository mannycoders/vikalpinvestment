/**
 * Navbar View
 * Handles navigation bar functionality
 */
class NavbarView {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.mobileToggle = document.querySelector('.mobile-nav-toggle');
        this.mobileNav = document.querySelector('.mobile-nav');
        this.navLinks = document.querySelectorAll('.navbar-nav a');
    }

    /**
     * Initialize navbar
     */
    initialize() {
        this.setupScrollEffect();
        this.setupMobileMenu();
        this.setupActiveLink();
        this.setupSmoothScroll();
    }

    /**
     * Setup scroll effect on navbar
     */
    setupScrollEffect() {
        if (!this.navbar) return;

        let lastScrollTop = 0;
        
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > 100) {
                this.navbar.classList.add('navbar-scrolled');
            } else {
                this.navbar.classList.remove('navbar-scrolled');
            }

            // Hide/show navbar on scroll
            if (scrollTop > lastScrollTop && scrollTop > 200) {
                this.navbar.style.transform = 'translateY(-100%)';
            } else {
                this.navbar.style.transform = 'translateY(0)';
            }
            
            lastScrollTop = scrollTop;
        });
    }

    /**
     * Setup mobile menu functionality
     */
    setupMobileMenu() {
        if (!this.mobileToggle || !this.mobileNav) return;

        this.mobileToggle.addEventListener('click', () => {
            this.toggleMobileMenu();
        });

        // Close mobile menu when clicking on links
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.closeMobileMenu();
            });
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.mobileNav.contains(e.target) && !this.mobileToggle.contains(e.target)) {
                this.closeMobileMenu();
            }
        });
    }

    /**
     * Toggle mobile menu
     */
    toggleMobileMenu() {
        this.mobileNav.classList.toggle('mobile-nav-active');
        this.mobileToggle.classList.toggle('bi-list');
        this.mobileToggle.classList.toggle('bi-x');
        
        // Prevent body scroll when menu is open
        if (this.mobileNav.classList.contains('mobile-nav-active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }

    /**
     * Close mobile menu
     */
    closeMobileMenu() {
        this.mobileNav.classList.remove('mobile-nav-active');
        this.mobileToggle.classList.add('bi-list');
        this.mobileToggle.classList.remove('bi-x');
        document.body.style.overflow = '';
    }

    /**
     * Setup active link highlighting
     */
    setupActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        
        window.addEventListener('scroll', () => {
            const scrollPos = window.scrollY + 100;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');
                
                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                    this.setActiveLink(sectionId);
                }
            });
        });
    }

    /**
     * Set active navigation link
     */
    setActiveLink(sectionId) {
        this.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${sectionId}`) {
                link.classList.add('active');
            }
        });
    }

    /**
     * Setup smooth scroll for navigation links
     */
    setupSmoothScroll() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                
                if (href.startsWith('#')) {
                    e.preventDefault();
                    const targetId = href.substring(1);
                    const targetElement = document.getElementById(targetId);
                    
                    if (targetElement) {
                        const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
                        
                        window.scrollTo({
                            top: offsetTop,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
    }

    /**
     * Update navbar brand
     */
    updateBrand(brandName, logoUrl) {
        const brandElement = this.navbar.querySelector('.navbar-brand');
        if (brandElement) {
            brandElement.innerHTML = `
                <img src="${logoUrl}" alt="${brandName} Logo" class="logo">
                <span class="brand-name">${brandName}</span>
            `;
        }
    }
}

export default NavbarView;