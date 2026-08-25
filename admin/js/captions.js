/**
 * ==============================================================================
 * SAVAR PARADISE TOURS & TRAVELS — SOCIAL MEDIA CAPTION STUDIO
 * Dedicated social marketing workspace with template generator, live preview & 1-click copy
 * ==============================================================================
 */

(function(window) {
    'use strict';

    let activeTourId = null;

    function renderCaptionStudio() {
        const select = document.getElementById('caption-studio-tour-select');
        const tours = window.sptgStorage.getTours();
        if (!select) return;

        select.innerHTML = `
            <option value="">-- Select a Tour to Manage Caption --</option>
            ${tours.map(t => `<option value="${t.id}" ${t.id === activeTourId ? 'selected' : ''}>${t.title} (৳${t.price})</option>`).join('')}
        `;

        if (!activeTourId && tours.length > 0) {
            activeTourId = tours[0].id;
            select.value = activeTourId;
        }

        loadSelectedTourCaption();
    }

    function onTourSelected() {
        const select = document.getElementById('caption-studio-tour-select');
        if (select) {
            activeTourId = select.value ? Number(select.value) : null;
            loadSelectedTourCaption();
        }
    }

    function loadSelectedTourCaption() {
        const textarea = document.getElementById('studio-caption-textarea');
        const preview = document.getElementById('studio-live-preview');
        const hashtagsInput = document.getElementById('studio-hashtags-input');

        if (!activeTourId) {
            if (textarea) textarea.value = '';
            if (preview) preview.textContent = 'Please select a tour above to view or edit its promotional caption.';
            return;
        }

        const tour = window.sptgStorage.getTourById(activeTourId);
        if (!tour) return;

        if (textarea) textarea.value = tour.caption || '';
        if (hashtagsInput) hashtagsInput.value = Array.isArray(tour.hashtags) ? tour.hashtags.join(', ') : '';
        updateStudioPreview();
    }

    function updateStudioPreview() {
        const textarea = document.getElementById('studio-caption-textarea');
        const preview = document.getElementById('studio-live-preview');
        if (textarea && preview) {
            preview.textContent = textarea.value || 'Caption preview will appear here in real-time...';
        }
    }

    function insertEmoji(emoji) {
        const textarea = document.getElementById('studio-caption-textarea');
        if (!textarea) return;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const text = textarea.value;
        textarea.value = text.substring(0, start) + emoji + text.substring(end);
        textarea.focus();
        textarea.selectionStart = textarea.selectionEnd = start + emoji.length;
        updateStudioPreview();
    }

    function generateStudioTemplate() {
        if (!activeTourId) {
            window.sptgAdmin.showToast("Please select a tour first.", "error");
            return;
        }

        const tour = window.sptgStorage.getTourById(activeTourId);
        const agency = window.sptgStorage.getAgencyInfo();
        if (!tour) return;

        const highlightsClean = Array.isArray(tour.highlights) ? tour.highlights.filter(Boolean) : [];
        const highlightsText = highlightsClean.length > 0 
            ? highlightsClean.map(h => `✔ ${h}`).join('\n')
            : "✔ Comfortable AC Transportation\n✔ Deluxe Hotel Accommodation\n✔ Sightseeing & Beach Activities";

        const template = `🌊 ${tour.title.toUpperCase()} 🌴

🏖️ Escape from routine and explore the beauty of ${tour.destination} with Savar Paradise Tours & Travels!

📅 Date: ${tour.dateDisplay || tour.date}
⏳ Duration: ${tour.duration || '2 Days / 1 Night'}
💰 Package: ৳${tour.price} Only (All Inclusive!)
👥 Seats Available: ${tour.seatsAvailable || 10} Seats Left

✨ Package Highlights:
${highlightsText}

📞 Booking & Inquiries:
☎ ${agency.phone || '01855986111'}
💬 WhatsApp: wa.me/${agency.whatsappNumber || '8801855986111'}
🏢 ${agency.address || 'Savar City Centre, Dhaka'}

#SavarParadise #${(tour.destination || 'Travel').replace(/\s+/g, '')}Tour #BangladeshTravel #TourBD`;

        const textarea = document.getElementById('studio-caption-textarea');
        if (textarea) textarea.value = template;
        updateStudioPreview();
        window.sptgAdmin.showToast("⚡ Fresh caption template generated!", "success");
    }

    function saveStudioCaption() {
        if (!activeTourId) return;

        const textarea = document.getElementById('studio-caption-textarea');
        const hashtagsInput = document.getElementById('studio-hashtags-input');
        const tour = window.sptgStorage.getTourById(activeTourId);

        if (tour && textarea) {
            tour.caption = textarea.value.trim();
            if (hashtagsInput) {
                tour.hashtags = hashtagsInput.value.split(',').map(h => h.trim()).filter(Boolean);
            }
            window.sptgStorage.saveTour(tour);
            window.sptgAdmin.showToast("✓ Caption saved to tour successfully!", "success");
        }
    }

    function copyStudioCaption(includeHashtags = false) {
        const textarea = document.getElementById('studio-caption-textarea');
        const hashtagsInput = document.getElementById('studio-hashtags-input');
        if (!textarea || !textarea.value.trim()) {
            window.sptgAdmin.showToast("No caption to copy!", "error");
            return;
        }

        let textToCopy = textarea.value.trim();
        if (includeHashtags && hashtagsInput && hashtagsInput.value.trim()) {
            textToCopy += `\n\n${hashtagsInput.value.trim()}`;
        }

        navigator.clipboard.writeText(textToCopy).then(() => {
            window.sptgAdmin.showToast("✓ Caption copied to clipboard!", "success");
        }).catch(() => {
            window.sptgAdmin.showToast("Caption ready to copy.", "info");
        });
    }

    window.sptgCaptions = {
        renderCaptionStudio,
        onTourSelected,
        updateStudioPreview,
        insertEmoji,
        generateStudioTemplate,
        saveStudioCaption,
        copyStudioCaption
    };

})(window);
