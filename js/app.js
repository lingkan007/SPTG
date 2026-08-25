/**
 * ==============================================================================
 * SAVAR PARADISE TOURS & TRAVELS — APPLICATION ENGINE
 * Tech: Pure Vanilla JavaScript (ES6+)
 * ==============================================================================
 */

(function() {
    'use strict';

    // --- State Management ---
    const state = {
        lang: localStorage.getItem('sptg_lang') || 'en',
        searchQuery: '',
        category: 'all',
        destination: 'All',
        sortBy: 'newest',
        priceMax: Infinity,
        currentModalTour: null,
        lightboxIndex: 0,
        galleryFilter: 'All',
        filteredGallery: []
    };

    // Countdown timers interval tracker
    let countdownIntervalId = null;

    // --- DOM Elements Cache ---
    const elements = {
        preloader: document.getElementById('preloader'),
        header: document.getElementById('site-header'),
        mobileMenuBtn: document.getElementById('mobile-menu-btn'),
        mobileDrawer: document.getElementById('mobile-drawer'),
        mobileDrawerOverlay: document.getElementById('mobile-drawer-overlay'),
        langToggleBtn: document.getElementById('lang-toggle-btn'),
        
        // Hero
        heroSearchInput: document.getElementById('hero-search-input'),
        heroSearchBtn: document.getElementById('hero-search-btn'),
        
        // Stats
        statsGrid: document.getElementById('stats-grid'),
        
        // Tours Hub
        featuredContainer: document.getElementById('featured-tours-container'),
        allToursContainer: document.getElementById('all-tours-container'),
        categoryPillsContainer: document.getElementById('category-pills-container'),
        destinationSelect: document.getElementById('destination-select'),
        sortSelect: document.getElementById('sort-select'),
        searchInput: document.getElementById('tours-search-input'),
        searchClearBtn: document.getElementById('search-clear-btn'),
        resultsCountBadge: document.getElementById('results-count-badge'),
        
        // Upcoming Spotlight
        upcomingContainer: document.getElementById('upcoming-tours-container'),
        
        // Gallery & Lightbox
        galleryContainer: document.getElementById('gallery-container'),
        galleryFilterTabs: document.getElementById('gallery-filter-tabs'),
        lightboxModal: document.getElementById('lightbox-modal'),
        lightboxImg: document.getElementById('lightbox-img'),
        lightboxCaption: document.getElementById('lightbox-caption'),
        lightboxCounter: document.getElementById('lightbox-counter'),
        lightboxCloseBtn: document.getElementById('lightbox-close-btn'),
        lightboxPrevBtn: document.getElementById('lightbox-prev-btn'),
        lightboxNextBtn: document.getElementById('lightbox-next-btn'),
        
        // Tour Details Modal
        tourModal: document.getElementById('tour-details-modal'),
        modalCloseBtn: document.getElementById('modal-close-btn'),
        modalContent: document.getElementById('modal-dynamic-content'),
        
        // About & Values
        valuesGrid: document.getElementById('about-values-grid'),
        
        // Contact & Form
        contactForm: document.getElementById('tour-inquiry-form'),
        contactFormTourSelect: document.getElementById('form-tour-select'),
        contactPhoneDisplay: document.getElementById('contact-phone-display'),
        contactAddressDisplay: document.getElementById('contact-address-display'),
        contactEmailDisplay: document.getElementById('contact-email-display'),
        
        // Floating Actions
        floatWhatsApp: document.getElementById('float-whatsapp'),
        floatCall: document.getElementById('float-call'),
        floatMessenger: document.getElementById('float-messenger'),
        
        // Toast
        toastContainer: document.getElementById('toast-container')
    };

    // ==========================================================================
    // 1. INITIALIZATION & LIFECYCLE
    // ==========================================================================
    function init() {
        // Setup initial text language
        updateLanguageUI();

        // Render dynamic components
        renderAgencyDetails();
        renderStats();
        renderCategoryFilterPills();
        renderDestinationDropdown();
        renderTourSelectOptions();
        renderFeaturedTours();
        renderAllTours();
        renderUpcomingTours();
        renderGalleryTabs();
        renderGallery('All');
        renderWhyChooseUs();

        // Setup Event Listeners
        setupNavigationEvents();
        setupSearchAndFilters();
        setupModalEvents();
        setupLightboxEvents();
        setupContactForm();

        // Start Countdown Ticker
        startCountdownEngine();

        // Hide Preloader smoothly
        window.addEventListener('load', () => {
            setTimeout(() => {
                if (elements.preloader) {
                    elements.preloader.classList.add('fade-out');
                }
            }, 300);
        });

        // Backup hide if load event fired earlier
        if (document.readyState === 'complete') {
            setTimeout(() => {
                if (elements.preloader) elements.preloader.classList.add('fade-out');
            }, 400);
        }
    }

    // --- Helper Getters for Live Storage Sync ---
    function getToursSource() {
        return (window.sptgStorage ? window.sptgStorage.getPublishedTours() : (typeof tours !== 'undefined' ? tours : []));
    }

    function getAllToursSource() {
        return (window.sptgStorage ? window.sptgStorage.getTours() : (typeof tours !== 'undefined' ? tours : []));
    }

    function getAgencyInfoSource() {
        return (window.sptgStorage ? window.sptgStorage.getAgencyInfo() : (typeof agencyInfo !== 'undefined' ? agencyInfo : {}));
    }

    function getStatsSource() {
        return (window.sptgStorage ? window.sptgStorage.getStats() : (typeof agencyStats !== 'undefined' ? agencyStats : []));
    }

    function getGallerySource() {
        return (window.sptgStorage ? window.sptgStorage.getGallery() : (typeof galleryItems !== 'undefined' ? galleryItems : []));
    }

    // ==========================================================================
    // 2. AGENCY INFORMATION & STATIC UI SETUP
    // ==========================================================================
    function renderAgencyDetails() {
        const info = getAgencyInfoSource();

        // Update contact blocks
        if (elements.contactPhoneDisplay) elements.contactPhoneDisplay.textContent = info.phoneDisplay || info.phone || "+880 1855-986111";
        if (elements.contactAddressDisplay) {
            const mapUrl = (info.socialLinks && info.socialLinks.googleMap) ? info.socialLinks.googleMap : "https://www.google.com/maps/place/Bangladesh+Paradise+Tours+%26+Travels/@23.8517286,90.2590041,65m/data=!3m2!1e3!5s0x3755ebd399c90bf5:0x83cafca7e98bc57e!4m14!1m7!3m6!1s0x3755ebd3a31fc6e1:0xe55aca4d05ef4fa2!2sSavar+New+Market!8m2!3d23.8506918!4d90.259203!16s%2Fg%2F1hd_v9m3t!3m5!1s0x3755eb00487beb8b:0x52c7f4b8f981df86!8m2!3d23.8519028!4d90.2591577!16s%2Fg%2F11zktb7ycc?entry=ttu&g_ep=EgoyMDI2MDgxOS4wIKXMDSoASAFQAw%3D%3D";
            elements.contactAddressDisplay.innerHTML = `
                <a href="${mapUrl}" target="_blank" rel="noopener noreferrer" style="color: inherit; text-decoration: none; display: flex; flex-direction: column; gap: 4px;">
                    <span>${info.address || 'Savar City Centre (Level 4), Savar Bus Stand, Dhaka - 1340'}</span>
                    <span style="font-size: 0.8rem; color: var(--primary); font-weight: 700;"><i class="fas fa-directions"></i> View Exact Location on Google Maps &rarr;</span>
                </a>
            `;
        }
        if (elements.contactEmailDisplay) elements.contactEmailDisplay.textContent = info.email || "";

        // Floating quick contacts
        if (elements.floatWhatsApp) {
            elements.floatWhatsApp.href = `https://wa.me/${info.whatsappNumber || '8801855986111'}?text=${encodeURIComponent(info.whatsappMessage || 'Hello Savar Paradise!')}`;
        }
        if (elements.floatCall) {
            elements.floatCall.href = `tel:${info.phone || '01855986111'}`;
        }
        if (elements.floatMessenger) {
            elements.floatMessenger.href = (info.socialLinks && info.socialLinks.messenger) ? info.socialLinks.messenger : "#";
        }

        // Header and footer links
        const footerSocials = document.querySelectorAll('.footer-social-link');
        footerSocials.forEach(el => {
            const platform = el.getAttribute('data-platform');
            if (platform && info.socialLinks && info.socialLinks[platform]) {
                el.href = info.socialLinks[platform];
            }
        });
    }

    // ==========================================================================
    // 3. MULTI-LANGUAGE SYSTEM (EN / বাংলা)
    // ==========================================================================
    function setLanguage(lang) {
        state.lang = lang;
        localStorage.setItem('sptg_lang', lang);
        updateLanguageUI();
        renderCategoryFilterPills();
        renderDestinationDropdown();
        renderTourSelectOptions();
        renderFeaturedTours();
        renderAllTours();
        renderUpcomingTours();
        renderGallery(state.galleryFilter);
        renderWhyChooseUs();
        renderStats();

        if (state.currentModalTour) {
            renderModalContent(state.currentModalTour);
        }

        showToast(state.lang === 'bn' ? "ভাষা পরিবর্তন: বাংলা" : "Language switched: English", "info");
    }

    function updateLanguageUI() {
        const t = translations[state.lang] || translations.en;
        
        // Update elements with data-i18n
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (t[key]) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = t[key];
                } else {
                    el.textContent = t[key];
                }
            }
        });

        // Update Toggle Button Label
        if (elements.langToggleBtn) {
            elements.langToggleBtn.innerHTML = state.lang === 'en' 
                ? `<span class="lang-flag">🇧🇩</span> <span>বাংলা</span>` 
                : `<span class="lang-flag">🇬🇧</span> <span>English</span>`;
        }
    }

    // ==========================================================================
    // 4. NAVIGATION & HEADER BEHAVIOR
    // ==========================================================================
    function setupNavigationEvents() {
        // Sticky Header scroll
        window.addEventListener('scroll', () => {
            if (window.scrollY > 40) {
                elements.header.classList.add('scrolled');
            } else {
                elements.header.classList.remove('scrolled');
            }
        }, { passive: true });

        // Mobile Menu Drawer
        const toggleDrawer = (open) => {
            elements.mobileMenuBtn.classList.toggle('open', open);
            elements.mobileDrawer.classList.toggle('open', open);
            elements.mobileDrawerOverlay.classList.toggle('open', open);
            document.body.classList.toggle('modal-open', open);
        };

        if (elements.mobileMenuBtn) {
            elements.mobileMenuBtn.addEventListener('click', () => {
                const isOpen = elements.mobileDrawer.classList.contains('open');
                toggleDrawer(!isOpen);
            });
        }

        if (elements.mobileDrawerOverlay) {
            elements.mobileDrawerOverlay.addEventListener('click', () => toggleDrawer(false));
        }

        // Close mobile menu on nav link click
        document.querySelectorAll('.mobile-drawer .nav-link').forEach(link => {
            link.addEventListener('click', () => toggleDrawer(false));
        });

        // Language Switcher Button
        if (elements.langToggleBtn) {
            elements.langToggleBtn.addEventListener('click', () => {
                const newLang = state.lang === 'en' ? 'bn' : 'en';
                setLanguage(newLang);
            });
        }

        // Auto-refresh when localStorage updates from Admin CMS
        window.addEventListener('storage', (e) => {
            if (e.key && e.key.startsWith('sptg_')) {
                renderAgencyDetails();
                renderStats();
                renderFeaturedTours();
                renderAllTours();
                renderUpcomingTours();
                renderGallery(state.galleryFilter);
            }
        });
    }

    // ==========================================================================
    // 5. STATISTICS RENDER
    // ==========================================================================
    function renderStats() {
        if (!elements.statsGrid) return;
        const isBn = state.lang === 'bn';
        const statsList = getStatsSource();

        elements.statsGrid.innerHTML = statsList.map(stat => `
            <div class="stat-item">
                <div class="stat-icon">
                    <i class="fas fa-${stat.icon || 'star'}"></i>
                </div>
                <div class="stat-number">${stat.value}${stat.suffix || '+'}</div>
                <div class="stat-label">${isBn ? (stat.labelBn || stat.label) : stat.label}</div>
            </div>
        `).join('');
    }

    // ==========================================================================
    // 6. TOUR CATEGORIES & DESTINATIONS FILTERS
    // ==========================================================================
    function renderCategoryFilterPills() {
        if (!elements.categoryPillsContainer) return;
        const isBn = state.lang === 'bn';

        elements.categoryPillsContainer.innerHTML = tourCategories.map(cat => {
            const isActive = (cat.id === 'all' && state.category === 'all') || (cat.name === state.category);
            const name = isBn ? cat.nameBn : cat.name;
            return `
                <button type="button" class="pill-btn ${isActive ? 'active' : ''}" data-category="${cat.id}">
                    <i class="fas fa-${cat.icon}"></i>
                    <span>${name}</span>
                </button>
            `;
        }).join('');

        // Add click events to pills
        elements.categoryPillsContainer.querySelectorAll('.pill-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const catId = btn.getAttribute('data-category');
                const selectedCatObj = tourCategories.find(c => c.id === catId);
                state.category = selectedCatObj ? (selectedCatObj.id === 'all' ? 'all' : selectedCatObj.name) : 'all';
                
                // Update active pill UI
                elements.categoryPillsContainer.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                renderAllTours();
            });
        });
    }

    function renderDestinationDropdown() {
        if (!elements.destinationSelect) return;
        const isBn = state.lang === 'bn';

        elements.destinationSelect.innerHTML = tourDestinations.map(dest => {
            const isAll = dest === 'All';
            const label = isAll ? (isBn ? 'সকল গন্তব্য' : 'All Destinations') : dest;
            return `<option value="${dest}" ${state.destination === dest ? 'selected' : ''}>${label}</option>`;
        }).join('');
    }

    function renderTourSelectOptions() {
        if (!elements.contactFormTourSelect) return;
        const isBn = state.lang === 'bn';
        const activeTours = getToursSource();

        elements.contactFormTourSelect.innerHTML = `
            <option value="">${isBn ? '-- ট্যুর প্যাকেজ নির্বাচন করুন --' : '-- Select a Tour Package --'}</option>
            ${activeTours.map(t => `<option value="${t.title}">${isBn ? (t.titleBn || t.title) : t.title} (${isBn ? (t.durationBn || t.duration) : t.duration} - ৳${t.price})</option>`).join('')}
            <option value="Custom Tour">${isBn ? 'কাস্টম / কর্পোরেট ট্যুর' : 'Custom / Corporate Tour'}</option>
        `;
    }

    // ==========================================================================
    // 7. TOURS FILTERING, SEARCHING & SORTING LOGIC
    // ==========================================================================
    function getFilteredTours() {
        let result = [...getToursSource()];

        // 1. Search Query
        if (state.searchQuery.trim()) {
            const query = state.searchQuery.toLowerCase().trim();
            result = result.filter(t => {
                return (
                    t.title.toLowerCase().includes(query) ||
                    (t.titleBn && t.titleBn.toLowerCase().includes(query)) ||
                    t.destination.toLowerCase().includes(query) ||
                    (t.destinationBn && t.destinationBn.toLowerCase().includes(query)) ||
                    t.category.toLowerCase().includes(query) ||
                    t.description.toLowerCase().includes(query) ||
                    t.price.toString().includes(query)
                );
            });
        }

        // 2. Category Filter
        if (state.category !== 'all') {
            result = result.filter(t => t.category === state.category);
        }

        // 3. Destination Filter
        if (state.destination !== 'All') {
            result = result.filter(t => t.destination === state.destination);
        }

        // 4. Sorting
        if (state.sortBy === 'price-low') {
            result.sort((a, b) => a.price - b.price);
        } else if (state.sortBy === 'price-high') {
            result.sort((a, b) => b.price - a.price);
        } else if (state.sortBy === 'date') {
            result.sort((a, b) => new Date(a.date) - new Date(b.date));
        } else if (state.sortBy === 'popular') {
            result.sort((a, b) => (b.seatsTotal - b.seatsAvailable) - (a.seatsTotal - a.seatsAvailable));
        } else {
            // Newest (Default ID desc)
            result.sort((a, b) => b.id - a.id);
        }

        return result;
    }

    function setupSearchAndFilters() {
        // Hero quick search
        if (elements.heroSearchBtn && elements.heroSearchInput) {
            const handleHeroSearch = () => {
                const q = elements.heroSearchInput.value.trim();
                state.searchQuery = q;
                if (elements.searchInput) {
                    elements.searchInput.value = q;
                    toggleSearchClear(q.length > 0);
                }
                renderAllTours();
                // Scroll down to tours hub
                const toursSection = document.getElementById('tours-section');
                if (toursSection) {
                    toursSection.scrollIntoView({ behavior: 'smooth' });
                }
            };

            elements.heroSearchBtn.addEventListener('click', handleHeroSearch);
            elements.heroSearchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') handleHeroSearch();
            });
        }

        // Main Search Input
        if (elements.searchInput) {
            elements.searchInput.addEventListener('input', (e) => {
                state.searchQuery = e.target.value;
                toggleSearchClear(state.searchQuery.length > 0);
                renderAllTours();
            });
        }

        // Clear Search Button
        if (elements.searchClearBtn) {
            elements.searchClearBtn.addEventListener('click', () => {
                state.searchQuery = '';
                elements.searchInput.value = '';
                toggleSearchClear(false);
                renderAllTours();
            });
        }

        function toggleSearchClear(show) {
            if (elements.searchClearBtn) {
                elements.searchClearBtn.classList.toggle('active', show);
            }
        }

        // Destination Dropdown
        if (elements.destinationSelect) {
            elements.destinationSelect.addEventListener('change', (e) => {
                state.destination = e.target.value;
                renderAllTours();
            });
        }

        // Sort Dropdown
        if (elements.sortSelect) {
            elements.sortSelect.addEventListener('change', (e) => {
                state.sortBy = e.target.value;
                renderAllTours();
            });
        }
    }

    // ==========================================================================
    // 8. RENDER TOUR CARDS
    // ==========================================================================
    function createTourCardHTML(tour) {
        const isBn = state.lang === 'bn';
        const t = translations[state.lang] || translations.en;
        
        const title = isBn ? (tour.titleBn || tour.title) : tour.title;
        const destination = isBn ? (tour.destinationBn || tour.destination) : tour.destination;
        const category = isBn ? (tour.categoryBn || tour.category) : tour.category;
        const dateDisplay = isBn ? (tour.dateDisplayBn || tour.dateDisplay) : tour.dateDisplay;
        const duration = isBn ? (tour.durationBn || tour.duration) : tour.duration;
        const badge = isBn ? (tour.badgeBn || tour.badge) : tour.badge;
        const seatsLeftText = `${tour.seatsAvailable} ${t.seatsLeft}`;

        return `
            <article class="tour-card" data-tour-id="${tour.id}">
                <div class="tour-card-image-wrap">
                    <img class="tour-card-img" src="${tour.mainImage}" alt="${title}" loading="lazy" onerror="this.src='images/placeholder.svg'" />
                    <div class="tour-card-overlay"></div>
                    ${badge ? `<span class="tour-badge-top">${badge}</span>` : ''}
                    <span class="tour-badge-destination"><i class="fas fa-map-marker-alt"></i> ${destination}</span>
                    <span class="tour-badge-category">${category}</span>
                </div>
                <div class="tour-card-body">
                    <h3 class="tour-card-title">${title}</h3>
                    <div class="tour-meta-row">
                        <div class="tour-meta-item">
                            <i class="far fa-calendar-alt"></i>
                            <span>${dateDisplay}</span>
                        </div>
                        <div class="tour-meta-item">
                            <i class="far fa-clock"></i>
                            <span>${duration}</span>
                        </div>
                    </div>
                    <p class="tour-card-desc">${tour.description}</p>
                    <div class="tour-card-footer">
                        <div class="tour-price-box">
                            <span class="tour-price-label">${t.startingFrom}</span>
                            <div class="tour-price-amount">
                                ৳${tour.price.toLocaleString()}
                                ${tour.originalPrice ? `<span class="tour-price-original">৳${tour.originalPrice.toLocaleString()}</span>` : ''}
                            </div>
                        </div>
                        <button type="button" class="btn-card-details" onclick="window.sptgApp.openTourModal(${tour.id})">
                            <span>${t.viewDetails}</span>
                            <i class="fas fa-arrow-right"></i>
                        </button>
                    </div>
                </div>
            </article>
        `;
    }

    function renderFeaturedTours() {
        if (!elements.featuredContainer) return;
        const featured = getToursSource().filter(t => t.isFeatured);
        elements.featuredContainer.innerHTML = featured.map(createTourCardHTML).join('');
    }

    function renderAllTours() {
        if (!elements.allToursContainer) return;
        const filtered = getFilteredTours();
        const t = translations[state.lang] || translations.en;

        // Update count badge
        if (elements.resultsCountBadge) {
            elements.resultsCountBadge.textContent = state.lang === 'bn'
                ? `পাওয়া গেছে: ${filtered.length} টি ট্যুর`
                : `Found: ${filtered.length} Tours`;
        }

        if (filtered.length === 0) {
            elements.allToursContainer.innerHTML = `
                <div class="empty-state-box">
                    <div class="empty-state-icon"><i class="fas fa-search-location"></i></div>
                    <h4 class="empty-state-title">${t.noToursFound}</h4>
                    <p class="empty-state-desc">Try clearing your search terms or selecting a different category.</p>
                    <button type="button" class="btn btn-primary" onclick="window.sptgApp.resetFilters()">
                        <i class="fas fa-redo"></i> ${t.resetFilters}
                    </button>
                </div>
            `;
            return;
        }

        elements.allToursContainer.innerHTML = filtered.map(createTourCardHTML).join('');
    }

    // ==========================================================================
    // 9. UPCOMING TOURS & COUNTDOWN SYSTEM
    // ==========================================================================
    function renderUpcomingTours() {
        if (!elements.upcomingContainer) return;
        const isBn = state.lang === 'bn';
        const t = translations[state.lang] || translations.en;
        const upcoming = getToursSource().filter(t => t.status === 'upcoming');

        elements.upcomingContainer.innerHTML = upcoming.map(tour => {
            const title = isBn ? (tour.titleBn || tour.title) : tour.title;
            const destination = isBn ? (tour.destinationBn || tour.destination) : tour.destination;
            const dateDisplay = isBn ? (tour.dateDisplayBn || tour.dateDisplay) : tour.dateDisplay;

            return `
                <div class="upcoming-card" data-tour-id="${tour.id}" data-date="${tour.date}">
                    <div class="upcoming-card-header">
                        <img src="${tour.mainImage}" alt="${title}" loading="lazy" onerror="this.src='images/placeholder.svg'" />
                        <div class="upcoming-card-header-overlay"></div>
                    </div>
                    <div class="upcoming-card-body">
                        <span class="upcoming-date-badge"><i class="far fa-calendar-check"></i> ${dateDisplay} • ${destination}</span>
                        <h3 class="upcoming-title">${title}</h3>
                        
                        <!-- Live Countdown Digit Box -->
                        <div class="countdown-box" id="countdown-box-${tour.id}">
                            <div class="countdown-label">${isBn ? 'ট্যুর শুরু হতে বাকি' : 'Tour Starts In'}</div>
                            <div class="countdown-timer-digits">
                                <div class="countdown-segment">
                                    <span class="countdown-number" id="cd-days-${tour.id}">00</span>
                                    <span class="countdown-unit">${t.countdownDays}</span>
                                </div>
                                <span class="countdown-colon">:</span>
                                <div class="countdown-segment">
                                    <span class="countdown-number" id="cd-hours-${tour.id}">00</span>
                                    <span class="countdown-unit">${t.countdownHours}</span>
                                </div>
                                <span class="countdown-colon">:</span>
                                <div class="countdown-segment">
                                    <span class="countdown-number" id="cd-mins-${tour.id}">00</span>
                                    <span class="countdown-unit">${t.countdownMins}</span>
                                </div>
                                <span class="countdown-colon">:</span>
                                <div class="countdown-segment">
                                    <span class="countdown-number" id="cd-secs-${tour.id}">00</span>
                                    <span class="countdown-unit">${t.countdownSecs}</span>
                                </div>
                            </div>
                        </div>

                        <div class="upcoming-footer">
                            <div class="tour-price-box">
                                <span class="tour-price-label">${t.startingFrom}</span>
                                <div class="tour-price-amount" style="color: var(--secondary-light);">
                                    ৳${tour.price.toLocaleString()}
                                </div>
                            </div>
                            <button type="button" class="btn btn-primary" style="padding: 8px 18px; font-size: 0.88rem;" onclick="window.sptgApp.openTourModal(${tour.id})">
                                <i class="fas fa-ticket-alt"></i>
                                <span>${t.viewDetails}</span>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        updateCountdowns();
    }

    function startCountdownEngine() {
        if (countdownIntervalId) clearInterval(countdownIntervalId);
        countdownIntervalId = setInterval(updateCountdowns, 1000);
    }

    function updateCountdowns() {
        const upcomingCards = document.querySelectorAll('.upcoming-card');
        const now = new Date().getTime();
        const t = translations[state.lang] || translations.en;

        upcomingCards.forEach(card => {
            const tourId = card.getAttribute('data-tour-id');
            const targetDateStr = card.getAttribute('data-date');
            const targetDate = new Date(`${targetDateStr}T06:00:00+06:00`).getTime();
            const difference = targetDate - now;

            const daysEl = document.getElementById(`cd-days-${tourId}`);
            const hoursEl = document.getElementById(`cd-hours-${tourId}`);
            const minsEl = document.getElementById(`cd-mins-${tourId}`);
            const secsEl = document.getElementById(`cd-secs-${tourId}`);
            const countdownBox = document.getElementById(`countdown-box-${tourId}`);

            if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

            if (difference <= 0) {
                if (countdownBox) {
                    countdownBox.innerHTML = `
                        <div style="text-align:center; padding: 0.5rem; color: var(--accent); font-weight: 700;">
                            <i class="fas fa-plane-departure"></i> ${t.tourStarted}
                        </div>
                    `;
                }
                return;
            }

            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);

            daysEl.textContent = String(days).padStart(2, '0');
            hoursEl.textContent = String(hours).padStart(2, '0');
            minsEl.textContent = String(minutes).padStart(2, '0');
            secsEl.textContent = String(seconds).padStart(2, '0');
        });
    }

    // ==========================================================================
    // 10. TOUR DETAILS MODAL & SOCIAL MEDIA CAPTION
    // ==========================================================================
    function setupModalEvents() {
        if (elements.modalCloseBtn) {
            elements.modalCloseBtn.addEventListener('click', closeTourModal);
        }

        if (elements.tourModal) {
            elements.tourModal.addEventListener('click', (e) => {
                if (e.target === elements.tourModal) closeTourModal();
            });
        }

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && elements.tourModal.classList.contains('open')) {
                closeTourModal();
            }
        });
    }

    function openTourModal(tourId) {
        const tour = (window.sptgStorage ? window.sptgStorage.getTourById(tourId) : getAllToursSource().find(t => t.id === tourId));
        if (!tour) return;

        state.currentModalTour = tour;
        renderModalContent(tour);

        elements.tourModal.classList.add('open');
        document.body.classList.add('modal-open');
    }

    function closeTourModal() {
        elements.tourModal.classList.remove('open');
        document.body.classList.remove('modal-open');
        state.currentModalTour = null;
    }

    function renderModalContent(tour) {
        if (!elements.modalContent) return;
        const isBn = state.lang === 'bn';
        const t = translations[state.lang] || translations.en;

        const title = isBn ? (tour.titleBn || tour.title) : tour.title;
        const destination = isBn ? (tour.destinationBn || tour.destination) : tour.destination;
        const category = isBn ? (tour.categoryBn || tour.category) : tour.category;
        const dateDisplay = isBn ? (tour.dateDisplayBn || tour.dateDisplay) : tour.dateDisplay;
        const duration = isBn ? (tour.durationBn || tour.duration) : tour.duration;

        // WhatsApp direct booking message
        const waText = encodeURIComponent(`Hello Savar Paradise! I want to book "${tour.title}" scheduled for ${tour.dateDisplay}. Please share the booking procedure.`);
        const waLink = `https://wa.me/${agencyInfo.whatsappNumber}?text=${waText}`;

        elements.modalContent.innerHTML = `
            <!-- Modal Media Header -->
            <div class="modal-media-header">
                <img id="modal-active-img" class="modal-main-image" src="${tour.mainImage}" alt="${title}" onerror="this.src='images/placeholder.svg'" />
                <div class="modal-image-overlay"></div>
                <div class="modal-header-info">
                    <div class="modal-badges-row">
                        <span class="tour-badge-destination"><i class="fas fa-map-marker-alt"></i> ${destination}</span>
                        <span class="tour-badge-category">${category}</span>
                        ${tour.badge ? `<span class="tour-badge-top" style="position:static;">${isBn ? (tour.badgeBn || tour.badge) : tour.badge}</span>` : ''}
                    </div>
                    <h2 class="modal-title">${title}</h2>
                </div>
            </div>

            <!-- Thumbnail Strip -->
            ${tour.images && tour.images.length > 1 ? `
                <div class="modal-thumbnails-strip">
                    ${tour.images.map((imgUrl, idx) => `
                        <img src="${imgUrl}" class="modal-thumb ${idx === 0 ? 'active' : ''}" alt="Preview ${idx + 1}" onclick="window.sptgApp.switchModalImage('${imgUrl}', this)" onerror="this.src='images/placeholder.svg'" />
                    `).join('')}
                </div>
            ` : ''}

            <!-- Modal Body Details -->
            <div class="modal-body">
                
                <!-- Quick Specs Grid -->
                <div class="modal-specs-grid">
                    <div class="modal-spec-item">
                        <i class="fas fa-tag modal-spec-icon"></i>
                        <div>
                            <div class="modal-spec-label">${t.startingFrom}</div>
                            <div class="modal-spec-value" style="color: var(--primary);">৳${tour.price.toLocaleString()}</div>
                        </div>
                    </div>
                    <div class="modal-spec-item">
                        <i class="far fa-calendar-alt modal-spec-icon"></i>
                        <div>
                            <div class="modal-spec-label">${t.dateLabel}</div>
                            <div class="modal-spec-value">${dateDisplay}</div>
                        </div>
                    </div>
                    <div class="modal-spec-item">
                        <i class="far fa-clock modal-spec-icon"></i>
                        <div>
                            <div class="modal-spec-label">${t.durationLabel}</div>
                            <div class="modal-spec-value">${duration}</div>
                        </div>
                    </div>
                    <div class="modal-spec-item">
                        <i class="fas fa-chair modal-spec-icon"></i>
                        <div>
                            <div class="modal-spec-label">${t.seatsLeft}</div>
                            <div class="modal-spec-value">${tour.seatsAvailable} / ${tour.seatsTotal}</div>
                        </div>
                    </div>
                    <div class="modal-spec-item">
                        <i class="fas fa-bus modal-spec-icon"></i>
                        <div>
                            <div class="modal-spec-label">Transport</div>
                            <div class="modal-spec-value">${tour.transportation || 'Included'}</div>
                        </div>
                    </div>
                    <div class="modal-spec-item">
                        <i class="fas fa-hotel modal-spec-icon"></i>
                        <div>
                            <div class="modal-spec-label">Stay</div>
                            <div class="modal-spec-value">${tour.accommodation || 'Standard'}</div>
                        </div>
                    </div>
                </div>

                <!-- 1. Overview -->
                <div class="modal-section-block">
                    <h3 class="modal-section-title"><i class="fas fa-info-circle" style="color: var(--primary);"></i> ${t.modalOverview}</h3>
                    <p style="font-size: 1.02rem; line-height: 1.7; color: var(--text-main);">${tour.description}</p>
                </div>

                <!-- 2. Highlights -->
                ${tour.highlights && tour.highlights.length > 0 ? `
                    <div class="modal-section-block">
                        <h3 class="modal-section-title"><i class="fas fa-star" style="color: var(--accent);"></i> ${t.modalHighlights}</h3>
                        <div class="highlights-list">
                            ${tour.highlights.map(h => `
                                <div class="checklist-item">
                                    <i class="fas fa-check-circle check-icon-green"></i>
                                    <span>${h}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}

                <!-- 3. Package Inclusions & Exclusions -->
                <div class="modal-section-block" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem;">
                    <div>
                        <h3 class="modal-section-title" style="color: var(--primary-dark);"><i class="fas fa-check-double" style="color: var(--primary);"></i> ${t.modalIncludes}</h3>
                        <div class="includes-list" style="display: flex; flex-direction: column; gap: 0.6rem;">
                            ${(tour.includes || []).map(inc => `
                                <div class="checklist-item">
                                    <i class="fas fa-check check-icon-green"></i>
                                    <span>${inc}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    <div>
                        <h3 class="modal-section-title" style="color: #b91c1c;"><i class="fas fa-times-circle" style="color: #ef4444;"></i> ${t.modalExcludes}</h3>
                        <div class="excludes-list" style="display: flex; flex-direction: column; gap: 0.6rem;">
                            ${(tour.excludes || []).map(exc => `
                                <div class="checklist-item">
                                    <i class="fas fa-times check-icon-red"></i>
                                    <span>${exc}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>

                <!-- 4. Itinerary Timeline -->
                ${tour.itinerary && tour.itinerary.length > 0 ? `
                    <div class="modal-section-block">
                        <h3 class="modal-section-title"><i class="fas fa-route" style="color: var(--secondary);"></i> ${t.modalItinerary}</h3>
                        <div class="itinerary-timeline">
                            ${tour.itinerary.map(item => `
                                <div class="itinerary-day">
                                    <div class="itinerary-day-title">${item.day} — ${item.title}</div>
                                    <div class="itinerary-activities-list">
                                        ${item.activities.map(act => `
                                            <div class="itinerary-activity-item">${act}</div>
                                        `).join('')}
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}

                <!-- 5. Meeting & Boarding Point -->
                ${tour.meetingPoint ? `
                    <div class="modal-section-block">
                        <h3 class="modal-section-title"><i class="fas fa-map-marked-alt" style="color: var(--ocean);"></i> ${t.modalMeetingPoint}</h3>
                        <p style="background: var(--bg-alt); padding: 12px 18px; border-radius: var(--radius-md); font-weight: 500;">
                            <i class="fas fa-location-arrow" style="color: var(--primary); margin-right: 6px;"></i> ${tour.meetingPoint}
                        </p>
                    </div>
                ` : ''}

                <!-- 6. Google Drive Photo Album (Conditionally Rendered) -->
                ${tour.driveLink ? `
                    <div class="modal-section-block" style="text-align: center; background: var(--ocean-soft); padding: 1.5rem; border-radius: var(--radius-lg); border: 1px dashed var(--ocean);">
                        <h4 style="font-size: 1.1rem; margin-bottom: 0.5rem; color: var(--ocean);">📸 High Resolution Tour Gallery</h4>
                        <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1rem;">View and download high quality pictures and memories from this tour on our official Google Drive album.</p>
                        <a href="${tour.driveLink}" target="_blank" rel="noopener noreferrer" class="btn btn-drive">
                            <i class="fab fa-google-drive"></i>
                            <span>${t.modalDriveAlbum}</span>
                            <i class="fas fa-external-link-alt" style="font-size: 0.8rem;"></i>
                        </a>
                    </div>
                ` : ''}

                <!-- 7. Social Media Promotional Caption (Core Requirement) -->
                <div class="modal-section-block">
                    <div class="social-caption-card">
                        <div class="caption-header">
                            <div class="caption-header-title">
                                <i class="fab fa-facebook" style="color: #1877f2;"></i>
                                <i class="fab fa-instagram" style="color: #e4405f;"></i>
                                <span>${t.modalSocialCaption}</span>
                            </div>
                            <div class="caption-copy-actions">
                                <button type="button" class="btn btn-copy-caption" onclick="window.sptgApp.copyCaption(${tour.id})">
                                    <i class="far fa-copy"></i>
                                    <span>${t.modalCopyCaption}</span>
                                </button>
                            </div>
                        </div>
                        <div class="caption-box-content" id="caption-content-${tour.id}">${tour.caption || 'Caption is not available for this tour.'}</div>
                    </div>
                </div>

                <!-- 8. Important Notes -->
                ${tour.importantNotes && tour.importantNotes.length > 0 ? `
                    <div class="modal-section-block">
                        <h3 class="modal-section-title"><i class="fas fa-exclamation-triangle" style="color: var(--accent);"></i> ${t.modalImportantNotes}</h3>
                        <ul style="list-style: disc; padding-left: 1.5rem; color: var(--text-muted); font-size: 0.9rem; display: flex; flex-direction: column; gap: 0.4rem;">
                            ${tour.importantNotes.map(n => `<li>${n}</li>`).join('')}
                        </ul>
                    </div>
                ` : ''}

            </div>

            <!-- Sticky Modal Footer CTA -->
            <div class="modal-footer-cta">
                <div class="modal-footer-price">
                    <span style="font-size: 0.75rem; text-transform: uppercase; color: var(--text-muted); font-weight: 700;">${t.startingFrom}</span>
                    <span style="font-family: var(--font-heading); font-size: 1.5rem; font-weight: 800; color: var(--primary);">৳${tour.price.toLocaleString()}</span>
                </div>
                <div class="modal-footer-actions">
                    <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">
                        <i class="fab fa-whatsapp"></i>
                        <span>Book on WhatsApp</span>
                    </a>
                    <a href="tel:${agencyInfo.phone}" class="btn btn-primary">
                        <i class="fas fa-phone-alt"></i>
                        <span>Call ${agencyInfo.phone}</span>
                    </a>
                </div>
            </div>
        `;
    }

    function switchModalImage(imgUrl, thumbEl) {
        const activeImg = document.getElementById('modal-active-img');
        if (activeImg) activeImg.src = imgUrl;

        document.querySelectorAll('.modal-thumb').forEach(el => el.classList.remove('active'));
        if (thumbEl) thumbEl.classList.add('active');
    }

    // ==========================================================================
    // 11. CLIPBOARD COPY CAPTION SYSTEM
    // ==========================================================================
    function copyCaption(tourId) {
        const tour = (window.sptgStorage ? window.sptgStorage.getTourById(tourId) : getAllToursSource().find(t => t.id === tourId));
        if (!tour || !tour.caption) {
            showToast("No caption text to copy!", "error");
            return;
        }

        const captionText = tour.caption.trim();

        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(captionText).then(() => {
                const t = translations[state.lang] || translations.en;
                showToast(t.toastCopied, "success");
            }).catch(() => {
                fallbackCopyText(captionText);
            });
        } else {
            fallbackCopyText(captionText);
        }
    }

    function fallbackCopyText(text) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();

        try {
            document.execCommand('copy');
            const t = translations[state.lang] || translations.en;
            showToast(t.toastCopied, "success");
        } catch (err) {
            showToast("Failed to copy caption. Please select and copy manually.", "error");
        }
        document.body.removeChild(textArea);
    }

    // ==========================================================================
    // 12. GALLERY & FULLSCREEN LIGHTBOX
    // ==========================================================================
    function renderGalleryTabs() {
        if (!elements.galleryFilterTabs) return;
        const destinations = ['All', 'Cox\'s Bazar', 'Sajek Valley', 'Bandarban', 'Sylhet', 'Sreemangal', 'Saint Martin', 'Tanguar Haor'];
        const isBn = state.lang === 'bn';

        elements.galleryFilterTabs.innerHTML = destinations.map(dest => `
            <button type="button" class="pill-btn ${state.galleryFilter === dest ? 'active' : ''}" onclick="window.sptgApp.filterGallery('${dest}')">
                <span>${dest === 'All' ? (isBn ? 'সকল স্থান' : 'All Places') : dest}</span>
            </button>
        `).join('');
    }

    function renderGallery(filter = 'All') {
        if (!elements.galleryContainer) return;
        state.galleryFilter = filter;
        renderGalleryTabs();

        state.filteredGallery = filter === 'All' 
            ? [...getGallerySource()] 
            : getGallerySource().filter(item => item.destination === filter);

        if (state.filteredGallery.length === 0) {
            elements.galleryContainer.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color: var(--text-muted);">No photos available for this location yet.</p>`;
            return;
        }

        elements.galleryContainer.innerHTML = state.filteredGallery.map((item, index) => `
            <div class="gallery-item" onclick="window.sptgApp.openLightbox(${index})">
                <img src="${item.imageUrl}" alt="${item.title}" loading="lazy" onerror="this.src='images/placeholder.svg'" />
                <div class="gallery-item-overlay">
                    <span class="gallery-item-dest"><i class="fas fa-map-pin"></i> ${item.destination}</span>
                    <h4 class="gallery-item-title">${item.title}</h4>
                </div>
            </div>
        `).join('');
    }

    function filterGallery(dest) {
        renderGallery(dest);
    }

    function setupLightboxEvents() {
        if (elements.lightboxCloseBtn) {
            elements.lightboxCloseBtn.addEventListener('click', closeLightbox);
        }
        if (elements.lightboxPrevBtn) {
            elements.lightboxPrevBtn.addEventListener('click', () => navigateLightbox(-1));
        }
        if (elements.lightboxNextBtn) {
            elements.lightboxNextBtn.addEventListener('click', () => navigateLightbox(1));
        }

        if (elements.lightboxModal) {
            elements.lightboxModal.addEventListener('click', (e) => {
                if (e.target === elements.lightboxModal) closeLightbox();
            });
        }

        // Keyboard Navigation
        document.addEventListener('keydown', (e) => {
            if (!elements.lightboxModal.classList.contains('open')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') navigateLightbox(-1);
            if (e.key === 'ArrowRight') navigateLightbox(1);
        });
    }

    function openLightbox(index) {
        if (!state.filteredGallery || state.filteredGallery.length === 0) return;
        state.lightboxIndex = index;
        updateLightboxDisplay();

        elements.lightboxModal.classList.add('open');
        document.body.classList.add('modal-open');
    }

    function closeLightbox() {
        elements.lightboxModal.classList.remove('open');
        document.body.classList.remove('modal-open');
    }

    function navigateLightbox(direction) {
        if (!state.filteredGallery || state.filteredGallery.length === 0) return;
        state.lightboxIndex = (state.lightboxIndex + direction + state.filteredGallery.length) % state.filteredGallery.length;
        updateLightboxDisplay();
    }

    function updateLightboxDisplay() {
        const item = state.filteredGallery[state.lightboxIndex];
        if (!item) return;

        elements.lightboxImg.src = item.imageUrl;
        elements.lightboxCaption.textContent = `${item.title} — ${item.caption || item.destination}`;
        elements.lightboxCounter.textContent = `${state.lightboxIndex + 1} / ${state.filteredGallery.length}`;
    }

    // ==========================================================================
    // 13. ABOUT US & WHY CHOOSE US
    // ==========================================================================
    function renderWhyChooseUs() {
        if (!elements.valuesGrid) return;
        const isBn = state.lang === 'bn';

        elements.valuesGrid.innerHTML = whyChooseUsData.map(item => `
            <div class="value-card">
                <div class="value-card-icon"><i class="fas fa-${item.icon}"></i></div>
                <h4 class="value-card-title">${isBn ? item.titleBn : item.title}</h4>
                <p class="value-card-desc">${item.description}</p>
            </div>
        `).join('');
    }

    // ==========================================================================
    // 14. CONTACT INQUIRY FORM
    // ==========================================================================
    function setupContactForm() {
        if (!elements.contactForm) return;

        elements.contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('form-name').value.trim();
            const phone = document.getElementById('form-phone').value.trim();
            const tour = document.getElementById('form-tour-select').value;
            const persons = document.getElementById('form-persons').value;
            const message = document.getElementById('form-message').value.trim();

            if (!name || !phone) {
                showToast("Please fill in your name and contact phone number.", "error");
                return;
            }

            // Store message in centralized storage
            if (window.sptgStorage) {
                window.sptgStorage.addMessage({ name, phone, tour, persons, message });
            }

            // Mock submission feedback
            const submitBtn = elements.contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Submitting...`;

            setTimeout(() => {
                const t = translations[state.lang] || translations.en;
                showToast(t.toastFormSuccess, "success");
                elements.contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
            }, 800);
        });
    }

    // ==========================================================================
    // 15. TOAST NOTIFICATION ENGINE
    // ==========================================================================
    function showToast(message, type = 'success', duration = 3500) {
        if (!elements.toastContainer) return;

        const toast = document.createElement('div');
        toast.className = `toast-message toast-${type}`;
        
        const icon = type === 'error' ? 'fa-exclamation-circle' : (type === 'info' ? 'fa-info-circle' : 'fa-check-circle');
        toast.innerHTML = `<i class="fas ${icon}" style="color: var(--primary-light);"></i> <span>${message}</span>`;

        elements.toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('fade-out');
            setTimeout(() => {
                if (toast.parentNode) toast.parentNode.removeChild(toast);
            }, 300);
        }, duration);
    }

    // Helper: Reset Filters
    function resetFilters() {
        state.searchQuery = '';
        state.category = 'all';
        state.destination = 'All';
        state.sortBy = 'newest';

        if (elements.searchInput) elements.searchInput.value = '';
        if (elements.destinationSelect) elements.destinationSelect.value = 'All';
        if (elements.sortSelect) elements.sortSelect.value = 'newest';

        renderCategoryFilterPills();
        renderAllTours();
    }

    // ==========================================================================
    // 16. EXPOSE PUBLIC INTERFACE
    // ==========================================================================
    window.sptgApp = {
        init,
        openTourModal,
        closeTourModal,
        switchModalImage,
        copyCaption,
        openLightbox,
        closeLightbox,
        filterGallery,
        resetFilters,
        setLanguage,
        showToast
    };

    // Auto initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
