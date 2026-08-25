/**
 * ==============================================================================
 * SAVAR PARADISE TOURS & TRAVELS — ADMIN AUTHENTICATION SERVICE
 * ==============================================================================
 * 
 * ⚠️ IMPORTANT SECURITY NOTICE:
 * ------------------------------------------------------------------------------
 * This frontend-only session manager is intended for demo / development use.
 * In a commercial production environment, authentication MUST be validated
 * on a secure server using HTTPS, password hashing (e.g. bcrypt/argon2),
 * and secure HTTP-only cookies / JWT tokens.
 * ==============================================================================
 */

(function(window) {
    'use strict';

    const AUTH_KEYS = {
        LOCAL: 'sptg_admin_auth_local',
        SESSION: 'sptg_admin_auth_session'
    };

    // Default Demo Administrator Credentials
    const VALID_CREDENTIALS = [
        { email: 'admin@savarparadise.com', username: 'admin', password: 'MR.Sarkar007', name: 'Agency Administrator', role: 'Super Admin' },
        { email: 'admin@savarparadise.com', username: 'admin', password: 'admin123', name: 'Agency Administrator', role: 'Super Admin' }
    ];

    class AuthService {
        isAuthenticated() {
            const hasLocal = localStorage.getItem(AUTH_KEYS.LOCAL);
            const hasSession = sessionStorage.getItem(AUTH_KEYS.SESSION);
            return !!(hasLocal || hasSession);
        }

        getCurrentUser() {
            try {
                const data = localStorage.getItem(AUTH_KEYS.LOCAL) || sessionStorage.getItem(AUTH_KEYS.SESSION);
                return data ? JSON.parse(data) : null;
            } catch (e) {
                return null;
            }
        }

        login(identifier, password, remember = false) {
            const cleanId = (identifier || '').trim().toLowerCase();
            const cleanPass = (password || '').trim();

            const user = VALID_CREDENTIALS.find(u => 
                (u.email.toLowerCase() === cleanId || u.username.toLowerCase() === cleanId) && u.password === cleanPass
            );

            if (user) {
                const sessionData = {
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    loggedInAt: new Date().toISOString()
                };

                if (remember) {
                    localStorage.setItem(AUTH_KEYS.LOCAL, JSON.stringify(sessionData));
                } else {
                    sessionStorage.setItem(AUTH_KEYS.SESSION, JSON.stringify(sessionData));
                }

                if (window.sptgStorage) {
                    window.sptgStorage.logActivity("Admin Login", `Signed in as ${user.name}`);
                }

                return { success: true, user: sessionData };
            }

            return { success: false, message: "Invalid email/username or password." };
        }

        logout() {
            if (window.sptgStorage) {
                const user = this.getCurrentUser();
                window.sptgStorage.logActivity("Admin Logout", `Signed out (${user ? user.name : 'Admin'})`);
            }

            localStorage.removeItem(AUTH_KEYS.LOCAL);
            sessionStorage.removeItem(AUTH_KEYS.SESSION);
            window.location.href = 'login.html';
        }

        protectRoute() {
            if (!this.isAuthenticated()) {
                window.location.href = 'login.html';
            }
        }
    }

    // Expose global auth service
    window.sptgAuth = new AuthService();

})(window);
