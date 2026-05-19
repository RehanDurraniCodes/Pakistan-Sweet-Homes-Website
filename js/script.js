// ========================================
// PAKISTAN SWEET HOME - JAVASCRIPT
// ========================================

// ========================================
// NAVIGATION MENU TOGGLE
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.navbar')) {
            navLinks.classList.remove('active');
        }
    });
});

// ========================================
// FORM VALIDATION - DONATION FORM
// ========================================

const donationForm = document.getElementById('donate-form');
if (donationForm) {
    donationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (validateDonationForm()) {
            submitDonationForm();
        }
    });
}

function validateDonationForm() {
    let isValid = true;

    // Get form fields
    const name = document.getElementById('donor-name');
    const email = document.getElementById('donor-email');
    const amount = document.getElementById('donor-amount');
    const phone = document.getElementById('donor-phone');

    // Clear previous errors
    clearErrorMessages(['name-error', 'email-error', 'amount-error', 'phone-error']);
    removeErrorClasses([name, email, amount, phone]);

    // Validate Name
    if (!name.value.trim()) {
        showError('name-error', 'Full name is required');
        name.classList.add('error');
        isValid = false;
    } else if (name.value.trim().length < 3) {
        showError('name-error', 'Name must be at least 3 characters');
        name.classList.add('error');
        isValid = false;
    }

    // Validate Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
        showError('email-error', 'Email address is required');
        email.classList.add('error');
        isValid = false;
    } else if (!emailPattern.test(email.value.trim())) {
        showError('email-error', 'Please enter a valid email address');
        email.classList.add('error');
        isValid = false;
    }

    // Validate Amount
    if (!amount.value) {
        showError('amount-error', 'Please enter a donation amount');
        amount.classList.add('error');
        isValid = false;
    } else if (parseInt(amount.value) < 100) {
        showError('amount-error', 'Minimum donation amount is PKR 100');
        amount.classList.add('error');
        isValid = false;
    }

    // Validate Phone
    const phonePattern = /^[\d\s\-\+()]{10,}$/;
    if (!phone.value.trim()) {
        showError('phone-error', 'Phone number is required');
        phone.classList.add('error');
        isValid = false;
    } else if (!phonePattern.test(phone.value.trim())) {
        showError('phone-error', 'Please enter a valid phone number');
        phone.classList.add('error');
        isValid = false;
    }

    return isValid;
}

function submitDonationForm() {
    const form = document.getElementById('donate-form');
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message show';
    successDiv.innerHTML = `
        <strong>Thank You!</strong> Your donation of PKR ${document.getElementById('donor-amount').value} has been received.
        A confirmation email will be sent to ${document.getElementById('donor-email').value}
    `;

    form.parentNode.insertBefore(successDiv, form);

    // Reset form
    form.reset();

    // Remove success message after 5 seconds
    setTimeout(() => {
        successDiv.classList.remove('show');
        setTimeout(() => successDiv.remove(), 300);
    }, 5000);

    console.log('Donation submitted:', {
        name: document.getElementById('donor-name').value,
        email: document.getElementById('donor-email').value,
        amount: document.getElementById('donor-amount').value,
        phone: document.getElementById('donor-phone').value,
        message: document.getElementById('donor-message').value
    });
}

// ========================================
// FORM VALIDATION - SPONSORSHIP FORM
// ========================================

const sponsorForm = document.getElementById('sponsor-form');
if (sponsorForm) {
    sponsorForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (validateSponsorshipForm()) {
            submitSponsorshipForm();
        }
    });

    // Password validation on input
    const passwordInput = document.getElementById('sponsor-password');
    if (passwordInput) {
        passwordInput.addEventListener('input', validatePassword);
    }
}

function validatePassword() {
    const password = document.getElementById('sponsor-password').value;

    // Check length (8+ characters)
    const lengthCheck = document.getElementById('length-check');
    if (password.length >= 8) {
        lengthCheck.classList.add('valid');
        lengthCheck.classList.remove('invalid');
        lengthCheck.innerHTML = '✓ At least 8 characters';
    } else {
        lengthCheck.classList.add('invalid');
        lengthCheck.classList.remove('valid');
        lengthCheck.innerHTML = '✗ At least 8 characters';
    }

    // Check uppercase letter
    const uppercaseCheck = document.getElementById('uppercase-check');
    if (/[A-Z]/.test(password)) {
        uppercaseCheck.classList.add('valid');
        uppercaseCheck.classList.remove('invalid');
        uppercaseCheck.innerHTML = '✓ One uppercase letter';
    } else {
        uppercaseCheck.classList.add('invalid');
        uppercaseCheck.classList.remove('valid');
        uppercaseCheck.innerHTML = '✗ One uppercase letter';
    }

    // Check number
    const numberCheck = document.getElementById('number-check');
    if (/[0-9]/.test(password)) {
        numberCheck.classList.add('valid');
        numberCheck.classList.remove('invalid');
        numberCheck.innerHTML = '✓ One number';
    } else {
        numberCheck.classList.add('invalid');
        numberCheck.classList.remove('valid');
        numberCheck.innerHTML = '✗ One number';
    }

    // Check special character
    const specialCheck = document.getElementById('special-check');
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
        specialCheck.classList.add('valid');
        specialCheck.classList.remove('invalid');
        specialCheck.innerHTML = '✓ One special character';
    } else {
        specialCheck.classList.add('invalid');
        specialCheck.classList.remove('valid');
        specialCheck.innerHTML = '✗ One special character';
    }
}

function validateSponsorshipForm() {
    let isValid = true;

    // Get form fields
    const name = document.getElementById('sponsor-name');
    const email = document.getElementById('sponsor-email');
    const password = document.getElementById('sponsor-password');
    const confirm = document.getElementById('sponsor-confirm');
    const amount = document.getElementById('sponsor-amount');

    // Clear previous errors
    clearErrorMessages([
        'sponsor-name-error',
        'sponsor-email-error',
        'sponsor-password-error',
        'sponsor-confirm-error',
        'sponsor-amount-error'
    ]);
    removeErrorClasses([name, email, password, confirm, amount]);

    // Validate Name
    if (!name.value.trim()) {
        showError('sponsor-name-error', 'Full name is required');
        name.classList.add('error');
        isValid = false;
    } else if (name.value.trim().length < 3) {
        showError('sponsor-name-error', 'Name must be at least 3 characters');
        name.classList.add('error');
        isValid = false;
    }

    // Validate Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
        showError('sponsor-email-error', 'Email address is required');
        email.classList.add('error');
        isValid = false;
    } else if (!emailPattern.test(email.value.trim())) {
        showError('sponsor-email-error', 'Please enter a valid email address');
        email.classList.add('error');
        isValid = false;
    }

    // Validate Password
    const passwordRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
    if (!password.value) {
        showError('sponsor-password-error', 'Password is required');
        password.classList.add('error');
        isValid = false;
    } else if (!passwordRegex.test(password.value)) {
        showError('sponsor-password-error', 'Password must contain 8+ chars, uppercase, number, and special character');
        password.classList.add('error');
        isValid = false;
    }

    // Validate Confirm Password
    if (!confirm.value) {
        showError('sponsor-confirm-error', 'Please confirm your password');
        confirm.classList.add('error');
        isValid = false;
    } else if (confirm.value !== password.value) {
        showError('sponsor-confirm-error', 'Passwords do not match');
        confirm.classList.add('error');
        isValid = false;
    }

    // Validate Amount
    if (!amount.value) {
        showError('sponsor-amount-error', 'Please select a sponsorship amount');
        amount.classList.add('error');
        isValid = false;
    }

    return isValid;
}

function submitSponsorshipForm() {
    const form = document.getElementById('sponsor-form');
    const successDiv = document.createElement('div');
    const selectedAmount = document.getElementById('sponsor-amount');
    const amountLabel = selectedAmount.options[selectedAmount.selectedIndex].text;

    successDiv.className = 'success-message show';
    successDiv.innerHTML = `
        <strong>Welcome Sponsor!</strong> Your sponsorship registration at ${amountLabel} per month has been received.
        A confirmation email has been sent to ${document.getElementById('sponsor-email').value}.
        You will soon be matched with a child to support!
    `;

    form.parentNode.insertBefore(successDiv, form);

    // Reset form
    form.reset();
    // Reset password requirements display
    document.querySelectorAll('.password-requirements small').forEach(el => {
        el.classList.remove('valid');
        el.classList.add('invalid');
    });

    // Remove success message after 5 seconds
    setTimeout(() => {
        successDiv.classList.remove('show');
        setTimeout(() => successDiv.remove(), 300);
    }, 5000);

    console.log('Sponsorship submitted:', {
        name: document.getElementById('sponsor-name').value,
        email: document.getElementById('sponsor-email').value,
        amount: document.getElementById('sponsor-amount').value
    });
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
    }
}

function clearErrorMessages(elementIds) {
    elementIds.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = '';
        }
    });
}

function removeErrorClasses(elements) {
    elements.forEach(element => {
        if (element) {
            element.classList.remove('error');
        }
    });
}

// ========================================
// SMOOTH SCROLLING
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// SCROLL ANIMATIONS
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.6s ease-in-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.program-card, .gallery-item, .contact-item').forEach(element => {
    observer.observe(element);
});

// ========================================
// ACTIVE NAVIGATION HIGHLIGHTING
// ========================================

window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ========================================
// PREVENT FORM SUBMISSION ON BUTTON CLICK (if needed elsewhere)
// ========================================

document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', (e) => {
        if (!button.closest('form')) {
            e.preventDefault();
        }
    });
});

// ========================================
// CONSOLE LOG ON PAGE LOAD
// ========================================

console.log('Pakistan Sweet Home Website Loaded Successfully!');
console.log('Made with ❤️ for orphans in Pakistan');
