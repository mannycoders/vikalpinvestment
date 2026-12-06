import AppConfig from '../config/app.config.js';

/**
 * Contact Service
 * Handles contact form and communication
 */
class ContactService {
    constructor(config = AppConfig.contact) {
        this.formData = {};
        this.endpoint = config?.googleSheetsWebAppUrl?.trim() || '';
        this.responseFrame = null;
        this.pendingSubmission = null;

        window.addEventListener('message', (event) => {
            if (!this.pendingSubmission || event.source !== this.responseFrame?.contentWindow) return;

            const result = event.data;
            if (!result || result.type !== 'sheet-enquiry-result' || result.nonce !== this.pendingSubmission.nonce) return;

            clearTimeout(this.pendingSubmission.timeout);
            const { resolve } = this.pendingSubmission;
            this.pendingSubmission = null;
            resolve(result);
        });
    }

    /**
     * Handle form submission
     */
    handleFormSubmission(form) {
        const formData = this.collectFormData(form);
        
        if (this.validateFormData(formData)) {
            this.submitForm(form, formData);
        } else {
            this.showValidationErrors(form);
        }
    }

    /**
     * Collect form data
     */
    collectFormData(form) {
        const formData = new FormData(form);
        return {
            name: formData.get('name'),
            email: formData.get('email'),
            enquiry: formData.get('enquiry'),
            message: formData.get('message')
        };
    }

    /**
     * Validate form data
     */
    validateFormData(data) {
        const errors = [];

        if (!data.name || data.name.trim().length < 2) {
            errors.push('Name must be at least 2 characters long');
        }

        if (!data.email || !this.isValidEmail(data.email)) {
            errors.push('Please enter a valid email address');
        }

        if (!data.enquiry || data.enquiry.trim().length < 5) {
            errors.push('Enquiry must be at least 5 characters long');
        }

        if (!data.message || data.message.trim().length < 10) {
            errors.push('Message must be at least 10 characters long');
        }

        return errors.length === 0;
    }

    /**
     * Validate email format
     */
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Submit form
     */
    async submitForm(form, data) {
        try {
            this.showLoadingState(form);
            const response = await this.sendToGoogleSheet(form);
            if (response.success) {
                this.showSuccessMessage();
                this.resetForm(form);
            } else {
                this.showErrorMessage(response.message);
            }
        } catch (error) {
            this.showErrorMessage(error.message || 'We could not save your enquiry. Please try again or contact us by phone.');
            console.error('Form submission error:', error);
        } finally {
            this.hideLoadingState(form);
        }
    }

    /**
     * Submit the form to the deployed Google Apps Script web app.
     */
    sendToGoogleSheet(form) {
        if (!this.endpoint) {
            return Promise.reject(new Error('The enquiry form is not connected to Google Sheets yet. Please contact us by phone or email.'));
        }
        if (!/^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec$/.test(this.endpoint)) {
            return Promise.reject(new Error('The Google Sheets connection URL is invalid. Please contact us by phone or email.'));
        }

        if (!this.responseFrame) {
            this.responseFrame = document.createElement('iframe');
            this.responseFrame.name = 'google-sheets-enquiry-response';
            this.responseFrame.title = 'Enquiry submission response';
            this.responseFrame.hidden = true;
            document.body.appendChild(this.responseFrame);
        }

        const nonce = (window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`);
        const requestId = document.createElement('input');
        requestId.type = 'hidden';
        requestId.name = 'requestId';
        requestId.value = nonce;
        form.appendChild(requestId);

        const originalAction = form.action;
        const originalMethod = form.method;
        const originalTarget = form.target;

        return new Promise((resolve, reject) => {
            const timeout = setTimeout(() => {
                this.pendingSubmission = null;
                reject(new Error('The enquiry could not be confirmed as saved. Please try again or contact us by phone.'));
            }, 25000);
            this.pendingSubmission = { nonce, resolve, timeout };

            try {
                form.action = this.endpoint;
                form.method = 'post';
                form.target = this.responseFrame.name;
                HTMLFormElement.prototype.submit.call(form);
            } catch (error) {
                clearTimeout(timeout);
                this.pendingSubmission = null;
                reject(new Error('The enquiry could not be sent. Please try again or contact us by phone.'));
            } finally {
                form.action = originalAction;
                form.method = originalMethod;
                form.target = originalTarget;
                requestId.remove();
            }
        });
    }

    /**
     * Show loading state
     */
    showLoadingState(form) {
        const submitButton = form.querySelector('button[type="submit"]');
        if (submitButton) {
            submitButton.disabled = true;
            submitButton.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';
        }
    }

    /**
     * Hide loading state
     */
    hideLoadingState(form) {
        const submitButton = form.querySelector('button[type="submit"]');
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
     * Show validation errors
     */
    showValidationErrors(form) {
        const errors = this.getValidationErrors(form);
        this.showAlert('warning', errors.join('<br>'));
    }

    /**
     * Get validation errors
     */
    getValidationErrors(form) {
        const formData = this.collectFormData(form);
        const errors = [];

        if (!formData.name || formData.name.trim().length < 2) {
            errors.push('Name must be at least 2 characters long');
        }

        if (!formData.email || !this.isValidEmail(formData.email)) {
            errors.push('Please enter a valid email address');
        }

        if (!formData.enquiry || formData.enquiry.trim().length < 5) {
            errors.push('Enquiry must be at least 5 characters long');
        }

        if (!formData.message || formData.message.trim().length < 10) {
            errors.push('Message must be at least 10 characters long');
        }

        return errors;
    }

    /**
     * Show alert message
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
        
        // Auto-remove after 5 seconds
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
    resetForm(form) {
        form.reset();
    }
}

export default ContactService;
