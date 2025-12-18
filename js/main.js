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
    initReviewsCarousel();
}

// ==========================================
// Reviews Carousel
// ==========================================

function initReviewsCarousel() {
    const carousel = document.getElementById('reviewsCarousel');
    const track = carousel?.querySelector('.reviews-track');
    const dotsContainer = document.getElementById('reviewsDots');
    
    if (!carousel || !track || !dotsContainer) return;
    
    const cards = track.querySelectorAll('.review-card');
    const totalCards = cards.length;
    let currentIndex = 0;
    let startX = 0;
    let currentTranslate = 0;
    let prevTranslate = 0;
    let isDragging = false;
    let autoSlideInterval;
    
    function getCardsPerView() {
        return window.innerWidth >= 481 ? 2 : 1;
    }
    
    function getMaxIndex() {
        const cardsPerView = getCardsPerView();
        return Math.max(0, totalCards - cardsPerView);
    }
    
    function createDots() {
        dotsContainer.innerHTML = '';
        const maxIndex = getMaxIndex();
        for (let i = 0; i <= maxIndex; i++) {
            const dot = document.createElement('button');
            dot.className = 'dot' + (i === 0 ? ' active' : '');
            dot.setAttribute('aria-label', `Review ${i + 1}`);
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }
    }
    
    function updateDots() {
        const dots = dotsContainer.querySelectorAll('.dot');
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }
    
    function goToSlide(index) {
        const maxIndex = getMaxIndex();
        currentIndex = Math.max(0, Math.min(index, maxIndex));
        const cardsPerView = getCardsPerView();
        const slideWidth = 100 / cardsPerView;
        currentTranslate = currentIndex * slideWidth;
        track.style.transform = `translateX(${currentTranslate}%)`;
        prevTranslate = currentTranslate;
        updateDots();
    }
    
    function nextSlide() {
        const maxIndex = getMaxIndex();
        goToSlide(currentIndex >= maxIndex ? 0 : currentIndex + 1);
    }
    
    function startAutoSlide() {
        stopAutoSlide();
        autoSlideInterval = setInterval(nextSlide, 4000);
    }
    
    function stopAutoSlide() {
        if (autoSlideInterval) {
            clearInterval(autoSlideInterval);
        }
    }
    
    function handleTouchStart(e) {
        isDragging = true;
        startX = e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
        track.style.transition = 'none';
        stopAutoSlide();
    }
    
    function handleTouchMove(e) {
        if (!isDragging) return;
        const currentX = e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
        const diff = startX - currentX;
        const cardsPerView = getCardsPerView();
        const slideWidth = carousel.offsetWidth / cardsPerView;
        const movePercent = (diff / slideWidth) * (100 / cardsPerView);
        currentTranslate = prevTranslate + movePercent;
        track.style.transform = `translateX(${-currentTranslate}%)`;
    }
    
    function handleTouchEnd() {
        if (!isDragging) return;
        isDragging = false;
        track.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        
        const cardsPerView = getCardsPerView();
        const slideWidth = 100 / cardsPerView;
        const movedSlides = (currentTranslate - prevTranslate) / slideWidth;
        
        if (movedSlides > 0.2) {
            goToSlide(currentIndex + 1);
        } else if (movedSlides < -0.2) {
            goToSlide(currentIndex - 1);
        } else {
            goToSlide(currentIndex);
        }
        
        startAutoSlide();
    }
    
    track.addEventListener('touchstart', handleTouchStart, { passive: true });
    track.addEventListener('touchmove', handleTouchMove, { passive: true });
    track.addEventListener('touchend', handleTouchEnd);
    track.addEventListener('mousedown', handleTouchStart);
    track.addEventListener('mousemove', handleTouchMove);
    track.addEventListener('mouseup', handleTouchEnd);
    track.addEventListener('mouseleave', () => {
        if (isDragging) handleTouchEnd();
    });
    
    window.addEventListener('resize', () => {
        createDots();
        goToSlide(Math.min(currentIndex, getMaxIndex()));
    });
    
    createDots();
    startAutoSlide();
}

// ==========================================
// Cost Calculator Functions
// ==========================================

/**
 * Adjust session count
 * @param {number} delta - Amount to add/subtract
 */
function adjustSessions(delta) {
    const input = document.getElementById('session-count');
    if (!input) return;
    
    let value = parseInt(input.value) || 1;
    value = Math.max(1, Math.min(50, value + delta));
    input.value = value;
}

/**
 * Calculate treatment plan cost
 */
function calculateCost() {
    const initialPrices = { mid: 300, senior: 400, expert: 500 };
    const sessionPrices = {
        mid: { 40: 250, 60: 300 },
        senior: { 40: 300, 60: 400 },
        expert: { 40: 400, 60: 500 }
    };
    
    const initialLevel = document.querySelector('input[name="initial-level"]:checked')?.value || 'mid';
    const sessionLevel = document.querySelector('input[name="session-level"]:checked')?.value || 'mid';
    const duration = document.querySelector('input[name="duration"]:checked')?.value || '40';
    const sessionCount = parseInt(document.getElementById('session-count')?.value) || 4;
    
    const initialCost = initialPrices[initialLevel];
    const sessionPrice = sessionPrices[sessionLevel][duration];
    const sessionsCost = sessionPrice * sessionCount;
    const totalCost = initialCost + sessionsCost;
    
    document.getElementById('initial-cost').textContent = initialCost.toLocaleString('ar-SA') + ' ريال';
    document.getElementById('session-count-display').textContent = sessionCount;
    document.getElementById('sessions-cost').textContent = sessionsCost.toLocaleString('ar-SA') + ' ريال';
    document.getElementById('total-cost').textContent = totalCost.toLocaleString('ar-SA') + ' ريال';
    
    const resultDiv = document.getElementById('calc-result');
    resultDiv.classList.remove('hidden');
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Run initialization when DOM is ready
document.addEventListener('DOMContentLoaded', init);
