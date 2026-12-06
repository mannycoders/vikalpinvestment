/**
 * Contact View
 * Handles contact form display and interactions
 */
class ContactView {
    constructor() {
        this.form = document.querySelector('#contact-form');
        this.inputs = this.form ? this.form.querySelectorAll('input, textarea') : [];
    }

    /**
     * Initialize contact form
     */
    initializeForm() {
        if (!this.form) return;

        this.setupFormValidation();
        this.bindFormEvents();
        this.enhanceFormInputs();
    }

    /**
     * Setup form validation
     */
    setupFormValidation() {
        this.inputs.forEach(input => {
            input.addEventListener('blur', () => {
                this.validateField(input);
            });

            input.addEventListener('input', () => {
                this.clearFieldError(input);
            });
        });
    }

    /**
     * Bind form events
     */
    bindFormEvents() {
        if (this.form) {
            this.form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFormSubmit();
            });
        }
    }

    /**
     * Enhance form inputs
     */
    enhanceFormInputs() {
        this.inputs.forEach(input => {
            // Add floating label effect
            this.setupFloatingLabel(input);
            
            // Add character count for textarea
            if (input.tagName === 'TEXTAREA') {
                this.setupCharacterCount(input);
            }
        });
    }

    /**
     * Setup floating label effect
     */
    setupFloatingLabel(input) {
        const wrapper = input.closest('.form-group') || input.parentElement;
        const label = wrapper.querySelector('label');
        
        if (label) {
            input.addEventListener('focus', () => {
                wrapper.classList.add('focused');
            });
            
            input.addEventListener('blur', () => {
                if (!input.value) {
                    wrapper.classList.remove('focused');
                }
            });
            
            // Check if input has value on load
            if (input.value) {
                wrapper.classList.add('focused');
            }
        }
    }

    /**
     * Setup character count for textarea
     */
    setupCharacterCount(textarea) {
        const maxLength = textarea.getAttribute('maxlength') || 500;
        const counter = document.createElement('small');
        counter.className = 'text-muted character-count';
        counter.textContent = `0/${maxLength}`;
        
        textarea.parentElement.appendChild(counter);
        
        textarea.addEventListener('input', () => {
            const length = textarea.value.length;
            counter.textContent = `${length}/${maxLength}`;
            
            if (length > maxLength * 0.9) {
                counter.classList.add('text-warning');
            } else {
                counter.classList.remove('text-warning');
            }
        });
    }

    /**
     * Handle form submission
     */
    handleFormSubmit() {
        if (this.validateForm()) {
            this.submitForm();
        } else {
            this.showFormErrors();
        }
    }

    /**
     * Validate form
     */
    validateForm() {
        let isValid = true;
        
        this.inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });
        
        return isValid;
    }

    /**
     * Validate individual field
     */
    validateField(input) {
        const value = input.value.trim();
        const fieldName = input.name;
        let isValid = true;
        let errorMessage = '';

        // Required field validation
        if (input.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = `${this.getFieldLabel(input)} is required`;
        }

        // Email validation
        if (fieldName === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        }

        // Length validation
        if (value) {
            const minLength = input.getAttribute('minlength');
            const maxLength = input.getAttribute('maxlength');
            
            if (minLength && value.length < parseInt(minLength)) {
                isValid = false;
                errorMessage = `${this.getFieldLabel(input)} must be at least ${minLength} characters`;
            }
            
            if (maxLength && value.length > parseInt(maxLength)) {
                isValid = false;
                errorMessage = `${this.getFieldLabel(input)} must not exceed ${maxLength} characters`;
            }
        }

        // Show/hide error
        if (isValid) {
            this.clearFieldError(input);
        } else {
            this.showFieldError(input, errorMessage);
        }

        return isValid;
    }

    /**
     * Get field label
     */
    getFieldLabel(input) {
        const label = input.closest('.form-group')?.querySelector('label');
        return label ? label.textContent.replace('*', '').trim() : input.name;
    }

    /**
     * Show field error
     */
    showFieldError(input, message) {
        this.clearFieldError(input);
        
        const errorElement = document.createElement('div');
        errorElement.className = 'invalid-feedback';
        errorElement.textContent = message;
        
        input.classList.add('is-invalid');
        input.parentElement.appendChild(errorElement);
    }

    /**
     * Clear field error
     */
    clearFieldError(input) {
        input.classList.remove('is-invalid');
        const errorElement = input.parentElement.querySelector('.invalid-feedback');
        if (errorElement) {
            errorElement.remove();
        }
    }

    /**
     * Show form errors
     */
    showFormErrors() {
        const firstInvalidField = this.form.querySelector('.is-invalid');
        if (firstInvalidField) {
            firstInvalidField.focus();
            firstInvalidField.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    /**
     * Submit form
     */
    async submitForm() {
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData.entries());
        
        try {
            this.showLoadingState();
            
            // Simulate API call
            await this.simulateSubmission(data);
            
            this.showSuccessMessage();
            this.resetForm();
            
        } catch (error) {
            this.showErrorMessage('Failed to send message. Please try again.');
        } finally {
            this.hideLoadingState();
        }
    }

    /**
     * Simulate form submission
     */
    async simulateSubmission(data) {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Simulate success
        console.log('Form submitted:', data);
        return { success: true };
    }

    /**
     * Show loading state
     */
    showLoadingState() {
        const submitButton = this.form.querySelector('button[type="submit"]');
        if (submitButton) {
            submitButton.disabled = true;
            submitButton.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';
        }
    }

    /**
     * Hide loading state
     */
    hideLoadingState() {
        const submitButton = this.form.querySelector('button[type="submit"]');
        if (submitButton) {
            submitButton.disabled = false;
            submitButton.innerHTML = 'Send Message';
        }
    }

    /**
     * Show success message
     */
    showSuccessMessage() {
        this.showAlert('success', 'Thank you! Your message has been sent successfully.');
    }

    /**
     * Show error message
     */
    showErrorMessage(message) {
        this.showAlert('danger', message);
    }

    /**
     * Show alert
     */
    showAlert(type, message) {
        const alertContainer = document.querySelector('.alert-container') || this.createAlertContainer();
        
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
     * Create alert container
     */
    createAlertContainer() {
        const container = document.createElement('div');
        container.className = 'alert-container position-fixed';
        container.style.cssText = 'top: 20px; right: 20px; z-index: 9999; max-width: 400px;';
        document.body.appendChild(container);
        return container;
    }

    /**
     * Reset form
     */
    resetForm() {
        this.form.reset();
        this.inputs.forEach(input => {
            this.clearFieldError(input);
            const wrapper = input.closest('.form-group');
            if (wrapper) {
                wrapper.classList.remove('focused');
            }
        });
    }
}

export default ContactView;