/**
 * ==============================================================================
 * SAVAR PARADISE TOURS & TRAVELS — ADMIN GALLERY MANAGER
 * Handles: Photo grid, Adding new travel photos, Categorization, and Deletion
 * ==============================================================================
 */

(function(window) {
    'use strict';

    let activeFilter = 'All';

    function renderGalleryManager() {
        const grid = document.getElementById('gallery-manager-grid');
        const filterContainer = document.getElementById('gallery-filter-tabs-admin');
        if (!grid) return;

        const allItems = window.sptgStorage.getGallery();
        const destinations = ['All', ...new Set(allItems.map(i => i.destination).filter(Boolean))];

        // Render destination filter pills
        if (filterContainer) {
            filterContainer.innerHTML = destinations.map(dest => `
                <button type="button" class="btn-action-pill ${activeFilter === dest ? 'primary' : ''}" onclick="window.sptgGallery.filterBy('${dest}')">
                    <span>${dest}</span>
                </button>
            `).join('');
        }

        const filtered = activeFilter === 'All' 
            ? allItems 
            : allItems.filter(item => item.destination === activeFilter);

        if (filtered.length === 0) {
            grid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-muted);">
                    <i class="fas fa-images" style="font-size: 2.5rem; color: var(--text-light); margin-bottom: 0.5rem;"></i>
                    <p>No photos found for "${activeFilter}". Add a new photo above.</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = filtered.map(item => `
            <div class="gallery-admin-card">
                <div class="gallery-admin-img-wrap">
                    <img src="${item.imageUrl}" alt="${item.title}" onerror="this.src='../images/placeholder.svg'" />
                </div>
                <div class="gallery-admin-body">
                    <div class="gallery-admin-dest">${item.destination || 'Bangladesh'}</div>
                    <div class="gallery-admin-title">${item.title || 'Untitled Photo'}</div>
                    <p style="font-size: 0.78rem; color: var(--text-muted); margin-bottom: 0.75rem; line-height: 1.4;">${item.caption || ''}</p>
                    <button type="button" class="btn-secondary" style="padding: 5px 12px; font-size: 0.75rem; color: var(--danger); border-color: var(--danger);" onclick="window.sptgGallery.deletePhoto(${item.id})">
                        <i class="fas fa-trash-alt"></i> Remove
                    </button>
                </div>
            </div>
        `).join('');
    }

    function filterBy(dest) {
        activeFilter = dest;
        renderGalleryManager();
    }

    function addNewPhoto(e) {
        if (e) e.preventDefault();

        const urlInput = document.getElementById('gallery-new-url');
        const titleInput = document.getElementById('gallery-new-title');
        const destInput = document.getElementById('gallery-new-dest');
        const captionInput = document.getElementById('gallery-new-caption');

        const imageUrl = urlInput ? urlInput.value.trim() : '';
        const title = titleInput ? titleInput.value.trim() : '';
        const destination = destInput ? destInput.value.trim() : 'General';
        const caption = captionInput ? captionInput.value.trim() : '';

        if (!imageUrl) {
            window.sptgAdmin.showToast("Please enter an image URL.", "error");
            return;
        }

        window.sptgStorage.saveGalleryItem({
            imageUrl,
            title: title || 'Scenic View',
            destination: destination || 'Bangladesh',
            caption
        });

        // Reset inputs
        if (urlInput) urlInput.value = '';
        if (titleInput) titleInput.value = '';
        if (captionInput) captionInput.value = '';

        window.sptgAdmin.showToast("✓ Photo added to gallery!", "success");
        renderGalleryManager();
    }

    function compressAndReadGalleryImage(file, maxWidth = 1280, quality = 0.82) {
        return new Promise((resolve, reject) => {
            if (!file || !file.type.startsWith('image/')) {
                reject(new Error("Not an image"));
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

    async function handleDevicePhoto(files) {
        if (!files || files.length === 0) return;
        const file = files[0];

        try {
            window.sptgAdmin.showToast("Optimizing photo from device...", "info");
            const dataUrl = await compressAndReadGalleryImage(file);
            
            const urlInput = document.getElementById('gallery-new-url');
            const titleInput = document.getElementById('gallery-new-title');
            
            if (urlInput) urlInput.value = dataUrl;
            if (titleInput && !titleInput.value.trim()) {
                const cleanName = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ");
                titleInput.value = cleanName.charAt(0).toUpperCase() + cleanName.slice(1);
            }

            window.sptgAdmin.showToast("✓ Photo loaded from device! Ready to add.", "success");
        } catch (err) {
            window.sptgAdmin.showToast("Failed to read image file from device.", "error");
        }

        const fileInput = document.getElementById('gallery-device-input');
        if (fileInput) fileInput.value = '';
    }

    function deletePhoto(id) {
        if (confirm("Are you sure you want to remove this photo from the gallery?")) {
            window.sptgStorage.deleteGalleryItem(id);
            window.sptgAdmin.showToast("✓ Photo removed from gallery", "success");
            renderGalleryManager();
        }
    }

    window.sptgGallery = {
        renderGalleryManager,
        filterBy,
        addNewPhoto,
        handleDevicePhoto,
        deletePhoto
    };

})(window);
