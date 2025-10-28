// PetConnect Application JavaScript

// Application state
const AppState = {
    currentUser: null,
    isLoggedIn: false,
    userType: null
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize the application
function initializeApp() {
    setupNavbar();
    setupAuth();
    setupForms();
    setupUserTypeHandler();
    checkAuthStatus();
}

// Setup navigation functionality
function setupNavbar() {
    // Mobile burger menu toggle
    const navbarBurger = document.querySelector('.navbar-burger');
    const navbarMenu = document.querySelector('.navbar-menu');
    
    if (navbarBurger && navbarMenu) {
        navbarBurger.addEventListener('click', function() {
            navbarBurger.classList.toggle('is-active');
            navbarMenu.classList.toggle('is-active');
            
            // Add slide animation
            if (navbarMenu.classList.contains('is-active')) {
                navbarMenu.style.maxHeight = navbarMenu.scrollHeight + 'px';
            } else {
                navbarMenu.style.maxHeight = '0px';
            }
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!navbarBurger.contains(event.target) && !navbarMenu.contains(event.target)) {
                navbarBurger.classList.remove('is-active');
                navbarMenu.classList.remove('is-active');
                navbarMenu.style.maxHeight = '0px';
            }
        });
        
        // Close mobile menu when clicking on menu items
        const menuItems = navbarMenu.querySelectorAll('.navbar-item');
        menuItems.forEach(item => {
            item.addEventListener('click', function() {
                if (window.innerWidth <= 1023) {
                    navbarBurger.classList.remove('is-active');
                    navbarMenu.classList.remove('is-active');
                    navbarMenu.style.maxHeight = '0px';
                }
            });
        });
    }
    
    // Handle dropdown menus on mobile
    const dropdownItems = document.querySelectorAll('.navbar-item.has-dropdown');
    dropdownItems.forEach(item => {
        item.addEventListener('click', function(e) {
            if (window.innerWidth <= 1023) {
                e.preventDefault();
                this.classList.toggle('is-active');
            }
        });
    });
    
    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Navbar scroll behavior
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar');
    
    if (navbar && navbar.classList.contains('is-fixed-top')) {
        window.addEventListener('scroll', function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Add/remove shadow based on scroll position
            if (scrollTop > 10) {
                navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.15)';
            } else {
                navbar.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
            }
            
            lastScrollTop = scrollTop;
        });
    }
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 1023) {
            const navbarMenu = document.querySelector('.navbar-menu');
            const navbarBurger = document.querySelector('.navbar-burger');
            
            if (navbarMenu && navbarBurger) {
                navbarMenu.classList.remove('is-active');
                navbarBurger.classList.remove('is-active');
                navbarMenu.style.maxHeight = '';
            }
        }
    });
}

// Setup authentication UI
function setupAuth() {
    updateNavbarAuth();
}

// Update navbar based on authentication status
function updateNavbarAuth() {
    const navbarAuth = document.getElementById('navbar-auth');
    if (!navbarAuth) return;
    
    if (AppState.isLoggedIn) {
        navbarAuth.innerHTML = `
            <div class="navbar-item has-dropdown is-hoverable">
                <a class="navbar-link">
                    <span class="icon">
                        <i class="fas fa-user"></i>
                    </span>
                    <span>${AppState.currentUser || 'User'}</span>
                </a>
                <div class="navbar-dropdown">
                    <a class="navbar-item" href="#" onclick="showProfile()">
                        <span class="icon">
                            <i class="fas fa-user-circle"></i>
                        </span>
                        <span>Profile</span>
                    </a>
                    <a class="navbar-item" href="#" onclick="showDashboard()">
                        <span class="icon">
                            <i class="fas fa-tachometer-alt"></i>
                        </span>
                        <span>Dashboard</span>
                    </a>
                    <hr class="navbar-divider">
                    <a class="navbar-item" href="#" onclick="logout()">
                        <span class="icon">
                            <i class="fas fa-sign-out-alt"></i>
                        </span>
                        <span>Logout</span>
                    </a>
                </div>
            </div>
        `;
    } else {
        // Check current page to avoid self-referencing links
        const currentPath = window.location.pathname;
        let loginHref = 'pages/login.html';
        let registerHref = 'pages/register.html';
        
        if (currentPath.includes('/pages/')) {
            loginHref = 'login.html';
            registerHref = 'register.html';
        }
        
        navbarAuth.innerHTML = `
            <div class="navbar-item">
                <div class="buttons">
                    <a class="button is-primary" href="${registerHref}">
                        <span class="icon">
                            <i class="fas fa-user-plus"></i>
                        </span>
                        <span>Sign up</span>
                    </a>
                    <a class="button is-light" href="${loginHref}">
                        <span class="icon">
                            <i class="fas fa-sign-in-alt"></i>
                        </span>
                        <span>Log in</span>
                    </a>
                </div>
            </div>
        `;
    }
}

// Check authentication status from localStorage
function checkAuthStatus() {
    const storedUser = localStorage.getItem('petconnect_user');
    const storedUserType = localStorage.getItem('petconnect_user_type');
    
    if (storedUser && storedUserType) {
        AppState.isLoggedIn = true;
        AppState.currentUser = storedUser;
        AppState.userType = storedUserType;
        updateNavbarAuth();
    }
}

// Setup form handling
function setupForms() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Register form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
        setupPasswordValidation();
    }
}

// Setup user type selection handler
function setupUserTypeHandler() {
    const userTypeSelect = document.getElementById('userType');
    if (userTypeSelect) {
        userTypeSelect.addEventListener('change', function() {
            showUserTypeInfo(this.value);
            updateUserTypeHelp(this.value);
        });
    }
}

// Show user type information cards
function showUserTypeInfo(userType) {
    const userTypeInfo = document.getElementById('userTypeInfo');
    const petOwnerInfo = document.getElementById('petOwnerInfo');
    const vetInfo = document.getElementById('vetInfo');
    const serviceProviderInfo = document.getElementById('serviceProviderInfo');
    
    // Hide all cards first
    if (petOwnerInfo) petOwnerInfo.style.display = 'none';
    if (vetInfo) vetInfo.style.display = 'none';
    if (serviceProviderInfo) serviceProviderInfo.style.display = 'none';
    
    if (userType && userTypeInfo) {
        userTypeInfo.style.display = 'block';
        
        // Show relevant card
        switch (userType) {
            case 'pet_owner':
                if (petOwnerInfo) petOwnerInfo.style.display = 'block';
                break;
            case 'vet':
                if (vetInfo) vetInfo.style.display = 'block';
                break;
            case 'service_provider':
                if (serviceProviderInfo) serviceProviderInfo.style.display = 'block';
                break;
        }
    } else if (userTypeInfo) {
        userTypeInfo.style.display = 'none';
    }
}

// Update user type help text
function updateUserTypeHelp(userType) {
    const helpText = document.getElementById('userTypeHelp');
    if (!helpText) return;
    
    const helpMessages = {
        'pet_owner': 'Perfect! You\'ll be able to find vets and book services for your pets.',
        'vet': 'Great! You can offer your veterinary services and connect with pet owners.',
        'service_provider': 'Excellent! You can offer specialized pet care services like grooming, training, etc.'
    };
    
    helpText.textContent = helpMessages[userType] || '';
    helpText.className = userType ? 'help has-text-primary' : 'help';
}

// Setup password validation for register form
function setupPasswordValidation() {
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    
    if (passwordInput && confirmPasswordInput) {
        confirmPasswordInput.addEventListener('input', validatePasswordMatch);
        passwordInput.addEventListener('input', validatePasswordStrength);
    }
}

// Validate password strength
function validatePasswordStrength() {
    const password = document.getElementById('password').value;
    const errorElement = document.getElementById('passwordError');
    
    if (password.length < 8) {
        showFieldError('passwordError', 'Password must be at least 8 characters long');
        return false;
    }
    
    hideFieldError('passwordError');
    return true;
}

// Validate password match
function validatePasswordMatch() {
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const errorElement = document.getElementById('confirmPasswordError');
    
    if (password !== confirmPassword) {
        showFieldError('confirmPasswordError', 'Passwords do not match');
        return false;
    }
    
    hideFieldError('confirmPasswordError');
    return true;
}

// Handle login form submission
async function handleLogin(event) {
    event.preventDefault();
    
    const submitBtn = document.getElementById('submitBtn');
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // Basic validation
    if (!email || !password) {
        showNotification('Please fill in all fields', 'danger');
        return;
    }
    
    // Set loading state
    setButtonLoading(submitBtn, true);
    
    try {
        // Simulate API call
        await simulateAPICall(1000);
        
        // For demo purposes, accept any email/password combination
        // In a real app, this would be an actual API call
        const loginSuccess = true;
        
        if (loginSuccess) {
            // Store user data
            AppState.isLoggedIn = true;
            AppState.currentUser = email;
            AppState.userType = 'pet_owner'; // Default for demo
            
            if (rememberMe) {
                localStorage.setItem('petconnect_user', email);
                localStorage.setItem('petconnect_user_type', 'pet_owner');
            }
            
            showNotification('Login successful! Redirecting...', 'success');
            
            // Redirect to appropriate dashboard
            setTimeout(() => {
                showDashboard();
            }, 1500);
            
        } else {
            showFieldError('passwordError', 'Invalid email or password');
        }
        
    } catch (error) {
        showNotification('Login failed. Please try again.', 'danger');
        console.error('Login error:', error);
    } finally {
        setButtonLoading(submitBtn, false);
    }
}

// Handle register form submission
async function handleRegister(event) {
    event.preventDefault();
    
    const submitBtn = document.getElementById('submitBtn');
    const userType = document.getElementById('userType').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const terms = document.getElementById('terms').checked;
    
    // Validation
    let isValid = true;
    
    if (!userType) {
        showFieldError('userTypeHelp', 'Please select your role');
        isValid = false;
    }
    
    if (!email) {
        showFieldError('emailError', 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showFieldError('emailError', 'Please enter a valid email address');
        isValid = false;
    }
    
    if (!validatePasswordStrength()) {
        isValid = false;
    }
    
    if (!validatePasswordMatch()) {
        isValid = false;
    }
    
    if (!terms) {
        showFieldError('termsError', 'You must agree to the terms and conditions');
        isValid = false;
    }
    
    if (!isValid) {
        showNotification('Please correct the errors above', 'danger');
        return;
    }
    
    // Set loading state
    setButtonLoading(submitBtn, true);
    
    try {
        // Simulate API call
        await simulateAPICall(2000);
        
        // For demo purposes, registration always succeeds
        const registrationSuccess = true;
        
        if (registrationSuccess) {
            // Store user data
            AppState.isLoggedIn = true;
            AppState.currentUser = email;
            AppState.userType = userType;
            
            localStorage.setItem('petconnect_user', email);
            localStorage.setItem('petconnect_user_type', userType);
            
            showNotification('Registration successful! Welcome to PetConnect!', 'success');
            
            // Redirect to appropriate dashboard
            setTimeout(() => {
                showDashboard();
            }, 2000);
            
        } else {
            showNotification('Registration failed. Please try again.', 'danger');
        }
        
    } catch (error) {
        showNotification('Registration failed. Please try again.', 'danger');
        console.error('Registration error:', error);
    } finally {
        setButtonLoading(submitBtn, false);
    }
}

// Utility functions
function simulateAPICall(delay = 1000) {
    return new Promise(resolve => setTimeout(resolve, delay));
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showFieldError(elementId, message) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
        element.style.display = 'block';
        element.classList.add('is-danger');
    }
}

function hideFieldError(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = '';
        element.style.display = 'none';
        element.classList.remove('is-danger');
    }
}

function setButtonLoading(button, isLoading) {
    if (isLoading) {
        button.classList.add('is-loading');
        button.disabled = true;
    } else {
        button.classList.remove('is-loading');
        button.disabled = false;
    }
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification is-${type}`;
    notification.innerHTML = `
        <button class="delete" onclick="this.parentElement.remove()"></button>
        ${message}
    `;
    
    // Insert at top of page
    const firstSection = document.querySelector('section');
    if (firstSection) {
        document.body.insertBefore(notification, firstSection);
    }
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Authentication actions
function logout() {
    AppState.isLoggedIn = false;
    AppState.currentUser = null;
    AppState.userType = null;
    
    localStorage.removeItem('petconnect_user');
    localStorage.removeItem('petconnect_user_type');
    
    updateNavbarAuth();
    showNotification('You have been logged out successfully', 'info');
    
    // Redirect to home if on a protected page
    setTimeout(() => {
        window.location.href = window.location.pathname.includes('/pages/') ? '../index.html' : 'index.html';
    }, 1500);
}

function showProfile() {
    showNotification('Profile page coming soon!', 'info');
}

function showDashboard() {
    const userType = AppState.userType;
    let dashboardUrl = 'pages/dashboard-pet-owner.html'; // default
    
    if (userType === 'vet') {
        dashboardUrl = 'pages/dashboard-vet.html';
    } else if (userType === 'service_provider') {
        dashboardUrl = 'pages/dashboard-service-provider.html';
    }
    
    // Check if we're already in the pages folder
    if (window.location.pathname.includes('/pages/')) {
        dashboardUrl = dashboardUrl.replace('pages/', '');
    }
    
    window.location.href = dashboardUrl;
}

// Page-specific initializations
if (window.location.pathname.includes('register.html')) {
    document.addEventListener('DOMContentLoaded', function() {
        // Add fade-in animation to registration form
        const form = document.querySelector('.box');
        if (form) {
            form.classList.add('fade-in');
        }
    });
}

if (window.location.pathname.includes('login.html')) {
    document.addEventListener('DOMContentLoaded', function() {
        // Add fade-in animation to login form
        const form = document.querySelector('.box');
        if (form) {
            form.classList.add('fade-in');
        }
    });
}

// Add loading animation to page transitions
window.addEventListener('beforeunload', function() {
    document.body.style.opacity = '0.7';
});

// Console welcome message
console.log('%cWelcome to PetConnect!', 'color: #3273dc; font-size: 20px; font-weight: bold;');
console.log('Your trusted platform for comprehensive pet care services.');
