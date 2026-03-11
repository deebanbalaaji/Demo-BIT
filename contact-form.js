/**
 * NexaTech — Contact Form Handler
 * Client-side validation and submission handling.
 */

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', handleSubmit);

    // Clear error on input
    form.querySelectorAll('input, select, textarea').forEach(field => {
        field.addEventListener('input', () => clearFieldError(field));
        field.addEventListener('change', () => clearFieldError(field));
    });
});

/**
 * Handle form submission
 */
function handleSubmit(e) {
    e.preventDefault();
    clearAllErrors();

    const form = e.target;
    const isValid = validateForm(form);

    if (isValid) {
        // Simulate form submission (replace with actual API call)
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Sending...
        `;

        // Simulate network delay
        setTimeout(() => {
            form.reset();
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            showToast('Message sent successfully! We\'ll get back to you within 4 business hours.', 'success');
        }, 1500);
    }
}

/**
 * Validate all required form fields
 * @returns {boolean}
 */
function validateForm(form) {
    let isValid = true;

    // First Name
    const firstName = form.querySelector('#firstName');
    if (!firstName.value.trim()) {
        showFieldError(firstName, 'First name is required');
        isValid = false;
    }

    // Last Name
    const lastName = form.querySelector('#lastName');
    if (!lastName.value.trim()) {
        showFieldError(lastName, 'Last name is required');
        isValid = false;
    }

    // Email
    const email = form.querySelector('#email');
    if (!email.value.trim()) {
        showFieldError(email, 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email.value.trim())) {
        showFieldError(email, 'Please enter a valid email address');
        isValid = false;
    }

    // Interest
    const interest = form.querySelector('#interest');
    if (!interest.value) {
        showFieldError(interest, 'Please select an option');
        isValid = false;
    }

    // Message
    const message = form.querySelector('#message');
    if (!message.value.trim()) {
        showFieldError(message, 'Message is required');
        isValid = false;
    } else if (message.value.trim().length < 10) {
        showFieldError(message, 'Message must be at least 10 characters');
        isValid = false;
    }

    return isValid;
}

/**
 * Show error message below a field
 */
function showFieldError(field, message) {
    field.classList.add('border-red-400', 'focus:ring-red-500');
    field.classList.remove('border-slate-300', 'focus:ring-blue-500');

    const errorEl = field.parentElement.querySelector('.field-error');
    if (errorEl) {
        errorEl.textContent = message;
        errorEl.classList.remove('hidden');
    }
}

/**
 * Clear error state from a field
 */
function clearFieldError(field) {
    field.classList.remove('border-red-400', 'focus:ring-red-500');
    field.classList.add('border-slate-300', 'focus:ring-blue-500');

    const errorEl = field.parentElement.querySelector('.field-error');
    if (errorEl) {
        errorEl.textContent = '';
        errorEl.classList.add('hidden');
    }
}

/**
 * Clear all error states
 */
function clearAllErrors() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.querySelectorAll('.field-error').forEach(el => {
        el.textContent = '';
        el.classList.add('hidden');
    });

    form.querySelectorAll('input, select, textarea').forEach(field => {
        field.classList.remove('border-red-400', 'focus:ring-red-500');
        field.classList.add('border-slate-300', 'focus:ring-blue-500');
    });
}

/**
 * Validate email format
 */
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

/**
 * Show toast notification
 */
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.className = `toast ${type} show`;

    setTimeout(() => {
        toast.classList.remove('show');
    }, 5000);
}
