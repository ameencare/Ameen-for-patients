/**
 * ==========================================
 * Ameen Home Healthcare - Main JavaScript
 * ==========================================
 * Handles navigation, page transitions, 
 * form submissions, and UI interactions
 */

// ==========================================
// DOM Elements
// ==========================================
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
const navLinks = document.querySelectorAll('.nav-link');
const mobileLinks = document.querySelectorAll('.mobile-link');
const navWidgets = document.querySelectorAll('.widget[data-page]');
const pages = document.querySelectorAll('.page');
const bookBtns = document.querySelectorAll('.book-btn');
const bookingForm = document.getElementById('booking-form');
const successMessage = document.getElementById('success-message');
const newBookingBtn = document.getElementById('new-booking-btn');
const specialistSelect = document.getElementById('specialist');
const dateInput = document.getElementById('date');

// ==========================================
// Mobile Menu Functions
// ==========================================

/**
 * Toggle mobile menu visibility
 */
function toggleMobileMenu() {
    mobileMenuBtn.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    mobileMenuOverlay.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
}

/**
 * Close mobile menu
 */
function closeMobileMenu() {
    mobileMenuBtn.classList.remove('active');
    mobileMenu.classList.remove('active');
    mobileMenuOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// ==========================================
// Page Navigation Functions
// ==========================================

/**
 * Navigate to a specific page
 * @param {string} pageId - The ID of the page to navigate to
 */
function navigateToPage(pageId) {
    // Update active states for nav links
    navLinks.forEach(link => {
        link.classList.toggle('active', link.dataset.page === pageId);
    });
    
    // Update active states for mobile links
    mobileLinks.forEach(link => {
        link.classList.toggle('active', link.dataset.page === pageId);
    });
    
    // Hide all pages and show the target page
    pages.forEach(page => {
        if (page.id === pageId) {
            page.classList.add('active');
            // Scroll to top of page
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            page.classList.remove('active');
        }
    });
    
    // Close mobile menu if open
    closeMobileMenu();
}

/**
 * Navigate to booking page with pre-selected specialist
 * @param {string} specialistName - Name of the specialist to pre-select
 */
function navigateToBookingWithSpecialist(specialistName) {
    // Reset booking page to show form (in case success message is visible)
    resetBookingForm();
    
    navigateToPage('booking');
    
    // Pre-select the specialist in the dropdown
    if (specialistSelect && specialistName) {
        for (let option of specialistSelect.options) {
            if (option.value === specialistName) {
                specialistSelect.value = specialistName;
                break;
            }
        }
    }
}

// ==========================================
// Form Handling Functions
// ==========================================

/**
 * Handle booking form submission
 * @param {Event} e - Form submission event
 */
function handleFormSubmit(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(bookingForm);
    const data = Object.fromEntries(formData.entries());
    
    // Log form data (for debugging)
    console.log('Booking submitted:', data);
    
    // Hide form and show success message
    bookingForm.classList.add('hidden');
    successMessage.classList.remove('hidden');
    
    // Reset form
    bookingForm.reset();
}

/**
 * Reset booking form and show it again
 */
function resetBookingForm() {
    successMessage.classList.add('hidden');
    bookingForm.classList.remove('hidden');
}

// ==========================================
// Date Picker Configuration
// ==========================================

/**
 * Set minimum date for date picker (today)
 */
function configureDatePicker() {
    if (dateInput) {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        dateInput.min = `${yyyy}-${mm}-${dd}`;
    }
}

// ==========================================
// Event Listeners
// ==========================================

/**
 * Initialize all event listeners
 */
function initEventListeners() {
    // Mobile menu toggle (only if elements exist)
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }
    if (mobileMenuOverlay) {
        mobileMenuOverlay.addEventListener('click', closeMobileMenu);
    }
    
    // Desktop navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToPage(link.dataset.page);
        });
    });
    
    // Mobile navigation links
    mobileLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToPage(link.dataset.page);
        });
    });
    
    // Navigation widgets on home page
    navWidgets.forEach(widget => {
        widget.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToPage(widget.dataset.page);
        });
    });
    
    // Book appointment buttons on specialist cards
    bookBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const specialistName = btn.dataset.specialist;
            navigateToBookingWithSpecialist(specialistName);
        });
    });
    
    // Booking form submission
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleFormSubmit);
    }
    
    // New booking button
    if (newBookingBtn) {
        newBookingBtn.addEventListener('click', resetBookingForm);
    }
    
    // Close mobile menu on window resize (if desktop size)
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768) {
            closeMobileMenu();
        }
    });
    
    // Handle keyboard navigation (Escape key closes mobile menu)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });
}

// ==========================================
// Initialization
// ==========================================

/**
 * Initialize the application
 */
function init() {
    configureDatePicker();
    initEventListeners();
    
    // Add entrance animations to cards
    const animatedElements = document.querySelectorAll('.nav-card, .specialist-card, .about-card');
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.animation = `fadeIn 0.5s ease forwards ${index * 0.1}s`;
    });
}

// Run initialization when DOM is ready
document.addEventListener('DOMContentLoaded', init);

// ==========================================
// Utility Functions
// ==========================================

/**
 * Debounce function for performance optimization
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Format phone number for display
 * @param {string} phone - Phone number to format
 * @returns {string} Formatted phone number
 */
function formatPhoneNumber(phone) {
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 10) {
        return `${cleaned.slice(0, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7)}`;
    }
    return phone;
}
