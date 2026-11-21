/**
 * Shared API / auth helpers.
 * Load via <script> BEFORE any page-level script that uses them.
 */

let adminSessionPromise;

/** Confirm authentication with the backend; cache the result per page. */
async function isLoggedIn() {
    if (!adminSessionPromise) {
        adminSessionPromise = authFetch(`${SERVER_URL}/api/v1/auth/session`)
            .then((response) => response.ok)
            .catch(() => false);
    }
    return adminSessionPromise;
}

/** Sends credentials for same-site and cross-origin HttpOnly cookie authentication. */
async function authFetch(url, options = {}) {
    return fetch(url, {
        ...options,
        credentials: 'include'
    });
}

/**
 * Redirects to the login page when the session is missing or rejected by the API.
 */
function redirectToLogin(message) {
    if (message && window.showToast) {
        window.showToast(message, 'error');
    }
    window.location.href = 'login.html';
}

// Expose as globals for plain <script> pages.
window.isLoggedIn = isLoggedIn;
window.authFetch = authFetch;
window.redirectToLogin = redirectToLogin;
