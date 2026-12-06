# Vikalp Investment - MVC Web Application

A professional investment services website built with clean MVC architecture and SEO optimization.

## 🏗️ Architecture

This project follows a clean Model-View-Controller (MVC) pattern with proper separation of concerns and ES6 modules.

### Directory Structure

```
Vikalp Investment/
├── index.html                 # Main entry point (redirects to view)
├── index.js                   # Main application entry point
├── package.json               # Project dependencies
├── sitemap.xml                # SEO sitemap
├── robots.txt                 # SEO robots file
├── README.md                  # Project documentation
├── model/                     # Data and Assets
│   └── assets/                # All static assets
│       ├── css/               # Stylesheets
│       ├── js/                # Template JavaScript
│       ├── img/               # Images
│       └── vendor/            # Third-party libraries
├── view/                      # HTML Templates
│   └── index.html             # Main application view
└── controller/                # Business Logic
    └── src/
        ├── config/
        │   └── app.config.js  # Application configuration
        ├── controllers/
        │   └── AppController.js # Main application controller
        ├── models/
        │   ├── PortfolioModel.js
        │   ├── ServicesModel.js
        │   ├── TeamModel.js
        │   └── TestimonialsModel.js
        ├── services/
        │   ├── SEOService.js
        │   ├── AnalyticsService.js
        │   ├── PortfolioService.js
        │   └── ContactService.js
        └── views/
            ├── NavbarView.js
            ├── HeroView.js
            ├── AboutView.js
            ├── ServicesView.js
            ├── PortfolioView.js
            ├── TeamView.js
            ├── TestimonialsView.js
            ├── ContactView.js
            └── FooterView.js
```

## 🚀 Features

### MVC Architecture
- **Models**: Handle data and business logic
- **Views**: Manage UI components and user interactions
- **Controllers**: Coordinate between models and views
- **Services**: Handle external integrations and utilities

### SEO Optimization
- Meta tags optimization
- Open Graph and Twitter Card support
- Structured data (JSON-LD)
- Sitemap.xml and robots.txt
- Canonical URLs
- Image optimization with alt tags

### Performance Features
- Lazy loading for images
- Smooth scrolling navigation
- AOS (Animate On Scroll) animations
- Responsive design
- Mobile-first approach

### Interactive Features
- Portfolio filtering with Isotope
- Contact form with validation
- Newsletter subscription
- Social media integration
- Analytics tracking

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Styling and animations
- **JavaScript (ES6+)**: MVC architecture and interactivity
- **Bootstrap 5**: Responsive framework
- **AOS**: Scroll animations
- **Isotope**: Portfolio filtering
- **Swiper**: Carousel functionality
- **GLightbox**: Image lightbox

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🔧 Configuration

### App Configuration
Edit `src/config/app.config.js` to customize:
- SEO settings
- API endpoints
- Analytics configuration
- Feature flags
- Performance settings

### SEO Settings
- Update meta tags in `index.html`
- Modify structured data in `SEOService.js`
- Update sitemap.xml and robots.txt

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd vikalp-investment
   ```

2. **Open in browser**
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx http-server
   
   # Or simply open index.html in your browser
   ```

3. **Customize content**
   - Update company information in models
   - Modify styling in `assets/css/main.css`
   - Add your own images to `assets/img/`

## 📊 Analytics

The application includes Google Analytics 4 integration:
1. Update the measurement ID in `src/config/app.config.js`
2. Analytics events are automatically tracked for:
   - Portfolio filtering
   - Contact form submissions
   - Social media clicks
   - Smooth scroll navigation

## 🔒 Security

- No external dependencies that could be compromised
- Form validation on both client and server side
- XSS protection through proper input sanitization
- CSRF protection for forms

## 📈 Performance

- Optimized images with lazy loading
- Minified CSS and JavaScript
- Efficient DOM manipulation
- Caching strategies implemented
- Mobile-first responsive design

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support and questions, please contact:
- Email: info@vikalpinvestment.com
- Website: https://vikalpinvestment.com

---

**Vikalp Investment** - Your Trusted Investment Partner
