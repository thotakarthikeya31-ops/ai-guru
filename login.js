// Login/Signup JavaScript for AI Guru

document.addEventListener('DOMContentLoaded', function() {
    // Form switching
    window.switchForm = function(formType) {
        const loginForm = document.querySelector('.login-form');
        const signupForm = document.querySelector('.signup-form');

        if (formType === 'signup') {
            loginForm.classList.remove('active');
            signupForm.classList.add('active', 'slide-in-right');
            setTimeout(() => signupForm.classList.remove('slide-in-right'), 500);
        } else {
            signupForm.classList.remove('active');
            loginForm.classList.add('active', 'slide-in-left');
            setTimeout(() => loginForm.classList.remove('slide-in-left'), 500);
        }
    };

    // Password toggle visibility
    window.togglePassword = function(inputId) {
        const input = document.getElementById(inputId);
        const button = input.nextElementSibling;
        const icon = button.querySelector('i');

        if (input.type === 'password') {
            input.type = 'text';
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        } else {
            input.type = 'password';
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    };

    // Password strength checker
    function checkPasswordStrength(password) {
        let strength = 0;
        const feedback = [];

        if (password.length >= 8) strength++;
        else feedback.push('At least 8 characters');

        if (/[a-z]/.test(password)) strength++;
        else feedback.push('Lowercase letter');

        if (/[A-Z]/.test(password)) strength++;
        else feedback.push('Uppercase letter');

        if (/[0-9]/.test(password)) strength++;
        else feedback.push('Number');

        if (/[^A-Za-z0-9]/.test(password)) strength++;
        else feedback.push('Special character');

        return { strength, feedback };
    }

    // Update password strength indicator
    function updatePasswordStrength() {
        const password = document.getElementById('signupPassword').value;
        const strengthFill = document.getElementById('strengthFill');
        const strengthText = document.getElementById('strengthText');

        const { strength } = checkPasswordStrength(password);

        const percentage = (strength / 5) * 100;
        strengthFill.style.width = percentage + '%';

        if (strength === 0) {
            strengthFill.style.background = '#e5e7eb';
            strengthText.textContent = 'Password strength';
            strengthText.style.color = '#6b7280';
        } else if (strength <= 2) {
            strengthFill.style.background = '#ef4444';
            strengthText.textContent = 'Weak';
            strengthText.style.color = '#ef4444';
        } else if (strength <= 3) {
            strengthFill.style.background = '#f59e0b';
            strengthText.textContent = 'Fair';
            strengthText.style.color = '#f59e0b';
        } else if (strength <= 4) {
            strengthFill.style.background = '#3b82f6';
            strengthText.textContent = 'Good';
            strengthText.style.color = '#3b82f6';
        } else {
            strengthFill.style.background = '#10b981';
            strengthText.textContent = 'Strong';
            strengthText.style.color = '#10b981';
        }
    }

    // Listen for password input
    const signupPassword = document.getElementById('signupPassword');
    if (signupPassword) {
        signupPassword.addEventListener('input', updatePasswordStrength);
    }

    // Form validation
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function showError(input, message) {
        const formGroup = input.closest('.form-group');
        const errorElement = formGroup.querySelector('.error-message');
        errorElement.textContent = message;
        input.style.borderColor = '#ef4444';
    }

    function clearError(input) {
        const formGroup = input.closest('.form-group');
        const errorElement = formGroup.querySelector('.error-message');
        errorElement.textContent = '';
        input.style.borderColor = '#e5e7eb';
    }

    // Login form submission
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const email = document.getElementById('loginEmail');
            const password = document.getElementById('loginPassword');
            const submitBtn = this.querySelector('button[type="submit"]');
            const btnText = submitBtn.querySelector('.btn-text');
            const btnLoader = submitBtn.querySelector('.btn-loader');

            let isValid = true;

            // Validate email
            if (!email.value.trim()) {
                showError(email, 'Email is required');
                isValid = false;
            } else if (!validateEmail(email.value)) {
                showError(email, 'Please enter a valid email');
                isValid = false;
            } else {
                clearError(email);
            }

            // Validate password
            if (!password.value.trim()) {
                showError(password, 'Password is required');
                isValid = false;
            } else {
                clearError(password);
            }

            if (isValid) {
                // Show loading state
                btnText.style.display = 'none';
                btnLoader.style.display = 'flex';
                submitBtn.disabled = true;

                // Simulate API call
                setTimeout(() => {
                    // For demo purposes, accept any email/password combination
                    // In a real app, this would be an API call
                    localStorage.setItem('userLoggedIn', 'true');
                    localStorage.setItem('userEmail', email.value);

                    // Redirect to chat
                    window.location.href = '../chat/';
                }, 2000);
            }
        });
    }

    // Signup form submission
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const firstName = document.getElementById('firstName');
            const lastName = document.getElementById('lastName');
            const email = document.getElementById('signupEmail');
            const password = document.getElementById('signupPassword');
            const confirmPassword = document.getElementById('confirmPassword');
            const agreeTerms = document.getElementById('agreeTerms');
            const submitBtn = this.querySelector('button[type="submit"]');
            const btnText = submitBtn.querySelector('.btn-text');
            const btnLoader = submitBtn.querySelector('.btn-loader');

            let isValid = true;

            // Validate first name
            if (!firstName.value.trim()) {
                showError(firstName, 'First name is required');
                isValid = false;
            } else {
                clearError(firstName);
            }

            // Validate last name
            if (!lastName.value.trim()) {
                showError(lastName, 'Last name is required');
                isValid = false;
            } else {
                clearError(lastName);
            }

            // Validate email
            if (!email.value.trim()) {
                showError(email, 'Email is required');
                isValid = false;
            } else if (!validateEmail(email.value)) {
                showError(email, 'Please enter a valid email');
                isValid = false;
            } else {
                clearError(email);
            }

            // Validate password
            const { strength, feedback } = checkPasswordStrength(password.value);
            if (!password.value.trim()) {
                showError(password, 'Password is required');
                isValid = false;
            } else if (strength < 3) {
                showError(password, 'Password is too weak. ' + feedback.join(', '));
                isValid = false;
            } else {
                clearError(password);
            }

            // Validate confirm password
            if (!confirmPassword.value.trim()) {
                showError(confirmPassword, 'Please confirm your password');
                isValid = false;
            } else if (password.value !== confirmPassword.value) {
                showError(confirmPassword, 'Passwords do not match');
                isValid = false;
            } else {
                clearError(confirmPassword);
            }

            // Validate terms agreement
            if (!agreeTerms.checked) {
                const termsLabel = agreeTerms.closest('.checkbox-container');
                termsLabel.style.color = '#ef4444';
                isValid = false;
            } else {
                const termsLabel = agreeTerms.closest('.checkbox-container');
                termsLabel.style.color = '#374151';
            }

            if (isValid) {
                // Show loading state
                btnText.style.display = 'none';
                btnLoader.style.display = 'flex';
                submitBtn.disabled = true;

                // Simulate API call
                setTimeout(() => {
                    // For demo purposes, create account successfully
                    // In a real app, this would be an API call
                    localStorage.setItem('userLoggedIn', 'true');
                    localStorage.setItem('userEmail', email.value);
                    localStorage.setItem('userName', firstName.value + ' ' + lastName.value);

                    // Redirect to chat
                    window.location.href = '../chat/';
                }, 2000);
            }
        });
    }

    // Social login functions (placeholders)
    window.loginWithGoogle = function() {
        // In a real app, this would integrate with Google OAuth
        alert('Google login would be implemented here');
    };

    window.loginWithGithub = function() {
        // In a real app, this would integrate with GitHub OAuth
        alert('GitHub login would be implemented here');
    };

    window.signupWithGoogle = function() {
        // In a real app, this would integrate with Google OAuth
        alert('Google signup would be implemented here');
    };

    window.signupWithGithub = function() {
        // In a real app, this would integrate with GitHub OAuth
        alert('GitHub signup would be implemented here');
    };

    // Check if user is already logged in
    if (localStorage.getItem('userLoggedIn') === 'true') {
        // If already logged in, redirect to chat
        // Comment out for development
        // window.location.href = '../chat/';
    }

    // Add input focus effects
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
        });

        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });

    // Animate background elements
    const particles = document.querySelectorAll('.particle');
    particles.forEach((particle, index) => {
        particle.style.animationDelay = `${index * 0.5}s`;
    });

    // Add loading animation to page load
    document.body.classList.add('fade-in');
});