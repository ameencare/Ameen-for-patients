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
const navWidgets = document.querySelectorAll('.widget[data-page]');
const serviceCards = document.querySelectorAll('.service-card[data-service]');
const backBtns = document.querySelectorAll('.back-btn[data-page]');
const ctaBtns = document.querySelectorAll('.cta-btn[data-page]');
const pages = document.querySelectorAll('.page');
const bookingForm = document.getElementById('bookingForm');

// ==========================================
// Page Navigation Functions
// ==========================================

/**
 * Navigate to a specific page
 * @param {string} pageId - The ID of the page to navigate to
 */
function navigateToPage(pageId) {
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
    
    // Show success message
    alert('تم إرسال طلبك بنجاح! سنتواصل معك قريباً.');
    
    // Reset form
    bookingForm.reset();
    
    // Navigate back to home
    navigateToPage('home');
}

// ==========================================
// Event Listeners
// ==========================================

/**
 * Initialize all event listeners
 */
function initEventListeners() {
    // Navigation widgets on home page
    navWidgets.forEach(widget => {
        widget.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToPage(widget.dataset.page);
        });
    });
    
    // Service cards navigation
    serviceCards.forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToPage(card.dataset.service);
        });
    });
    
    // Back buttons
    backBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToPage(btn.dataset.page);
        });
    });
    
    // CTA buttons (like "Book Now" on service pages)
    ctaBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToPage(btn.dataset.page);
        });
    });
    
    // Booking form submission
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleFormSubmit);
    }
}

// ==========================================
// Initialization
// ==========================================

/**
 * Initialize the application
 */
function init() {
    initEventListeners();
}

// Run initialization when DOM is ready
document.addEventListener('DOMContentLoaded', init);
