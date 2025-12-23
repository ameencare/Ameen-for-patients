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
    initAudioPlayers();
    initLanguageToggle();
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
    const sessionPrices = {
        mid: { 40: 250, 60: 300 },
        senior: { 40: 300, 60: 400 },
        expert: { 40: 400, 60: 500 }
    };
    
    const sessionLevel = document.querySelector('input[name="session-level"]:checked')?.value || 'mid';
    const duration = document.querySelector('input[name="duration"]:checked')?.value || '40';
    const sessionCount = parseInt(document.getElementById('session-count')?.value) || 4;
    
    const sessionPrice = sessionPrices[sessionLevel][duration];
    const totalCost = sessionPrice * sessionCount;
    
    document.getElementById('session-count-display').textContent = sessionCount;
    document.getElementById('total-cost').textContent = totalCost.toLocaleString('ar-SA') + ' ريال';
    
    const resultDiv = document.getElementById('calc-result');
    resultDiv.classList.remove('hidden');
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ==========================================
// Audio Player Functions
// ==========================================

let currentAudio = null;
let currentPlayBtn = null;

function initAudioPlayers() {
    const audioPlayBtns = document.querySelectorAll('.audio-play-btn');
    
    audioPlayBtns.forEach(btn => {
        const audioSrc = btn.dataset.audio;
        const container = btn.closest('.audio-player-container');
        const progressBar = container.querySelector('.audio-progress-bar');
        const progressFill = container.querySelector('.audio-progress-fill');
        const currentTimeEl = container.querySelector('.audio-current');
        const durationEl = container.querySelector('.audio-duration');
        const playIcon = btn.querySelector('.play-icon');
        const pauseIcon = btn.querySelector('.pause-icon');
        
        const audio = new Audio(audioSrc);
        audio.preload = 'metadata';
        
        audio.addEventListener('loadedmetadata', () => {
            durationEl.textContent = formatTime(audio.duration);
        });
        
        audio.addEventListener('timeupdate', () => {
            const progress = (audio.currentTime / audio.duration) * 100;
            progressFill.style.width = progress + '%';
            currentTimeEl.textContent = formatTime(audio.currentTime);
        });
        
        audio.addEventListener('ended', () => {
            playIcon.style.display = 'block';
            pauseIcon.style.display = 'none';
            progressFill.style.width = '0%';
            currentTimeEl.textContent = '0:00';
            currentAudio = null;
            currentPlayBtn = null;
        });
        
        btn.addEventListener('click', () => {
            if (currentAudio && currentAudio !== audio) {
                currentAudio.pause();
                currentAudio.currentTime = 0;
                const prevPlayIcon = currentPlayBtn.querySelector('.play-icon');
                const prevPauseIcon = currentPlayBtn.querySelector('.pause-icon');
                prevPlayIcon.style.display = 'block';
                prevPauseIcon.style.display = 'none';
            }
            
            if (audio.paused) {
                audio.play();
                playIcon.style.display = 'none';
                pauseIcon.style.display = 'block';
                currentAudio = audio;
                currentPlayBtn = btn;
            } else {
                audio.pause();
                playIcon.style.display = 'block';
                pauseIcon.style.display = 'none';
            }
        });
        
        progressBar.addEventListener('click', (e) => {
            const rect = progressBar.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const percent = clickX / rect.width;
            audio.currentTime = percent * audio.duration;
        });
    });
}

function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return mins + ':' + (secs < 10 ? '0' : '') + secs;
}

// ==========================================
// Language Toggle Functions
// ==========================================

const translations = {
    ar: {
        companyName: 'رعـاية أميـن',
        companyDesc: 'شركة سعودية متخصصة في تقديم خدمات الرعاية الطبية المنزلية',
        statusPill: 'متواجدون لخدمتك',
        servicesTitle: 'خدماتنا',
        physiotherapy: 'العلاج الطبيعي',
        occupational: 'العلاج الوظيفي',
        speech: 'علاج النطق والبلع',
        nutrition: 'التغذية العلاجية',
        doctor: 'زيارة الطبيب',
        nursing: 'التمريض',
        companion: 'المرافق الصحي',
        specialistsBadge: '50+ أخصائي وأخصائية',
        specialistsTitle: 'الفريق الطبي',
        specialistsDesc: 'نخبة من الأخصائيين السعوديين',
        calculatorBadge: 'احسب التكلفة',
        calculatorTitle: 'حاسبة التكلفة',
        calculatorDesc: 'احسب تكلفة خطتك العلاجية',
        reviewsTitle: 'آراء عملائنا',
        contactTitle: 'تواصل معنا',
        audioReviewTitle: 'اسمع رأي عميلنا'
    },
    en: {
        companyName: 'Ameen Care',
        companyDesc: 'A Saudi company specialized in providing home medical care services',
        statusPill: 'Available to serve you',
        servicesTitle: 'Our Services',
        physiotherapy: 'Physiotherapy',
        occupational: 'Occupational Therapy',
        speech: 'Speech & Swallowing',
        nutrition: 'Clinical Nutrition',
        doctor: 'Doctor Visit',
        nursing: 'Nursing',
        companion: 'Health Companion',
        specialistsBadge: '50+ Specialists',
        specialistsTitle: 'Medical Team',
        specialistsDesc: 'Elite Saudi specialists',
        calculatorBadge: 'Calculate Cost',
        calculatorTitle: 'Cost Calculator',
        calculatorDesc: 'Calculate your treatment plan cost',
        reviewsTitle: 'Customer Reviews',
        contactTitle: 'Contact Us',
        audioReviewTitle: 'Listen to our customer'
    }
};

let currentLang = 'ar';

function initLanguageToggle() {
    const langBtn = document.getElementById('langToggle');
    if (!langBtn) return;
    
    langBtn.addEventListener('click', () => {
        currentLang = currentLang === 'ar' ? 'en' : 'ar';
        updateLanguage();
    });
}

function updateLanguage() {
    const langBtn = document.getElementById('langToggle');
    const langText = langBtn?.querySelector('.lang-text');
    const html = document.documentElement;
    const t = translations[currentLang];
    
    if (langText) {
        langText.textContent = currentLang === 'ar' ? 'EN' : 'AR';
    }
    
    html.setAttribute('lang', currentLang);
    html.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
    
    const companyName = document.querySelector('.company-name');
    const companyDesc = document.querySelector('.company-description');
    const statusPill = document.querySelector('.status-pill.prominent');
    const servicesTitle = document.querySelector('.services-title');
    const reviewsTitle = document.querySelector('.reviews-title');
    const contactTitle = document.querySelector('.contact-title');
    
    if (companyName) companyName.textContent = t.companyName;
    if (companyDesc) companyDesc.textContent = t.companyDesc;
    if (statusPill) {
        const dot = statusPill.querySelector('.status-dot');
        statusPill.innerHTML = '';
        if (dot) statusPill.appendChild(dot);
        statusPill.appendChild(document.createTextNode(t.statusPill));
    }
    if (servicesTitle) servicesTitle.textContent = t.servicesTitle;
    if (reviewsTitle) reviewsTitle.textContent = t.reviewsTitle;
    if (contactTitle) contactTitle.textContent = t.contactTitle;
    
    const serviceCards = document.querySelectorAll('.service-card');
    const serviceKeys = ['physiotherapy', 'occupational', 'speech', 'nutrition', 'doctor', 'nursing', 'companion'];
    serviceCards.forEach((card, index) => {
        const name = card.querySelector('.service-name');
        if (name && serviceKeys[index]) {
            name.textContent = t[serviceKeys[index]];
        }
    });
    
    const specialistsWidget = document.querySelector('.widget[data-page="specialists"]');
    if (specialistsWidget) {
        const badge = specialistsWidget.querySelector('.widget-badge');
        const title = specialistsWidget.querySelector('.widget-title');
        const desc = specialistsWidget.querySelector('.widget-desc');
        if (badge) badge.textContent = t.specialistsBadge;
        if (title) title.textContent = t.specialistsTitle;
        if (desc) desc.textContent = t.specialistsDesc;
    }
    
    const calculatorWidget = document.querySelector('.widget[data-page="calculator"]');
    if (calculatorWidget) {
        const badge = calculatorWidget.querySelector('.widget-badge');
        const title = calculatorWidget.querySelector('.widget-title');
        const desc = calculatorWidget.querySelector('.widget-desc');
        if (badge) badge.textContent = t.calculatorBadge;
        if (title) title.textContent = t.calculatorTitle;
        if (desc) desc.textContent = t.calculatorDesc;
    }
    
    const audioTitles = document.querySelectorAll('.audio-review-title');
    audioTitles.forEach(title => {
        title.textContent = t.audioReviewTitle;
    });
}

// Run initialization when DOM is ready
document.addEventListener('DOMContentLoaded', init);
