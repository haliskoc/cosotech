/* ================================================
   Cosotech Website - Language Toggle
   ================================================ */

document.addEventListener('DOMContentLoaded', function() {
    // ================================================
    // Language System
    // ================================================
    const languageToggle = document.getElementById('lang-toggle');

    // Prevent rapid successive clicks
    let lastClickTime = 0;
    const CLICK_THROTTLE = 1500; // 1.5 seconds between clicks

    // Language mapping for Turkish versions
    const languageMap = {
        // Homepage
        'index.html': 'index-tr.html',
        'index-tr.html': 'index.html',

        // About page
        'about/index.html': 'about/index-tr.html',
        'about/index-tr.html': 'about/index.html',

        // Missions page
        'missions/index.html': 'missions/index-tr.html',
        'missions/index-tr.html': 'missions/index.html',

        // Contact page
        'contact/index.html': 'contact/index-tr.html',
        'contact/index-tr.html': 'contact/index.html'
    };

    // Get current language based on URL
    function getCurrentLanguage() {
        const path = window.location.pathname;
        if (path.includes('-tr.html') || path.includes('/tr/')) {
            return 'tr';
        }
        return 'en';
    }

    // Get current page
    function getCurrentPage() {
        const path = window.location.pathname;
        const page = path.split('/').pop();
        return page || 'index.html';
    }

    // Save language preference
    function saveLanguagePreference(language) {
        try {
            localStorage.setItem('cosotech_language', language);
            console.log('Language preference saved:', language);
        } catch (e) {
            console.warn('Could not save language preference to localStorage:', e);
        }
    }

    // Get saved language preference
    function getSavedLanguagePreference() {
        try {
            const saved = localStorage.getItem('cosotech_language');
            if (saved === 'tr' || saved === 'en') {
                return saved;
            }
        } catch (e) {
            console.warn('Could not read language preference from localStorage:', e);
        }
        return null;
    }

    // Detect browser language
    function detectBrowserLanguage() {
        const browserLang = navigator.language || navigator.userLanguage;
        if (browserLang && browserLang.toLowerCase().startsWith('tr')) {
            return 'tr';
        }
        return 'en';
    }

    // Get target language version of current page
    function getTargetLanguageUrl() {
        const currentPage = getCurrentPage();
        const targetPage = languageMap[currentPage];

        if (targetPage) {
            return targetPage;
        }

        // Fallback mapping
        const currentLang = getCurrentLanguage();
        if (currentLang === 'en') {
            // Check if it's a subdirectory
            const path = window.location.pathname;
            if (path.includes('/about/')) return 'about/index-tr.html';
            if (path.includes('/missions/')) return 'missions/index-tr.html';
            if (path.includes('/contact/')) return 'contact/index-tr.html';
            return 'index-tr.html';
        } else {
            // From Turkish to English
            const path = window.location.pathname;
            if (path.includes('/about/')) return 'about/index.html';
            if (path.includes('/missions/')) return 'missions/index.html';
            if (path.includes('/contact/')) return 'contact/index.html';
            return 'index.html';
        }
    }

    // Update language toggle button UI
    function updateLanguageToggleUI() {
        if (!languageToggle) return;

        const currentLang = getCurrentLanguage();
        const langCurrent = languageToggle.querySelector('.lang-current');
        const langOther = languageToggle.querySelector('.lang-other');

        if (langCurrent && langOther) {
            if (currentLang === 'tr') {
                langCurrent.textContent = 'TR';
                langOther.textContent = 'EN';
            } else {
                langCurrent.textContent = 'EN';
                langOther.textContent = 'TR';
            }
        }
    }

    // Initialize language preference
    function initializeLanguagePreference() {
        const savedLang = getSavedLanguagePreference();

        if (!savedLang) {
            // First visit - detect browser language
            const browserLang = detectBrowserLanguage();
            console.log('First visit detected. Browser language:', browserLang);

            // Save preference but DO NOT auto-redirect
            // Let user choose which language they prefer
            if (browserLang === 'tr') {
                saveLanguagePreference('tr');
                console.log('Browser language is Turkish. Set preference to TR.');
            } else {
                saveLanguagePreference('en');
                console.log('Browser language is English. Set preference to EN.');
            }
        } else {
            // Check if current page matches saved preference
            const currentLang = getCurrentLanguage();
            if (currentLang !== savedLang) {
                console.log('Language mismatch. Saved:', savedLang, 'Current:', currentLang);
                // DO NOT auto-redirect - just update the button UI
                console.log('Staying on current page. User can toggle language using the button.');
            }
        }

        // Update UI
        updateLanguageToggleUI();
    }

    // Toggle language
    function toggleLanguage() {
        const now = Date.now();

        // Prevent rapid successive clicks
        if (now - lastClickTime < CLICK_THROTTLE) {
            console.log('Language toggle clicked too quickly. Ignoring.');
            return;
        }

        lastClickTime = now;

        const currentLang = getCurrentLanguage();
        const targetLang = currentLang === 'en' ? 'tr' : 'en';

        console.log('Switching language from', currentLang, 'to', targetLang);

        // Save preference
        saveLanguagePreference(targetLang);

        // Get target URL
        const targetUrl = getTargetLanguageUrl();

        // Add transition effect
        document.body.style.opacity = '0.7';
        document.body.style.transition = 'opacity 0.3s ease';

        // Redirect after short delay for visual feedback
        setTimeout(() => {
            window.location.href = targetUrl;
        }, 200);
    }

    // Event Listeners
    if (languageToggle) {
        languageToggle.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Language toggle clicked');

            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 100);

            toggleLanguage();
        });

        // Keyboard accessibility
        languageToggle.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleLanguage();
            }
        });
    }

    // Initialize on page load
    initializeLanguagePreference();

    // Update toggle UI on page visibility change (in case of back/forward navigation)
    document.addEventListener('visibilitychange', function() {
        if (!document.hidden) {
            updateLanguageToggleUI();
        }
    });

    // Handle browser back/forward navigation
    window.addEventListener('popstate', function() {
        setTimeout(() => {
            updateLanguageToggleUI();
        }, 100);
    });

    // Console logging for debugging
    console.log('%c🌐 Language System Initialized', 'color: #00d4ff; font-weight: bold;');
    console.log('Current language:', getCurrentLanguage());
    console.log('Current page:', getCurrentPage());
    console.log('Saved preference:', getSavedLanguagePreference());
});

// ================================================
// Language System Utilities
// ================================================

// Function to programmatically switch language (for testing)
window.switchLanguage = function() {
    const toggle = document.getElementById('lang-toggle');
    if (toggle) {
        toggle.click();
    }
};

// Function to get current language
window.getCurrentLanguage = function() {
    const path = window.location.pathname;
    if (path.includes('-tr.html') || path.includes('/tr/')) {
        return 'tr';
    }
    return 'en';
};

// Function to manually set language preference
window.setLanguagePreference = function(lang) {
    try {
        localStorage.setItem('cosotech_language', lang);
        console.log('Language preference manually set to:', lang);
    } catch (e) {
        console.warn('Could not set language preference:', e);
    }
};
