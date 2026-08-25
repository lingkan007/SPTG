/**
 * ==============================================================================
 * SAVAR PARADISE TOURS & TRAVELS — ADMIN SETTINGS & INQUIRIES CONTROLLER
 * Handles: Agency Information, Homepage Hero Settings, Statistics & Inquiries
 * ==============================================================================
 */

(function(window) {
    'use strict';

    function loadAllSettings() {
        loadAgencyInfo();
        loadHomepageSettings();
        loadStatsSettings();
        renderMessages();
    }

    function loadAgencyInfo() {
        const info = window.sptgStorage.getAgencyInfo();

        const setValue = (id, val) => {
            const el = document.getElementById(id);
            if (el) el.value = val || '';
        };

        setValue('set-agency-name', info.name);
        setValue('set-agency-subtitle', info.subtitle);
        setValue('set-agency-phone', info.phone);
        setValue('set-agency-phone-display', info.phoneDisplay);
        setValue('set-agency-whatsapp', info.whatsappNumber);
        setValue('set-agency-email', info.email);
        setValue('set-agency-address', info.address);
        setValue('set-agency-hours', info.officeHours);

        if (info.socialLinks) {
            setValue('set-social-facebook', info.socialLinks.facebook);
            setValue('set-social-instagram', info.socialLinks.instagram);
            setValue('set-social-messenger', info.socialLinks.messenger);
            setValue('set-social-youtube', info.socialLinks.youtube);
            setValue('set-social-map', info.socialLinks.googleMap);
        }
    }

    function saveAgencyInfo(e) {
        if (e) e.preventDefault();

        const getValue = (id) => {
            const el = document.getElementById(id);
            return el ? el.value.trim() : '';
        };

        const current = window.sptgStorage.getAgencyInfo();
        const updated = {
            ...current,
            name: getValue('set-agency-name') || "Savar Paradise",
            subtitle: getValue('set-agency-subtitle') || "Tours & Travels",
            phone: getValue('set-agency-phone') || "01855986111",
            phoneDisplay: getValue('set-agency-phone-display') || "+880 1855-986111",
            whatsappNumber: getValue('set-agency-whatsapp') || "8801855986111",
            email: getValue('set-agency-email') || "info@savarparadise.com",
            address: getValue('set-agency-address') || "Savar, Dhaka",
            officeHours: getValue('set-agency-hours') || "Sat – Thu: 10:00 AM – 09:00 PM",
            socialLinks: {
                ...(current.socialLinks || {}),
                facebook: getValue('set-social-facebook') || "#",
                instagram: getValue('set-social-instagram') || "#",
                messenger: getValue('set-social-messenger') || "#",
                youtube: getValue('set-social-youtube') || "#",
                googleMap: getValue('set-social-map') || "https://www.google.com/maps/place/Bangladesh+Paradise+Tours+%26+Travels/@23.8517286,90.2590041,65m/data=!3m2!1e3!5s0x3755ebd399c90bf5:0x83cafca7e98bc57e!4m14!1m7!3m6!1s0x3755ebd3a31fc6e1:0xe55aca4d05ef4fa2!2sSavar+New+Market!8m2!3d23.8506918!4d90.259203!16s%2Fg%2F1hd_v9m3t!3m5!1s0x3755eb00487beb8b:0x52c7f4b8f981df86!8m2!3d23.8519028!4d90.2591577!16s%2Fg%2F11zktb7ycc?entry=ttu&g_ep=EgoyMDI2MDgxOS4wIKXMDSoASAFQAw%3D%3D"
            }
        };

        window.sptgStorage.saveAgencyInfo(updated);
        window.sptgAdmin.showToast("✓ Agency settings saved successfully!", "success");
    }

    function loadHomepageSettings() {
        const home = window.sptgStorage.getHomepageSettings();
        const setValue = (id, val) => {
            const el = document.getElementById(id);
            if (el) el.value = val || '';
        };

        setValue('set-hero-badge', home.heroBadge);
        setValue('set-hero-title-prefix', home.heroTitlePrefix);
        setValue('set-hero-title-highlight', home.heroTitleHighlight);
        setValue('set-hero-subtitle', home.heroSubtitle);
        setValue('set-hero-tagline', home.heroTagline);
        setValue('set-hero-desc', home.heroDescription);
        setValue('set-hero-btn1-text', home.primaryBtnText);
        setValue('set-hero-btn2-text', home.secondaryBtnText);
    }

    function saveHomepageSettings(e) {
        if (e) e.preventDefault();

        const getValue = (id) => {
            const el = document.getElementById(id);
            return el ? el.value.trim() : '';
        };

        const updated = {
            heroBadge: getValue('set-hero-badge') || "SAVAR'S PREMIER TRAVEL AGENCY",
            heroTitlePrefix: getValue('set-hero-title-prefix') || "SAVAR ",
            heroTitleHighlight: getValue('set-hero-title-highlight') || "PARADISE",
            heroSubtitle: getValue('set-hero-subtitle') || "TOURS & TRAVELS",
            heroTagline: getValue('set-hero-tagline') || "Discover. Explore. Experience.",
            heroDescription: getValue('set-hero-desc') || "Embark on extraordinary adventures across Bangladesh.",
            primaryBtnText: getValue('set-hero-btn1-text') || "Explore Tours",
            primaryBtnLink: "#tours-section",
            secondaryBtnText: getValue('set-hero-btn2-text') || "Contact Us",
            secondaryBtnLink: "#contact-section"
        };

        window.sptgStorage.saveHomepageSettings(updated);
        window.sptgAdmin.showToast("✓ Homepage hero content updated!", "success");
    }

    function loadStatsSettings() {
        const stats = window.sptgStorage.getStats();
        const toursStat = stats.find(s => s.id === 1) || { value: 50 };
        const travelersStat = stats.find(s => s.id === 2) || { value: 1200 };
        const destStat = stats.find(s => s.id === 3) || { value: 25 };
        const expStat = stats.find(s => s.id === 4) || { value: 6 };
        const rateStat = stats.find(s => s.id === 5) || { value: 4.9 };

        const setValue = (id, val) => {
            const el = document.getElementById(id);
            if (el) el.value = val !== undefined ? val : '';
        };

        setValue('set-stat-tours', toursStat.value);
        setValue('set-stat-travelers', travelersStat.value);
        setValue('set-stat-destinations', destStat.value);
        setValue('set-stat-years', expStat.value);
        setValue('set-stat-rating', rateStat.value);
    }

    function saveStatsSettings(e) {
        if (e) e.preventDefault();

        const getValue = (id) => {
            const el = document.getElementById(id);
            return el ? Number(el.value) : 0;
        };

        const updatedStats = [
            { id: 1, value: getValue('set-stat-tours') || 50, suffix: "+", label: "Tours Organized", labelBn: "সফল ট্যুর", icon: "route" },
            { id: 2, value: getValue('set-stat-travelers') || 1200, suffix: "+", label: "Happy Travelers", labelBn: "সন্তুষ্ট পর্যটক", icon: "users" },
            { id: 3, value: getValue('set-stat-destinations') || 25, suffix: "+", label: "Destinations", labelBn: "দর্শনীয় স্থান", icon: "map-pin" },
            { id: 4, value: getValue('set-stat-years') || 6, suffix: "+", label: "Years Experience", labelBn: "বছরের অভিজ্ঞতা", icon: "award" },
            { id: 5, value: getValue('set-stat-rating') || 4.9, suffix: "★", label: "Customer Rating", labelBn: "গ্রাহক সন্তুষ্টি", icon: "star" }
        ];

        window.sptgStorage.saveStats(updatedStats);
        window.sptgAdmin.showToast("✓ Agency statistics updated!", "success");
    }

    // ==========================================================================
    // MESSAGES / INQUIRIES
    // ==========================================================================
    function renderMessages() {
        const container = document.getElementById('messages-table-body');
        if (!container) return;

        const messages = window.sptgStorage.getMessages();
        const badge = document.getElementById('sidebar-inquiries-badge');
        if (badge) {
            const unreadCount = messages.filter(m => m.status === 'unread').length;
            badge.textContent = unreadCount > 0 ? unreadCount : '';
            badge.style.display = unreadCount > 0 ? 'inline-block' : 'none';
        }

        if (messages.length === 0) {
            container.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align:center; padding: 2.5rem; color: var(--text-muted);">
                        <i class="far fa-envelope-open" style="font-size:2rem; margin-bottom:0.5rem; color:var(--text-light);"></i>
                        <div>No booking inquiries received yet. Inquiries from the website contact form will appear here.</div>
                    </td>
                </tr>
            `;
            return;
        }

        container.innerHTML = messages.map(msg => {
            const d = new Date(msg.createdAt || Date.now());
            const dateStr = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });

            return `
                <tr>
                    <td><strong>${msg.name || 'Anonymous'}</strong></td>
                    <td><a href="tel:${msg.phone}" style="font-weight:700; color:var(--primary);">${msg.phone}</a></td>
                    <td><span class="badge-status published" style="font-size:0.72rem;">${msg.tour || 'General'}</span></td>
                    <td>${msg.persons || 1} Travelers</td>
                    <td style="max-width:240px; font-size:0.85rem; color:var(--text-muted);">${msg.message || 'No additional notes'}</td>
                    <td>
                        <button type="button" class="btn-secondary" style="padding:4px 8px; font-size:0.75rem;" onclick="window.sptgSettings.deleteMessageItem(${msg.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    function deleteMessageItem(id) {
        if (confirm("Delete this inquiry message?")) {
            window.sptgStorage.deleteMessage(id);
            window.sptgAdmin.showToast("✓ Inquiry message removed", "info");
            renderMessages();
        }
    }

    window.sptgSettings = {
        loadAllSettings,
        saveAgencyInfo,
        saveHomepageSettings,
        saveStatsSettings,
        renderMessages,
        deleteMessageItem
    };

})(window);
