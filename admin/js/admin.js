/**
 * ==============================================================================
 * SAVAR PARADISE TOURS & TRAVELS — MAIN ADMIN DASHBOARD CONTROLLER
 * ==============================================================================
 */

(function(window) {
    'use strict';

    // Current active view tracker
    let currentViewId = 'dashboard-view';

    // ==========================================================================
    // 1. INITIALIZATION & LIFECYCLE
    // ==========================================================================
    function init() {
        // Protect route: require valid session
        if (window.sptgAuth) {
            window.sptgAuth.protectRoute();
        }

        // Display current date & admin profile
        renderCurrentDate();
        renderAdminUser();

        // Calculate and display dynamic dashboard KPIs
        updateDashboardKPIs();

        // Render overview tables & activity log
        renderRecentToursSummary();
        renderActivityLogs();

        // Initialize sub-controllers
        if (window.sptgTours) {
            window.sptgTours.renderTourTable();
            window.sptgTours.initTableFilters();
        }
        if (window.sptgGallery) {
            window.sptgGallery.renderGalleryManager();
        }
        if (window.sptgCaptions) {
            window.sptgCaptions.renderCaptionStudio();
        }
        if (window.sptgSettings) {
            window.sptgSettings.loadAllSettings();
        }

        // Setup Event Listeners
        setupSidebarNavigation();
        setupMobileDrawer();
        setupBackupAndRestore();
    }

    // ==========================================================================
    // 2. HEADER & PROFILE DISPLAY
    // ==========================================================================
    function renderCurrentDate() {
        const dateEl = document.getElementById('topbar-live-date');
        if (dateEl) {
            const now = new Date();
            const options = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
            dateEl.textContent = now.toLocaleDateString('en-GB', options);
        }
    }

    function renderAdminUser() {
        const user = window.sptgAuth ? window.sptgAuth.getCurrentUser() : null;
        const nameEl = document.getElementById('admin-profile-name');
        const avatarEl = document.getElementById('admin-profile-avatar');

        if (nameEl) nameEl.textContent = user ? user.name : 'Administrator';
        if (avatarEl) {
            const initial = (user && user.name) ? user.name.charAt(0).toUpperCase() : 'A';
            avatarEl.textContent = initial;
        }
    }

    // ==========================================================================
    // 3. DYNAMIC DASHBOARD KPIS CALCULATION
    // ==========================================================================
    function updateDashboardKPIs() {
        const tours = window.sptgStorage.getTours();
        const messages = window.sptgStorage.getMessages();
        const now = new Date().toISOString().slice(0, 10);

        const total = tours.length;
        const upcoming = tours.filter(t => (t.date >= now || t.status === 'upcoming') && t.status !== 'draft').length;
        const completed = tours.filter(t => t.date < now && t.status !== 'draft').length;
        const published = tours.filter(t => t.status === 'published').length;
        const drafts = tours.filter(t => t.status === 'draft').length;
        
        const destinationsSet = new Set(tours.map(t => t.destination).filter(Boolean));
        const totalDestinations = destinationsSet.size;

        const setValue = (id, val) => {
            const el = document.getElementById(id);
            if (el) el.textContent = val;
        };

        setValue('kpi-total-tours', total);
        setValue('kpi-upcoming-tours', upcoming);
        setValue('kpi-completed-tours', completed);
        setValue('kpi-published-tours', published);
        setValue('kpi-draft-tours', drafts);
        setValue('kpi-total-destinations', totalDestinations);
        setValue('kpi-total-inquiries', messages.length);

        // Sidebar count badges
        setValue('sidebar-tours-count', total);
        setValue('sidebar-upcoming-count', upcoming);
        setValue('sidebar-gallery-count', window.sptgStorage.getGallery().length);
    }

    // ==========================================================================
    // 4. RECENT TOURS & ACTIVITY LOGS
    // ==========================================================================
    function renderRecentToursSummary() {
        const container = document.getElementById('dashboard-recent-tours-body');
        if (!container) return;

        const tours = window.sptgStorage.getTours().slice(0, 5);

        if (tours.length === 0) {
            container.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:2rem; color:var(--text-muted);">No tours created yet.</td></tr>`;
            return;
        }

        container.innerHTML = tours.map(tour => `
            <tr>
                <td>
                    <div class="table-tour-cell">
                        <img src="${tour.mainImage || '../images/placeholder.svg'}" class="table-tour-thumb" alt="${tour.title}" onerror="this.src='../images/placeholder.svg'" />
                        <div class="table-tour-info">
                            <span class="table-tour-title">${tour.title}</span>
                            <span class="table-tour-category">${tour.destination}</span>
                        </div>
                    </div>
                </td>
                <td><strong>৳${Number(tour.price).toLocaleString()}</strong></td>
                <td>${tour.dateDisplay || tour.date || 'TBA'}</td>
                <td>
                    <span class="badge-status ${tour.status || 'published'}">${tour.status || 'published'}</span>
                </td>
                <td>
                    <button type="button" class="btn-tbl-action" onclick="window.sptgTours.editTour(${tour.id})" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    }

    function renderActivityLogs() {
        const container = document.getElementById('recent-activity-list');
        if (!container) return;

        const logs = window.sptgStorage.getActivities(8);

        if (logs.length === 0) {
            container.innerHTML = `<p style="font-size:0.85rem; color:var(--text-muted); padding:1rem 0;">No recent activity recorded.</p>`;
            return;
        }

        container.innerHTML = logs.map(log => {
            const timeAgo = formatTimeAgo(new Date(log.timestamp));
            return `
                <div class="activity-item">
                    <div class="activity-icon">
                        <i class="fas fa-bolt"></i>
                    </div>
                    <div style="flex:1;">
                        <div class="activity-title">${log.action}</div>
                        <div class="activity-details">${log.details || ''}</div>
                    </div>
                    <span class="activity-time">${timeAgo}</span>
                </div>
            `;
        }).join('');
    }

    function formatTimeAgo(date) {
        const seconds = Math.floor((new Date() - date) / 1000);
        if (seconds < 60) return "Just now";
        const minutes = Math.floor(seconds / 60);
        if (minutes < 60) return `${minutes}m ago`;
        const hours = Math.floor(minutes / 60);
        if (hours < 24) return `${hours}h ago`;
        const days = Math.floor(hours / 24);
        return `${days}d ago`;
    }

    // ==========================================================================
    // 5. SIDEBAR NAVIGATION & VIEW SWITCHER
    // ==========================================================================
    function setupSidebarNavigation() {
        const navLinks = document.querySelectorAll('.sidebar-nav-item');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetViewId = link.getAttribute('data-view');
                if (targetViewId) {
                    switchView(targetViewId);
                    closeMobileSidebar();
                }
            });
        });

        // Logout Button
        const logoutBtn = document.getElementById('btn-sidebar-logout');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                if (confirm("Are you sure you want to log out of the admin panel?")) {
                    window.sptgAuth.logout();
                }
            });
        }
    }

    function switchView(viewId) {
        currentViewId = viewId;

        // Hide all views
        document.querySelectorAll('.admin-view').forEach(v => v.classList.remove('active'));

        // Show target view
        const targetView = document.getElementById(viewId);
        if (targetView) {
            targetView.classList.add('active');
        }

        // Update active class on sidebar links
        document.querySelectorAll('.sidebar-nav-item').forEach(link => {
            link.classList.toggle('active', link.getAttribute('data-view') === viewId);
        });

        // Update Page Title
        const titleEl = document.getElementById('topbar-page-title');
        if (titleEl) {
            const activeLink = document.querySelector(`.sidebar-nav-item[data-view="${viewId}"]`);
            if (activeLink) {
                const label = activeLink.querySelector('span') ? activeLink.querySelector('span').textContent : 'Dashboard';
                titleEl.textContent = label;
            }
        }

        // Trigger specific sub-renders
        if (viewId === 'dashboard-view') {
            updateDashboardKPIs();
            renderRecentToursSummary();
            renderActivityLogs();
        } else if (viewId === 'tours-view') {
            window.sptgTours.renderTourTable();
        } else if (viewId === 'gallery-view') {
            window.sptgGallery.renderGalleryManager();
        } else if (viewId === 'captions-view') {
            window.sptgCaptions.renderCaptionStudio();
        } else if (viewId === 'messages-view') {
            window.sptgSettings.renderMessages();
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Mobile Hamburger
    function setupMobileDrawer() {
        const toggleBtn = document.getElementById('topbar-mobile-toggle');
        const sidebar = document.getElementById('admin-sidebar');
        const overlay = document.getElementById('sidebar-overlay');

        if (toggleBtn && sidebar && overlay) {
            toggleBtn.addEventListener('click', () => {
                const isOpen = sidebar.classList.contains('open');
                sidebar.classList.toggle('open', !isOpen);
                overlay.classList.toggle('open', !isOpen);
            });

            overlay.addEventListener('click', closeMobileSidebar);
        }
    }

    function closeMobileSidebar() {
        const sidebar = document.getElementById('admin-sidebar');
        const overlay = document.getElementById('sidebar-overlay');
        if (sidebar) sidebar.classList.remove('open');
        if (overlay) overlay.classList.remove('open');
    }

    // ==========================================================================
    // 6. DATA BACKUP & RESTORE
    // ==========================================================================
    function setupBackupAndRestore() {
        // Export Backup
        const exportBtn = document.getElementById('btn-export-backup');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => {
                window.sptgStorage.exportBackup();
                showToast("✓ Backup downloaded successfully!", "success");
            });
        }

        // Import Backup File Upload
        const importInput = document.getElementById('import-file-input');
        if (importInput) {
            importInput.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (!file) return;

                if (confirm("Importing this backup will overwrite your current tours and settings. Do you want to proceed?")) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        const res = window.sptgStorage.importBackup(event.target.result);
                        if (res.success) {
                            showToast(res.message, "success");
                            updateDashboardKPIs();
                            renderRecentToursSummary();
                            renderActivityLogs();
                            window.sptgTours.renderTourTable();
                            window.sptgSettings.loadAllSettings();
                        } else {
                            showToast(`Error: ${res.message}`, "error");
                        }
                    };
                    reader.readAsText(file);
                }
                importInput.value = '';
            });
        }

        // Reset Demo Data
        const resetBtn = document.getElementById('btn-reset-demo-data');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                const confirmWord = prompt('Type "RESET" in all caps to restore default demo tours and settings:');
                if (confirmWord === 'RESET') {
                    window.sptgStorage.resetDemoData();
                    showToast("✓ Default sample data restored!", "success");
                    updateDashboardKPIs();
                    renderRecentToursSummary();
                    renderActivityLogs();
                    window.sptgTours.renderTourTable();
                    window.sptgSettings.loadAllSettings();
                } else if (confirmWord !== null) {
                    showToast("Reset canceled: Confirmation keyword mismatch.", "info");
                }
            });
        }
    }

    // ==========================================================================
    // 7. TOAST NOTIFICATION SERVICE
    // ==========================================================================
    function showToast(message, type = 'success', duration = 3500) {
        const container = document.getElementById('admin-toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `admin-toast ${type}`;

        const icon = type === 'error' ? 'fa-exclamation-circle' : (type === 'info' ? 'fa-info-circle' : 'fa-check-circle');
        toast.innerHTML = `<i class="fas ${icon}"></i> <span>${message}</span>`;

        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(10px)';
            toast.style.transition = 'all 0.25s ease';
            setTimeout(() => {
                if (toast.parentNode) toast.parentNode.removeChild(toast);
            }, 250);
        }, duration);
    }

    // Expose Admin API
    window.sptgAdmin = {
        init,
        switchView,
        updateDashboardKPIs,
        renderRecentToursSummary,
        renderActivityLogs,
        showToast
    };

    // Auto initialize on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})(window);
