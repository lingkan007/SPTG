/**
 * ==============================================================================
 * SAVAR PARADISE TOURS & TRAVELS — ADMIN TOURS CONTROLLER
 * Handles: Tour Table, Multi-Section Form, Itinerary Builder, Highlights,
 * Discounts, Seat Availability, Image Manager, Caption Helper & Public Preview
 * ==============================================================================
 */

(function(window) {
    'use strict';

    // Current form working state
    let activeEditingTourId = null;
    let formHighlights = [];
    let formIncludes = [];
    let formExcludes = [];
    let formItinerary = [];
    let formImages = [];
    let formImportantNotes = [];

    // Table filter state
    const tableState = {
        search: '',
        status: 'all',
        category: 'all',
        dateFilter: 'all',
        sort: 'newest'
    };

    // ==========================================================================
    // 1. TOUR TABLE RENDERING & FILTERING
    // ==========================================================================
    function renderTourTable() {
        const tableBody = document.getElementById('tour-table-body');
        if (!tableBody) return;

        let list = window.sptgStorage.getTours();

        // 1. Search Query
        if (tableState.search.trim()) {
            const q = tableState.search.toLowerCase().trim();
            list = list.filter(t => 
                (t.title && t.title.toLowerCase().includes(q)) ||
                (t.titleBn && t.titleBn.toLowerCase().includes(q)) ||
                (t.destination && t.destination.toLowerCase().includes(q)) ||
                (t.category && t.category.toLowerCase().includes(q)) ||
                (t.date && t.date.includes(q))
            );
        }

        // 2. Status Filter
        if (tableState.status !== 'all') {
            list = list.filter(t => (t.status || 'published') === tableState.status);
        }

        // 3. Category Filter
        if (tableState.category !== 'all') {
            list = list.filter(t => t.category === tableState.category);
        }

        // 4. Date Filter
        const now = new Date().toISOString().slice(0, 10);
        if (tableState.dateFilter === 'upcoming') {
            list = list.filter(t => t.date >= now);
        } else if (tableState.dateFilter === 'completed') {
            list = list.filter(t => t.date < now);
        }

        // 5. Sorting
        if (tableState.sort === 'price-low') {
            list.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
        } else if (tableState.sort === 'price-high') {
            list.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
        } else if (tableState.sort === 'date') {
            list.sort((a, b) => new Date(a.date) - new Date(b.date));
        } else {
            // Newest (Default ID desc)
            list.sort((a, b) => Number(b.id) - Number(a.id));
        }

        // Update count badge
        const countBadge = document.getElementById('tour-count-badge');
        if (countBadge) countBadge.textContent = `Showing ${list.length} Tours`;

        if (list.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="7" style="text-align:center; padding: 3rem; color: var(--text-muted);">
                        <i class="fas fa-box-open" style="font-size: 2.5rem; margin-bottom: 0.5rem; color: var(--text-light);"></i>
                        <div>No tours found matching your search and filter criteria.</div>
                    </td>
                </tr>
            `;
            return;
        }

        tableBody.innerHTML = list.map(tour => {
            const status = tour.status || 'published';
            const totalSeats = Number(tour.seatsTotal) || 30;
            const availableSeats = (tour.seatsAvailable !== undefined) ? Number(tour.seatsAvailable) : totalSeats;
            const bookedSeats = totalSeats - availableSeats;
            const fillPercent = Math.min(100, Math.max(0, Math.round((bookedSeats / totalSeats) * 100)));

            return `
                <tr>
                    <td>
                        <div class="table-tour-cell">
                            <img src="${tour.mainImage || '../images/placeholder.svg'}" class="table-tour-thumb" alt="${tour.title}" onerror="this.src='../images/placeholder.svg'" />
                            <div class="table-tour-info">
                                <span class="table-tour-title">${tour.title}</span>
                                <span class="table-tour-category"><i class="fas fa-tag"></i> ${tour.category || 'General'}</span>
                            </div>
                        </div>
                    </td>
                    <td><strong>${tour.destination}</strong></td>
                    <td>
                        <div style="font-size: 0.85rem;">${tour.dateDisplay || tour.date || 'TBA'}</div>
                        <div style="font-size: 0.75rem; color: var(--text-muted);">${tour.duration || ''}</div>
                    </td>
                    <td>
                        <div style="font-family: 'Poppins', sans-serif; font-weight: 700; color: var(--primary);">৳${Number(tour.price).toLocaleString()}</div>
                        ${tour.originalPrice ? `<div style="font-size: 0.75rem; text-decoration: line-through; color: var(--text-light);">৳${Number(tour.originalPrice).toLocaleString()}</div>` : ''}
                    </td>
                    <td>
                        <span class="badge-status ${status}">
                            <i class="fas ${status === 'published' ? 'fa-check-circle' : (status === 'draft' ? 'fa-pencil-ruler' : 'fa-archive')}"></i>
                            ${status}
                        </span>
                        ${tour.isFeatured ? `<div style="margin-top:4px;"><span class="badge-status" style="background:#fffbeb; color:#d97706; border:1px solid #fef3c7; font-size:0.65rem;">★ Featured</span></div>` : ''}
                    </td>
                    <td>
                        <div class="seat-progress-box">
                            <div class="seat-progress-bar">
                                <div class="seat-progress-fill" style="width: ${fillPercent}%;"></div>
                            </div>
                            <span class="seat-progress-text">${availableSeats} / ${totalSeats} left</span>
                        </div>
                    </td>
                    <td>
                        <div class="table-action-btns">
                            <button type="button" class="btn-tbl-action" title="Preview Tour" onclick="window.sptgTours.previewTour(${tour.id})">
                                <i class="far fa-eye"></i>
                            </button>
                            <button type="button" class="btn-tbl-action" title="Edit Tour" onclick="window.sptgTours.editTour(${tour.id})">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button type="button" class="btn-tbl-action" title="Duplicate Tour" onclick="window.sptgTours.duplicateTour(${tour.id})">
                                <i class="far fa-clone"></i>
                            </button>
                            <button type="button" class="btn-tbl-action delete" title="Delete Tour" onclick="window.sptgTours.promptDeleteTour(${tour.id})">
                                <i class="far fa-trash-alt"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    }

    function initTableFilters() {
        const searchInput = document.getElementById('tour-search-input');
        const statusFilter = document.getElementById('tour-status-filter');
        const categoryFilter = document.getElementById('tour-category-filter');
        const dateFilter = document.getElementById('tour-date-filter');
        const sortFilter = document.getElementById('tour-sort-filter');

        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                tableState.search = e.target.value;
                renderTourTable();
            });
        }

        if (statusFilter) {
            statusFilter.addEventListener('change', (e) => {
                tableState.status = e.target.value;
                renderTourTable();
            });
        }

        if (categoryFilter) {
            categoryFilter.addEventListener('change', (e) => {
                tableState.category = e.target.value;
                renderTourTable();
            });
        }

        if (dateFilter) {
            dateFilter.addEventListener('change', (e) => {
                tableState.dateFilter = e.target.value;
                renderTourTable();
            });
        }

        if (sortFilter) {
            sortFilter.addEventListener('change', (e) => {
                tableState.sort = e.target.value;
                renderTourTable();
            });
        }
    }

    // ==========================================================================
    // 2. MULTI-SECTION TOUR FORM MANAGEMENT
    // ==========================================================================
    function openTourForm(tourId = null) {
        activeEditingTourId = tourId;
        const form = document.getElementById('tour-editor-form');
        const formTitle = document.getElementById('tour-form-header-title');

        if (!form) return;

        if (tourId) {
            // Edit existing tour
            const tour = window.sptgStorage.getTourById(tourId);
            if (!tour) return;

            if (formTitle) formTitle.textContent = `Edit Tour: ${tour.title}`;

            // Populate Section A: Basic Info
            document.getElementById('tour-title').value = tour.title || '';
            document.getElementById('tour-title-bn').value = tour.titleBn || '';
            document.getElementById('tour-destination').value = tour.destination || '';
            document.getElementById('tour-destination-bn').value = tour.destinationBn || '';
            document.getElementById('tour-category').value = tour.category || 'Day Tour';
            document.getElementById('tour-status').value = tour.status || 'published';
            document.getElementById('tour-featured').checked = !!tour.isFeatured;
            document.getElementById('tour-badge').value = tour.badge || '';

            // Section B: Dates & Logistics
            document.getElementById('tour-date').value = tour.date || '';
            document.getElementById('tour-date-display').value = tour.dateDisplay || '';
            document.getElementById('tour-duration').value = tour.duration || '2 Days / 1 Night';
            document.getElementById('tour-duration-bn').value = tour.durationBn || '';
            document.getElementById('tour-meeting-point').value = tour.meetingPoint || '';

            // Section C: Pricing & Seats
            document.getElementById('tour-price').value = tour.price || '';
            document.getElementById('tour-price-original').value = tour.originalPrice || '';
            document.getElementById('tour-seats-total').value = tour.seatsTotal || 30;
            document.getElementById('tour-seats-available').value = (tour.seatsAvailable !== undefined) ? tour.seatsAvailable : 30;

            // Section D: Amenities
            document.getElementById('tour-transport').value = tour.transportation || '';
            document.getElementById('tour-stay').value = tour.accommodation || '';
            document.getElementById('tour-meals').value = tour.meals || '';

            // Section E & Arrays
            document.getElementById('tour-description').value = tour.description || '';
            formHighlights = Array.isArray(tour.highlights) ? [...tour.highlights] : [];
            formIncludes = Array.isArray(tour.includes) ? [...tour.includes] : [];
            formExcludes = Array.isArray(tour.excludes) ? [...tour.excludes] : [];
            formItinerary = Array.isArray(tour.itinerary) ? JSON.parse(JSON.stringify(tour.itinerary)) : [];
            formImages = Array.isArray(tour.images) ? [...tour.images] : (tour.mainImage ? [tour.mainImage] : []);
            formImportantNotes = Array.isArray(tour.importantNotes) ? [...tour.importantNotes] : [];

            // Section H: Google Drive & Captions
            document.getElementById('tour-drive-link').value = tour.driveLink || '';
            document.getElementById('tour-caption').value = tour.caption || '';
            document.getElementById('tour-hashtags').value = Array.isArray(tour.hashtags) ? tour.hashtags.join(', ') : '';

        } else {
            // Create brand new tour
            if (formTitle) formTitle.textContent = "Create New Tour Package";
            form.reset();

            formHighlights = [
                "Scenic sightseeing & photography spots",
                "Comfortable transportation & hotel stay",
                "Delicious scheduled meals & local treats"
            ];
            formIncludes = [
                "Round-trip AC transportation",
                "Hotel / Resort accommodation",
                "Breakfast and Dinner meals",
                "Experienced Tour Manager"
            ];
            formExcludes = [
                "Personal expenses and shopping",
                "Optional water activities"
            ];
            formItinerary = [
                {
                    day: "Day 01",
                    title: "Departure & Arrival",
                    activities: ["Gathering at Savar Bus Stand / Dhaka Counter", "Hotel check-in & lunch", "Sightseeing & evening sunset"]
                },
                {
                    day: "Day 02",
                    title: "Exploration & Return",
                    activities: ["Morning breakfast", "Local attraction tour & photography", "Boarding return transport"]
                }
            ];
            formImages = [
                "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80"
            ];
            formImportantNotes = [
                "Please carry your original NID / Student ID card.",
                "Booking confirmed upon 50% advance payment."
            ];

            document.getElementById('tour-seats-total').value = 30;
            document.getElementById('tour-seats-available').value = 30;
        }

        // Render dynamic sub-sections
        renderHighlights();
        renderIncludes();
        renderExcludes();
        renderItinerary();
        renderImageManager();
        renderImportantNotes();
        calculatePricingAndSeats();
        updateCaptionPreview();

        // Switch view to form
        window.sptgAdmin.switchView('add-tour-view');
    }

    function calculatePricingAndSeats() {
        const price = Number(document.getElementById('tour-price').value) || 0;
        const originalPrice = Number(document.getElementById('tour-price-original').value) || 0;
        const discountTag = document.getElementById('discount-calc-badge');

        if (discountTag) {
            if (originalPrice > price && price > 0) {
                const percent = Math.round(((originalPrice - price) / originalPrice) * 100);
                discountTag.textContent = `${percent}% OFF`;
                discountTag.style.display = 'inline-block';
            } else {
                discountTag.style.display = 'none';
            }
        }

        const totalSeats = Number(document.getElementById('tour-seats-total').value) || 0;
        const availableSeats = Number(document.getElementById('tour-seats-available').value) || 0;
        const seatBar = document.getElementById('form-seat-progress');

        if (seatBar && totalSeats > 0) {
            const booked = Math.max(0, totalSeats - availableSeats);
            const fill = Math.min(100, Math.round((booked / totalSeats) * 100));
            seatBar.style.width = `${fill}%`;
        }
    }

    // Dynamic Lists: Highlights
    function renderHighlights() {
        const container = document.getElementById('highlights-container');
        if (!container) return;

        container.innerHTML = formHighlights.map((item, index) => `
            <div class="dynamic-item-row">
                <input type="text" class="form-input" value="${item}" oninput="window.sptgTours.updateHighlight(${index}, this.value)" placeholder="e.g. Sunset at Inani Coral Beach" />
                <button type="button" class="btn-remove-dynamic" onclick="window.sptgTours.removeHighlight(${index})" title="Remove">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `).join('');
    }

    function addHighlight() {
        formHighlights.push("");
        renderHighlights();
    }

    function updateHighlight(index, val) {
        formHighlights[index] = val;
    }

    function removeHighlight(index) {
        formHighlights.splice(index, 1);
        renderHighlights();
    }

    // Dynamic Lists: Package Includes & Excludes
    function renderIncludes() {
        const container = document.getElementById('includes-container');
        if (!container) return;

        container.innerHTML = formIncludes.map((item, index) => `
            <div class="dynamic-item-row">
                <input type="text" class="form-input" value="${item}" oninput="window.sptgTours.updateInclude(${index}, this.value)" placeholder="e.g. 1 Night Hotel Stay" />
                <button type="button" class="btn-remove-dynamic" onclick="window.sptgTours.removeInclude(${index})">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `).join('');
    }

    function addIncludeItem() {
        formIncludes.push("");
        renderIncludes();
    }

    function updateInclude(index, val) {
        formIncludes[index] = val;
    }

    function removeInclude(index) {
        formIncludes.splice(index, 1);
        renderIncludes();
    }

    function renderExcludes() {
        const container = document.getElementById('excludes-container');
        if (!container) return;

        container.innerHTML = formExcludes.map((item, index) => `
            <div class="dynamic-item-row">
                <input type="text" class="form-input" value="${item}" oninput="window.sptgTours.updateExclude(${index}, this.value)" placeholder="e.g. Personal water sports" />
                <button type="button" class="btn-remove-dynamic" onclick="window.sptgTours.removeExclude(${index})">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `).join('');
    }

    function addExcludeItem() {
        formExcludes.push("");
        renderExcludes();
    }

    function updateExclude(index, val) {
        formExcludes[index] = val;
    }

    function removeExclude(index) {
        formExcludes.splice(index, 1);
        renderExcludes();
    }

    // Dynamic Itinerary Builder
    function renderItinerary() {
        const container = document.getElementById('itinerary-builder-container');
        if (!container) return;

        container.innerHTML = formItinerary.map((dayItem, dayIdx) => `
            <div class="itinerary-day-card">
                <div class="itinerary-day-header">
                    <div style="display:flex; gap:10px; flex:1;">
                        <input type="text" class="form-input" style="max-width:110px; font-weight:700;" value="${dayItem.day}" oninput="window.sptgTours.updateDayField(${dayIdx}, 'day', this.value)" placeholder="Day 01" />
                        <input type="text" class="form-input" style="font-weight:700;" value="${dayItem.title}" oninput="window.sptgTours.updateDayField(${dayIdx}, 'title', this.value)" placeholder="Day Title (e.g. Arrival & Beach Visit)" />
                    </div>
                    <button type="button" class="btn-remove-dynamic" onclick="window.sptgTours.removeDay(${dayIdx})" title="Delete Day">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
                <div class="itinerary-activities-builder">
                    <label class="form-label" style="font-size:0.78rem; text-transform:uppercase; color:var(--text-muted);">Activities List:</label>
                    ${(dayItem.activities || []).map((act, actIdx) => `
                        <div class="dynamic-item-row">
                            <input type="text" class="form-input" value="${act}" oninput="window.sptgTours.updateActivity(${dayIdx}, ${actIdx}, this.value)" placeholder="e.g. 08:30 AM: Breakfast at hotel" />
                            <button type="button" class="btn-remove-dynamic" style="width:30px; height:30px;" onclick="window.sptgTours.removeActivity(${dayIdx}, ${actIdx})">
                                <i class="fas fa-times"></i>
                            </button>
                        </div>
                    `).join('')}
                </div>
                <button type="button" class="btn-add-dynamic" style="font-size:0.78rem; padding: 4px 10px; margin-top:4px;" onclick="window.sptgTours.addActivity(${dayIdx})">
                    <i class="fas fa-plus"></i> Add Activity to ${dayItem.day}
                </button>
            </div>
        `).join('');
    }

    function addDay() {
        const nextNum = formItinerary.length + 1;
        formItinerary.push({
            day: `Day 0${nextNum}`,
            title: `Exploration & Adventure`,
            activities: ["Morning breakfast & tour departure", "Sightseeing & photo session"]
        });
        renderItinerary();
    }

    function updateDayField(dayIdx, field, val) {
        if (formItinerary[dayIdx]) formItinerary[dayIdx][field] = val;
    }

    function removeDay(dayIdx) {
        formItinerary.splice(dayIdx, 1);
        renderItinerary();
    }

    function addActivity(dayIdx) {
        if (formItinerary[dayIdx]) {
            if (!Array.isArray(formItinerary[dayIdx].activities)) formItinerary[dayIdx].activities = [];
            formItinerary[dayIdx].activities.push("");
            renderItinerary();
        }
    }

    function updateActivity(dayIdx, actIdx, val) {
        if (formItinerary[dayIdx] && formItinerary[dayIdx].activities) {
            formItinerary[dayIdx].activities[actIdx] = val;
        }
    }

    function removeActivity(dayIdx, actIdx) {
        if (formItinerary[dayIdx] && formItinerary[dayIdx].activities) {
            formItinerary[dayIdx].activities.splice(actIdx, 1);
            renderItinerary();
        }
    }

    // Dynamic Important Notes
    function renderImportantNotes() {
        const container = document.getElementById('notes-container');
        if (!container) return;

        container.innerHTML = formImportantNotes.map((item, index) => `
            <div class="dynamic-item-row">
                <input type="text" class="form-input" value="${item}" oninput="window.sptgTours.updateNote(${index}, this.value)" placeholder="e.g. Room sharing: 4 persons per room" />
                <button type="button" class="btn-remove-dynamic" onclick="window.sptgTours.removeNote(${index})">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `).join('');
    }

    function addNote() {
        formImportantNotes.push("");
        renderImportantNotes();
    }

    function updateNote(index, val) {
        formImportantNotes[index] = val;
    }

    function removeNote(index) {
        formImportantNotes.splice(index, 1);
        renderImportantNotes();
    }

    // Image Manager & Device Upload Engine
    function compressAndReadImage(file, maxWidth = 1280, quality = 0.82) {
        return new Promise((resolve, reject) => {
            if (!file || !file.type.startsWith('image/')) {
                reject(new Error("File is not a valid image"));
                return;
            }

            const reader = new FileReader();
            reader.onload = (e) => {
                const img = new Image();
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    let width = img.width;
                    let height = img.height;

                    if (width > maxWidth) {
                        height = Math.round((height * maxWidth) / width);
                        width = maxWidth;
                    }

                    canvas.width = width;
                    canvas.height = height;

                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, width, height);

                    const dataUrl = canvas.toDataURL('image/jpeg', quality);
                    resolve(dataUrl);
                };
                img.onerror = () => reject(new Error("Failed to load image"));
                img.src = e.target.result;
            };
            reader.onerror = () => reject(new Error("Failed to read file"));
            reader.readAsDataURL(file);
        });
    }

    async function handleDeviceFiles(fileList) {
        if (!fileList || fileList.length === 0) return;

        window.sptgAdmin.showToast(`Processing ${fileList.length} image(s)...`, "info");
        let addedCount = 0;

        for (let i = 0; i < fileList.length; i++) {
            const file = fileList[i];
            if (file.type.startsWith('image/')) {
                try {
                    const dataUrl = await compressAndReadImage(file);
                    formImages.push(dataUrl);
                    addedCount++;
                } catch (err) {
                    console.error("Error processing file", file.name, err);
                }
            }
        }

        if (addedCount > 0) {
            renderImageManager();
            window.sptgAdmin.showToast(`✓ Added ${addedCount} photo(s) from device!`, "success");
        }

        const fileInput = document.getElementById('tour-device-input');
        if (fileInput) fileInput.value = '';
    }

    function initDropzoneEvents() {
        const dropzone = document.getElementById('tour-image-dropzone');
        if (!dropzone || dropzone.dataset.initialized) return;

        ['dragenter', 'dragover'].forEach(eventName => {
            dropzone.addEventListener(eventName, (e) => {
                e.preventDefault();
                e.stopPropagation();
                dropzone.classList.add('dragover');
            }, false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            dropzone.addEventListener(eventName, (e) => {
                e.preventDefault();
                e.stopPropagation();
                dropzone.classList.remove('dragover');
            }, false);
        });

        dropzone.addEventListener('drop', (e) => {
            const dt = e.dataTransfer;
            const files = dt ? dt.files : null;
            if (files && files.length > 0) {
                handleDeviceFiles(files);
            }
        }, false);

        dropzone.dataset.initialized = 'true';
    }

    function renderImageManager() {
        initDropzoneEvents();
        const grid = document.getElementById('form-images-grid');
        if (!grid) return;

        if (formImages.length === 0) {
            grid.innerHTML = `<p style="grid-column:1/-1; font-size:0.85rem; color:var(--text-muted);">No images added yet. Upload from device or paste an image URL above.</p>`;
            return;
        }

        grid.innerHTML = formImages.map((imgUrl, index) => `
            <div class="img-thumb-card ${index === 0 ? 'cover' : ''}">
                <img src="${imgUrl}" alt="Photo ${index + 1}" onerror="this.src='../images/placeholder.svg'" />
                ${index === 0 ? `<span class="img-cover-badge">MAIN COVER</span>` : `<button type="button" style="position:absolute; bottom:4px; left:4px; font-size:0.65rem; background:rgba(0,0,0,0.75); color:#fff; padding:2px 6px; border-radius:4px;" onclick="window.sptgTours.setCoverImage(${index})">Make Main</button>`}
                <button type="button" class="btn-delete-thumb" onclick="window.sptgTours.removeImage(${index})" title="Remove Image">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `).join('');
    }

    function addImageUrl() {
        const input = document.getElementById('new-image-url');
        if (!input) return;
        const val = input.value.trim();
        if (val) {
            formImages.push(val);
            input.value = '';
            renderImageManager();
            window.sptgAdmin.showToast("✓ Added web image!", "success");
        }
    }

    function removeImage(index) {
        formImages.splice(index, 1);
        renderImageManager();
    }

    function setCoverImage(index) {
        if (index > 0 && index < formImages.length) {
            const [item] = formImages.splice(index, 1);
            formImages.unshift(item);
            renderImageManager();
            window.sptgAdmin.showToast("✓ Set as main cover photo!", "info");
        }
    }

    function testDriveLink() {
        const link = document.getElementById('tour-drive-link').value.trim();
        if (link) {
            window.open(link, '_blank', 'noopener,noreferrer');
        } else {
            window.sptgAdmin.showToast("Please enter a Google Drive link first.", "info");
        }
    }

    // Social Media Caption Studio
    function generateCaptionTemplate() {
        const title = document.getElementById('tour-title').value.trim() || "COX'S BAZAR RELAX TOUR";
        const dateDisplay = document.getElementById('tour-date-display').value.trim() || "Upcoming Date";
        const duration = document.getElementById('tour-duration').value.trim() || "2 Days / 1 Night";
        const price = document.getElementById('tour-price').value.trim() || "1299";
        const destination = document.getElementById('tour-destination').value.trim() || "Bangladesh";
        const agency = window.sptgStorage.getAgencyInfo();

        const highlightsClean = formHighlights.filter(h => h.trim().length > 0);
        const highlightsText = highlightsClean.length > 0 
            ? highlightsClean.map(h => `✔ ${h}`).join('\n')
            : "✔ Comfortable Transportation\n✔ Hotel Accommodation\n✔ Sightseeing & Leisure";

        const template = `🌊 ${title.toUpperCase()} 🌴

🏖️ Experience the ultimate beauty of ${destination} with Savar Paradise Tours & Travels!

📅 Date: ${dateDisplay}
⏳ Duration: ${duration}
💰 Package Price: ৳${price} Only (All Inclusive!)

✨ Package Highlights:
${highlightsText}

📞 Booking & Inquiries:
☎ ${agency.phone || '01855986111'}
💬 WhatsApp: wa.me/${agency.whatsappNumber || '8801855986111'}
🏢 ${agency.address || 'Savar City Centre, Dhaka'}

#SavarParadise #${destination.replace(/\s+/g, '')}Tour #BangladeshTravel #TourBD`;

        document.getElementById('tour-caption').value = template;
        updateCaptionPreview();
        window.sptgAdmin.showToast("⚡ Caption template generated!", "success");
    }

    function updateCaptionPreview() {
        const captionText = document.getElementById('tour-caption').value;
        const previewEl = document.getElementById('caption-live-preview');
        if (previewEl) {
            previewEl.textContent = captionText || "Caption preview will appear here in real-time as you type or generate a template...";
        }
    }

    function copyFormCaption() {
        const text = document.getElementById('tour-caption').value;
        if (!text) {
            window.sptgAdmin.showToast("No caption to copy!", "error");
            return;
        }
        navigator.clipboard.writeText(text).then(() => {
            window.sptgAdmin.showToast("✓ Caption copied to clipboard!", "success");
        }).catch(() => {
            window.sptgAdmin.showToast("Caption ready to copy.", "info");
        });
    }

    // ==========================================================================
    // 3. FORM SUBMISSION & TOUR PERSISTENCE
    // ==========================================================================
    function saveTourData(forcedStatus = null) {
        const title = document.getElementById('tour-title').value.trim();
        const destination = document.getElementById('tour-destination').value.trim();
        const price = document.getElementById('tour-price').value.trim();

        if (!title || !destination || !price) {
            window.sptgAdmin.showToast("Please fill in the required fields: Tour Title, Destination, and Price.", "error");
            return false;
        }

        const date = document.getElementById('tour-date').value || new Date().toISOString().slice(0, 10);
        let dateDisplay = document.getElementById('tour-date-display').value.trim();
        if (!dateDisplay && date) {
            const d = new Date(date);
            dateDisplay = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });
        }

        const totalSeats = Number(document.getElementById('tour-seats-total').value) || 30;
        const availableSeats = Number(document.getElementById('tour-seats-available').value) || totalSeats;

        const mainImg = formImages.length > 0 ? formImages[0] : "../images/placeholder.svg";

        const hashtagsRaw = document.getElementById('tour-hashtags').value.trim();
        const hashtagsArray = hashtagsRaw ? hashtagsRaw.split(',').map(h => h.trim()) : ["#SavarParadise", "#BangladeshTravel"];

        const status = forcedStatus || document.getElementById('tour-status').value || "published";

        const tourObject = {
            id: activeEditingTourId ? Number(activeEditingTourId) : null,
            title,
            titleBn: document.getElementById('tour-title-bn').value.trim() || title,
            destination,
            destinationBn: document.getElementById('tour-destination-bn').value.trim() || destination,
            category: document.getElementById('tour-category').value,
            categoryBn: document.getElementById('tour-category').value,
            status,
            isFeatured: document.getElementById('tour-featured').checked,
            badge: document.getElementById('tour-badge').value.trim(),
            badgeBn: document.getElementById('tour-badge').value.trim(),
            
            date,
            dateDisplay,
            duration: document.getElementById('tour-duration').value.trim() || "2 Days / 1 Night",
            durationBn: document.getElementById('tour-duration-bn').value.trim() || document.getElementById('tour-duration').value.trim(),
            meetingPoint: document.getElementById('tour-meeting-point').value.trim(),
            
            price: Number(price),
            originalPrice: document.getElementById('tour-price-original').value ? Number(document.getElementById('tour-price-original').value) : null,
            seatsTotal: totalSeats,
            seatsAvailable: availableSeats,
            
            transportation: document.getElementById('tour-transport').value.trim(),
            accommodation: document.getElementById('tour-stay').value.trim(),
            meals: document.getElementById('tour-meals').value.trim(),
            
            description: document.getElementById('tour-description').value.trim(),
            highlights: formHighlights.filter(h => h.trim().length > 0),
            includes: formIncludes.filter(i => i.trim().length > 0),
            excludes: formExcludes.filter(e => e.trim().length > 0),
            itinerary: formItinerary,
            importantNotes: formImportantNotes.filter(n => n.trim().length > 0),
            
            mainImage: mainImg,
            images: formImages.length > 0 ? formImages : [mainImg],
            driveLink: document.getElementById('tour-drive-link').value.trim(),
            
            caption: document.getElementById('tour-caption').value.trim(),
            hashtags: hashtagsArray
        };

        window.sptgStorage.saveTour(tourObject);
        window.sptgAdmin.showToast(activeEditingTourId ? "✓ Tour updated successfully!" : "✓ Tour created successfully!", "success");

        // Refresh table & KPI counters
        renderTourTable();
        window.sptgAdmin.updateDashboardKPIs();

        // Switch back to Tours view
        window.sptgAdmin.switchView('tours-view');
        return true;
    }

    // ==========================================================================
    // 4. DUPLICATE, DELETE & PREVIEW ACTIONS
    // ==========================================================================
    function editTour(id) {
        openTourForm(id);
    }

    function duplicateTour(id) {
        const duplicated = window.sptgStorage.duplicateTour(id);
        if (duplicated) {
            window.sptgAdmin.showToast(`✓ Cloned "${duplicated.title}" as draft!`, "success");
            renderTourTable();
            window.sptgAdmin.updateDashboardKPIs();
        }
    }

    function promptDeleteTour(id) {
        const tour = window.sptgStorage.getTourById(id);
        if (!tour) return;

        const modal = document.getElementById('delete-confirm-modal');
        const tourNameEl = document.getElementById('delete-tour-name');
        const confirmBtn = document.getElementById('btn-confirm-delete');

        if (tourNameEl) tourNameEl.textContent = `"${tour.title}" (ID: ${tour.id})`;
        if (confirmBtn) {
            confirmBtn.onclick = () => {
                window.sptgStorage.deleteTour(id);
                window.sptgAdmin.showToast(`✓ Deleted tour "${tour.title}"`, "success");
                renderTourTable();
                window.sptgAdmin.updateDashboardKPIs();
                closeDeleteModal();
            };
        }

        if (modal) modal.classList.add('open');
    }

    function closeDeleteModal() {
        const modal = document.getElementById('delete-confirm-modal');
        if (modal) modal.classList.remove('open');
    }

    // Public Tour Preview Modal
    function previewTour(id) {
        const tour = window.sptgStorage.getTourById(id);
        if (!tour) return;

        const modal = document.getElementById('tour-preview-modal');
        const content = document.getElementById('tour-preview-content');
        if (!modal || !content) return;

        content.innerHTML = `
            <div style="position:relative; height: 260px; border-radius: 12px; overflow:hidden; margin-bottom: 1.5rem;">
                <img src="${tour.mainImage || '../images/placeholder.svg'}" style="width:100%; height:100%; object-fit:cover;" onerror="this.src='../images/placeholder.svg'" />
                <div style="position:absolute; inset:0; background:linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%);"></div>
                <div style="position:absolute; bottom:16px; left:16px; color:#fff;">
                    <span style="background:var(--primary); padding:3px 10px; border-radius:9999px; font-size:0.75rem; font-weight:700;">${tour.category}</span>
                    <h2 style="font-size:1.4rem; color:#fff; margin-top:6px;">${tour.title}</h2>
                </div>
            </div>
            
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap:10px; background:#f8faf9; padding:1rem; border-radius:10px; margin-bottom:1.5rem;">
                <div><span style="font-size:0.72rem; color:var(--text-muted); text-transform:uppercase; font-weight:700;">Price</span><div style="font-weight:800; color:var(--primary); font-size:1.15rem;">৳${Number(tour.price).toLocaleString()}</div></div>
                <div><span style="font-size:0.72rem; color:var(--text-muted); text-transform:uppercase; font-weight:700;">Date</span><div style="font-weight:600; font-size:0.9rem;">${tour.dateDisplay || tour.date}</div></div>
                <div><span style="font-size:0.72rem; color:var(--text-muted); text-transform:uppercase; font-weight:700;">Duration</span><div style="font-weight:600; font-size:0.9rem;">${tour.duration}</div></div>
                <div><span style="font-size:0.72rem; color:var(--text-muted); text-transform:uppercase; font-weight:700;">Seats Left</span><div style="font-weight:600; font-size:0.9rem;">${tour.seatsAvailable || 0} / ${tour.seatsTotal || 30}</div></div>
            </div>

            <div style="margin-bottom:1.5rem;">
                <h4 style="font-size:1rem; margin-bottom:0.5rem; color:var(--primary-dark);">Description</h4>
                <p style="font-size:0.9rem; line-height:1.6; color:var(--text-main);">${tour.description || 'No description provided.'}</p>
            </div>

            ${tour.highlights && tour.highlights.length > 0 ? `
                <div style="margin-bottom:1.5rem;">
                    <h4 style="font-size:1rem; margin-bottom:0.5rem; color:var(--primary-dark);">Highlights</h4>
                    <ul style="list-style:disc; padding-left:1.25rem; font-size:0.88rem; color:var(--text-main);">
                        ${tour.highlights.map(h => `<li>${h}</li>`).join('')}
                    </ul>
                </div>
            ` : ''}

            ${tour.driveLink ? `
                <div style="background:#f0f9ff; padding:12px; border-radius:8px; text-align:center; margin-bottom:1.5rem; border:1px dashed #38bdf8;">
                    <span style="font-size:0.85rem; color:#0369a1; font-weight:600;">📁 Google Drive Album Linked:</span>
                    <div style="font-size:0.78rem; word-break:break-all; margin-top:2px;">${tour.driveLink}</div>
                </div>
            ` : ''}

            <div style="background:#091a14; padding:1.25rem; border-radius:10px; color:#fff;">
                <div style="font-size:0.82rem; font-weight:700; color:var(--primary-light); margin-bottom:0.5rem;">Social Media Caption:</div>
                <div style="font-family:monospace; font-size:0.82rem; white-space:pre-wrap; max-height:200px; overflow-y:auto; color:#f1f5f3;">${tour.caption || 'No caption generated.'}</div>
            </div>
        `;

        modal.classList.add('open');
    }

    function closePreviewModal() {
        const modal = document.getElementById('tour-preview-modal');
        if (modal) modal.classList.remove('open');
    }

    // Expose tours API
    window.sptgTours = {
        renderTourTable,
        initTableFilters,
        openTourForm,
        calculatePricingAndSeats,
        renderHighlights,
        addHighlight,
        updateHighlight,
        removeHighlight,
        renderIncludes,
        addIncludeItem,
        updateInclude,
        removeInclude,
        renderExcludes,
        addExcludeItem,
        updateExclude,
        removeExclude,
        renderItinerary,
        addDay,
        updateDayField,
        removeDay,
        addActivity,
        updateActivity,
        removeActivity,
        renderImportantNotes,
        addNote,
        updateNote,
        removeNote,
        renderImageManager,
        handleDeviceFiles,
        addImageUrl,
        removeImage,
        setCoverImage,
        testDriveLink,
        generateCaptionTemplate,
        updateCaptionPreview,
        copyFormCaption,
        saveTourData,
        editTour,
        duplicateTour,
        promptDeleteTour,
        closeDeleteModal,
        previewTour,
        closePreviewModal
    };

})(window);
