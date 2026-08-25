/**
 * ==============================================================================
 * SAVAR PARADISE TOURS & TRAVELS — CENTRALIZED STORAGE LAYER
 * ==============================================================================
 * 
 * Architecture Note:
 * This layer abstracts all data operations (Tours, Agency Info, Stats, Gallery,
 * Messages, Activity Logs, and Homepage Settings).
 * 
 * In Demo/Development Mode:
 * Operates on browser `localStorage` with fallback seeds from `js/data.js`.
 * 
 * In Production Mode:
 * This storage interface can be swapped directly with a REST API, Firebase,
 * Supabase, Node.js or PHP/MySQL backend without rewriting public/admin UI code.
 * ==============================================================================
 */

(function(window) {
    'use strict';

    const STORAGE_KEYS = {
        TOURS: 'sptg_tours_data',
        AGENCY_INFO: 'sptg_agency_info',
        AGENCY_STATS: 'sptg_agency_stats',
        GALLERY: 'sptg_gallery_items',
        HOMEPAGE: 'sptg_homepage_settings',
        MESSAGES: 'sptg_booking_messages',
        ACTIVITIES: 'sptg_activity_logs',
        AUTH_SESSION: 'sptg_admin_session'
    };

    // Default Homepage Hero Settings
    const defaultHomepageSettings = {
        heroBadge: "SAVAR'S PREMIER TRAVEL AGENCY",
        heroTitlePrefix: "SAVAR ",
        heroTitleHighlight: "PARADISE",
        heroSubtitle: "TOURS & TRAVELS",
        heroTagline: "Discover. Explore. Experience.",
        heroDescription: "Embark on extraordinary adventures across Bangladesh. Professional tour management, transparent pricing, and unforgettable memories.",
        primaryBtnText: "Explore Tours",
        primaryBtnLink: "#tours-section",
        secondaryBtnText: "Contact Us",
        secondaryBtnLink: "#contact-section"
    };

    class AppStorage {
        constructor() {
            this.initSeeds();
        }

        // Initialize default seed data if localStorage is empty
        initSeeds() {
            try {
                if (!localStorage.getItem(STORAGE_KEYS.TOURS)) {
                    const seedTours = (typeof tours !== 'undefined' && Array.isArray(tours)) ? tours : [];
                    localStorage.setItem(STORAGE_KEYS.TOURS, JSON.stringify(seedTours));
                }

                if (!localStorage.getItem(STORAGE_KEYS.AGENCY_INFO)) {
                    const seedAgency = (typeof agencyInfo !== 'undefined') ? agencyInfo : {};
                    localStorage.setItem(STORAGE_KEYS.AGENCY_INFO, JSON.stringify(seedAgency));
                }

                if (!localStorage.getItem(STORAGE_KEYS.AGENCY_STATS)) {
                    const seedStats = (typeof agencyStats !== 'undefined' && Array.isArray(agencyStats)) ? agencyStats : [];
                    localStorage.setItem(STORAGE_KEYS.AGENCY_STATS, JSON.stringify(seedStats));
                }

                if (!localStorage.getItem(STORAGE_KEYS.GALLERY)) {
                    const seedGallery = (typeof galleryItems !== 'undefined' && Array.isArray(galleryItems)) ? galleryItems : [];
                    localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(seedGallery));
                }

                if (!localStorage.getItem(STORAGE_KEYS.HOMEPAGE)) {
                    localStorage.setItem(STORAGE_KEYS.HOMEPAGE, JSON.stringify(defaultHomepageSettings));
                }

                if (!localStorage.getItem(STORAGE_KEYS.MESSAGES)) {
                    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify([]));
                }

                if (!localStorage.getItem(STORAGE_KEYS.ACTIVITIES)) {
                    const initialActivities = [
                        { id: 1, action: "System Initialized", details: "Default travel database loaded successfully", timestamp: new Date().toISOString() }
                    ];
                    localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(initialActivities));
                }

                // Automatic upgrade for existing cached localStorage
                const storedAgencyRaw = localStorage.getItem(STORAGE_KEYS.AGENCY_INFO);
                if (storedAgencyRaw) {
                    const storedAgency = JSON.parse(storedAgencyRaw);
                    if (storedAgency) {
                        let agencyUpdated = false;
                        if (storedAgency.phone === "01777777777" || storedAgency.whatsappNumber === "8801777777777") {
                            storedAgency.phone = "01855986111";
                            storedAgency.phoneDisplay = "+880 1855-986111";
                            storedAgency.whatsappNumber = "8801855986111";
                            if (storedAgency.socialLinks) {
                                storedAgency.socialLinks.whatsapp = "https://wa.me/8801855986111?text=Hello%20Savar%20Paradise!%20I%20am%20interested%20in%20a%20tour";
                            }
                            agencyUpdated = true;
                        }
                        if (storedAgency.socialLinks && (!storedAgency.socialLinks.googleMap || storedAgency.socialLinks.googleMap.includes("Savar+Dhaka+Bangladesh"))) {
                            storedAgency.socialLinks.googleMap = "https://www.google.com/maps/place/Bangladesh+Paradise+Tours+%26+Travels/@23.8517286,90.2590041,65m/data=!3m2!1e3!5s0x3755ebd399c90bf5:0x83cafca7e98bc57e!4m14!1m7!3m6!1s0x3755ebd3a31fc6e1:0xe55aca4d05ef4fa2!2sSavar+New+Market!8m2!3d23.8506918!4d90.259203!16s%2Fg%2F1hd_v9m3t!3m5!1s0x3755eb00487beb8b:0x52c7f4b8f981df86!8m2!3d23.8519028!4d90.2591577!16s%2Fg%2F11zktb7ycc?entry=ttu&g_ep=EgoyMDI2MDgxOS4wIKXMDSoASAFQAw%3D%3D";
                            agencyUpdated = true;
                        }
                        if (agencyUpdated) {
                            localStorage.setItem(STORAGE_KEYS.AGENCY_INFO, JSON.stringify(storedAgency));
                        }
                    }
                }

                // Automatic category migration (Only Day Tour & Relax Tour)
                const storedToursRaw = localStorage.getItem(STORAGE_KEYS.TOURS);
                if (storedToursRaw) {
                    const storedTours = JSON.parse(storedToursRaw);
                    if (Array.isArray(storedTours)) {
                        let updated = false;
                        storedTours.forEach(t => {
                            if (t.category !== 'Day Tour' && t.category !== 'Relax Tour') {
                                if (t.category === 'One Day Tour' || (t.duration && t.duration.includes('1 Day')) || (t.title && t.title.toLowerCase().includes('day')) || t.id === 4 || t.id === 5 || t.id === 8) {
                                    t.category = 'Day Tour';
                                    t.categoryBn = 'ডে ট্যুর';
                                } else {
                                    t.category = 'Relax Tour';
                                    t.categoryBn = 'রিলাক্স ট্যুর';
                                }
                                updated = true;
                            }
                        });
                        if (updated) {
                            localStorage.setItem(STORAGE_KEYS.TOURS, JSON.stringify(storedTours));
                        }
                    }
                }
            } catch (err) {
                console.warn("localStorage is not available or restricted; using memory fallback", err);
            }
        }

        // --- 1. TOURS CRUD ---
        getTours() {
            try {
                const data = localStorage.getItem(STORAGE_KEYS.TOURS);
                return data ? JSON.parse(data) : ((typeof tours !== 'undefined') ? tours : []);
            } catch (e) {
                return (typeof tours !== 'undefined') ? tours : [];
            }
        }

        getPublishedTours() {
            const allTours = this.getTours();
            return allTours.filter(t => t.status !== 'draft');
        }

        getTourById(id) {
            const numId = Number(id);
            const all = this.getTours();
            return all.find(t => t.id === numId) || null;
        }

        saveTour(tourData) {
            const all = this.getTours();
            const existingIndex = all.findIndex(t => t.id === Number(tourData.id));

            if (existingIndex > -1) {
                // Update existing tour
                all[existingIndex] = { ...all[existingIndex], ...tourData, updatedAt: new Date().toISOString() };
                this.logActivity("Updated Tour", `Modified package "${tourData.title}"`);
            } else {
                // Create new tour with incremental ID if missing
                const newId = tourData.id ? Number(tourData.id) : (all.length > 0 ? Math.max(...all.map(t => t.id)) + 1 : 1);
                const newTour = {
                    ...tourData,
                    id: newId,
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                };
                all.unshift(newTour);
                this.logActivity("Created Tour", `Added new package "${tourData.title}"`);
            }

            localStorage.setItem(STORAGE_KEYS.TOURS, JSON.stringify(all));
            return true;
        }

        deleteTour(id) {
            const numId = Number(id);
            const all = this.getTours();
            const tourToDelete = all.find(t => t.id === numId);
            const filtered = all.filter(t => t.id !== numId);
            
            localStorage.setItem(STORAGE_KEYS.TOURS, JSON.stringify(filtered));
            if (tourToDelete) {
                this.logActivity("Deleted Tour", `Removed package "${tourToDelete.title}" (ID: ${numId})`);
            }
            return true;
        }

        duplicateTour(id) {
            const tour = this.getTourById(id);
            if (!tour) return null;

            const all = this.getTours();
            const newId = all.length > 0 ? Math.max(...all.map(t => t.id)) + 1 : 1;
            
            const duplicated = {
                ...JSON.parse(JSON.stringify(tour)),
                id: newId,
                title: `${tour.title} (Copy)`,
                titleBn: tour.titleBn ? `${tour.titleBn} (কপি)` : `${tour.title} (কপি)`,
                status: "draft", // Defaults to draft for safety
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };

            all.unshift(duplicated);
            localStorage.setItem(STORAGE_KEYS.TOURS, JSON.stringify(all));
            this.logActivity("Duplicated Tour", `Cloned "${tour.title}" as new Draft (ID: ${newId})`);
            return duplicated;
        }

        // --- 2. AGENCY INFO ---
        getAgencyInfo() {
            try {
                const data = localStorage.getItem(STORAGE_KEYS.AGENCY_INFO);
                return data ? JSON.parse(data) : ((typeof agencyInfo !== 'undefined') ? agencyInfo : {});
            } catch (e) {
                return (typeof agencyInfo !== 'undefined') ? agencyInfo : {};
            }
        }

        saveAgencyInfo(infoData) {
            const current = this.getAgencyInfo();
            const updated = { ...current, ...infoData, updatedAt: new Date().toISOString() };
            localStorage.setItem(STORAGE_KEYS.AGENCY_INFO, JSON.stringify(updated));
            this.logActivity("Updated Settings", "Modified agency profile and contact information");
            return updated;
        }

        // --- 3. STATISTICS ---
        getStats() {
            try {
                const data = localStorage.getItem(STORAGE_KEYS.AGENCY_STATS);
                return data ? JSON.parse(data) : ((typeof agencyStats !== 'undefined') ? agencyStats : []);
            } catch (e) {
                return (typeof agencyStats !== 'undefined') ? agencyStats : [];
            }
        }

        saveStats(statsArray) {
            localStorage.setItem(STORAGE_KEYS.AGENCY_STATS, JSON.stringify(statsArray));
            this.logActivity("Updated Stats", "Modified agency achievement metrics");
            return statsArray;
        }

        // --- 4. HOMEPAGE SETTINGS ---
        getHomepageSettings() {
            try {
                const data = localStorage.getItem(STORAGE_KEYS.HOMEPAGE);
                return data ? JSON.parse(data) : defaultHomepageSettings;
            } catch (e) {
                return defaultHomepageSettings;
            }
        }

        saveHomepageSettings(settings) {
            const current = this.getHomepageSettings();
            const updated = { ...current, ...settings, updatedAt: new Date().toISOString() };
            localStorage.setItem(STORAGE_KEYS.HOMEPAGE, JSON.stringify(updated));
            this.logActivity("Updated Homepage", "Modified hero banner and homepage texts");
            return updated;
        }

        // --- 5. GALLERY ITEMS ---
        getGallery() {
            try {
                const data = localStorage.getItem(STORAGE_KEYS.GALLERY);
                return data ? JSON.parse(data) : ((typeof galleryItems !== 'undefined') ? galleryItems : []);
            } catch (e) {
                return (typeof galleryItems !== 'undefined') ? galleryItems : [];
            }
        }

        saveGalleryItem(item) {
            const all = this.getGallery();
            const newId = item.id ? Number(item.id) : (all.length > 0 ? Math.max(...all.map(g => g.id)) + 1 : 1);
            const newItem = { ...item, id: newId, createdAt: new Date().toISOString() };
            all.unshift(newItem);
            localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(all));
            this.logActivity("Added Photo", `Added new image "${item.title || 'Untitled'}" to gallery`);
            return newItem;
        }

        deleteGalleryItem(id) {
            const numId = Number(id);
            const all = this.getGallery();
            const filtered = all.filter(g => g.id !== numId);
            localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(filtered));
            this.logActivity("Deleted Photo", `Removed image (ID: ${numId}) from gallery`);
            return true;
        }

        // --- 6. BOOKING MESSAGES & INQUIRIES ---
        getMessages() {
            try {
                const data = localStorage.getItem(STORAGE_KEYS.MESSAGES);
                return data ? JSON.parse(data) : [];
            } catch (e) {
                return [];
            }
        }

        addMessage(msg) {
            const all = this.getMessages();
            const newMsg = {
                id: Date.now(),
                ...msg,
                status: "unread", // "unread", "contacted", "closed"
                createdAt: new Date().toISOString()
            };
            all.unshift(newMsg);
            localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(all));
            this.logActivity("New Booking Inquiry", `Received message from ${msg.name || 'Visitor'} for ${msg.tour || 'General Inquiries'}`);
            return newMsg;
        }

        deleteMessage(id) {
            const all = this.getMessages();
            const filtered = all.filter(m => m.id !== Number(id));
            localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(filtered));
            return true;
        }

        markMessageStatus(id, status) {
            const all = this.getMessages();
            const msg = all.find(m => m.id === Number(id));
            if (msg) {
                msg.status = status;
                localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(all));
            }
            return true;
        }

        // --- 7. ACTIVITY LOGGING ---
        getActivities(limit = 20) {
            try {
                const data = localStorage.getItem(STORAGE_KEYS.ACTIVITIES);
                const list = data ? JSON.parse(data) : [];
                return list.slice(0, limit);
            } catch (e) {
                return [];
            }
        }

        logActivity(action, details) {
            try {
                const all = this.getActivities(50);
                const newLog = {
                    id: Date.now(),
                    action,
                    details,
                    timestamp: new Date().toISOString()
                };
                all.unshift(newLog);
                localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(all.slice(0, 50)));
            } catch (e) {
                // Ignore logging errors
            }
        }

        // --- 8. BACKUP EXPORT & IMPORT ---
        exportBackup() {
            const backupData = {
                version: "1.0",
                exportedAt: new Date().toISOString(),
                agencyInfo: this.getAgencyInfo(),
                homepageSettings: this.getHomepageSettings(),
                agencyStats: this.getStats(),
                tours: this.getTours(),
                galleryItems: this.getGallery(),
                messages: this.getMessages(),
                activityLogs: this.getActivities()
            };

            const jsonStr = JSON.stringify(backupData, null, 2);
            const blob = new Blob([jsonStr], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            
            const dateStr = new Date().toISOString().slice(0, 10);
            const a = document.createElement("a");
            a.href = url;
            a.download = `savar-paradise-backup-${dateStr}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            this.logActivity("Exported Backup", `Downloaded full JSON backup file (savar-paradise-backup-${dateStr}.json)`);
            return true;
        }

        importBackup(jsonString) {
            try {
                const data = JSON.parse(jsonString);
                if (!data || typeof data !== 'object') {
                    throw new Error("Invalid JSON structure");
                }

                if (Array.isArray(data.tours)) {
                    localStorage.setItem(STORAGE_KEYS.TOURS, JSON.stringify(data.tours));
                }
                if (data.agencyInfo && typeof data.agencyInfo === 'object') {
                    localStorage.setItem(STORAGE_KEYS.AGENCY_INFO, JSON.stringify(data.agencyInfo));
                }
                if (Array.isArray(data.agencyStats)) {
                    localStorage.setItem(STORAGE_KEYS.AGENCY_STATS, JSON.stringify(data.agencyStats));
                }
                if (data.homepageSettings && typeof data.homepageSettings === 'object') {
                    localStorage.setItem(STORAGE_KEYS.HOMEPAGE, JSON.stringify(data.homepageSettings));
                }
                if (Array.isArray(data.galleryItems)) {
                    localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(data.galleryItems));
                }
                if (Array.isArray(data.messages)) {
                    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(data.messages));
                }

                this.logActivity("Imported Backup", "Restored full database from uploaded JSON backup file");
                return { success: true, message: "Backup successfully imported!" };
            } catch (err) {
                return { success: false, message: err.message || "Failed to parse backup file" };
            }
        }

        resetDemoData() {
            try {
                const seedTours = (typeof tours !== 'undefined' && Array.isArray(tours)) ? tours : [];
                const seedAgency = (typeof agencyInfo !== 'undefined') ? agencyInfo : {};
                const seedStats = (typeof agencyStats !== 'undefined' && Array.isArray(agencyStats)) ? agencyStats : [];
                const seedGallery = (typeof galleryItems !== 'undefined' && Array.isArray(galleryItems)) ? galleryItems : [];

                localStorage.setItem(STORAGE_KEYS.TOURS, JSON.stringify(seedTours));
                localStorage.setItem(STORAGE_KEYS.AGENCY_INFO, JSON.stringify(seedAgency));
                localStorage.setItem(STORAGE_KEYS.AGENCY_STATS, JSON.stringify(seedStats));
                localStorage.setItem(STORAGE_KEYS.HOMEPAGE, JSON.stringify(defaultHomepageSettings));
                localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(seedGallery));
                localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify([]));

                this.logActivity("Reset Demo Data", "Restored default sample tours and website settings");
                return true;
            } catch (e) {
                console.error("Reset failed", e);
                return false;
            }
        }
    }

    // Expose global storage singleton
    window.sptgStorage = new AppStorage();

})(window);
