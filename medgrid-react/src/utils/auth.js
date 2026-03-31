/**
 * MedGrid Auth System (React-compatible ES Module)
 */

const API_BASE_URL = 'http://127.0.0.1:8000';

export const apiFetch = async (endpoint, options = {}) => {
    const token = localStorage.getItem('medgrid_access_token');
    const headers = {
        'Content-Type': 'application/json',
        ...(options.headers || {})
    };
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    
    let response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers
    });

    if (response.status === 401 && token) {
        const refresh = localStorage.getItem('medgrid_refresh_token');
        if (refresh) {
            const refreshRes = await fetch(`${API_BASE_URL}/api/auth/refresh/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ refresh })
            });
            if (refreshRes.ok) {
                const data = await refreshRes.json();
                localStorage.setItem('medgrid_access_token', data.access);
                if (data.refresh) localStorage.setItem('medgrid_refresh_token', data.refresh);
                headers['Authorization'] = `Bearer ${data.access}`;
                response = await fetch(`${API_BASE_URL}${endpoint}`, {
                    ...options,
                    headers
                });
            } else {
                Auth.logout();
            }
        } else {
            Auth.logout();
        }
    }
    return response;
};

export const Auth = {
    get user() {
        const userData = localStorage.getItem('medgrid_user');
        return userData ? JSON.parse(userData) : null;
    },

    ROUTES: {
        'platform-admin': 'platform-admin.html',
        'admin': '/admin-portal',
        'supervisor': '/supervisor-portal',
        'reception': '/reception-portal',
        'ambulance': 'ambulance-portal.html',
        'patient': '/patient-portal'
    },

    async register(userData, forceLogin = false) {
        try {
            const res = await apiFetch('/api/auth/register/', {
                method: 'POST',
                body: JSON.stringify(userData)
            });
            const data = await res.json();
            if (!res.ok) {
                const errorMsg = data.detail || (typeof data === 'object' ? Object.values(data)[0] : 'Registration failed');
                return { success: false, error: Array.isArray(errorMsg) ? errorMsg[0] : errorMsg };
            }
            if (forceLogin) {
                return await this.signin(userData.email, userData.password);
            }
            return { success: true, data };
        } catch (e) {
            return { success: false, error: e.message };
        }
    },

    signup(userData) {
        return this.register(userData, true);
    },

    async signin(email, password, requiredRole = null) {
        try {
            const res = await apiFetch('/api/auth/login/', {
                method: 'POST',
                body: JSON.stringify({ username: email, email, password })
            });
            const data = await res.json();
            
            if (!res.ok) {
                return { success: false, error: data.detail || 'Invalid credentials' };
            }

            if (requiredRole && data.user && data.user.role !== requiredRole && data.user.role !== 'platform-admin') {
                return { success: false, error: 'Role mismatch' };
            }

            // Store tokens
            localStorage.setItem('medgrid_access_token', data.access_token || data.access);
            if (data.refresh) localStorage.setItem('medgrid_refresh_token', data.refresh);

            // Build user object directly from login response — NO extra network call needed
            const u = data.user || {};
            const userObj = {
                id:           u.id,
                email:        u.email || email,
                name:         u.name || u.username || email.split('@')[0],
                role:         u.role,
                hospital:     u.hospitalId,
                hospitalName: u.hospitalName
            };
            
            localStorage.setItem('medgrid_user', JSON.stringify(userObj));
            localStorage.setItem('medgrid_session', JSON.stringify({
                email: userObj.email,
                role: userObj.role,
                name: userObj.name,
                loggedInAt: new Date().toISOString()
            }));

            return { success: true, user: userObj };
        } catch (e) {
            return { success: false, error: e.message };
        }
    },

    async logout() {
        const refresh = localStorage.getItem('medgrid_refresh_token');
        if (refresh) {
            try {
                await apiFetch('/api/auth/logout/', {
                    method: 'POST',
                    body: JSON.stringify({ refresh })
                });
            } catch (e) { /* ignore */ }
        }
        localStorage.removeItem('medgrid_access_token');
        localStorage.removeItem('medgrid_refresh_token');
        localStorage.removeItem('medgrid_user');
        localStorage.removeItem('medgrid_session');
    },

    redirectToPortal(role) {
        const target = this.ROUTES[role] || '/';
        window.location.href = target;
    },

    checkAccess(requiredRole) {
        const user = this.user;
        if (!user) {
            window.location.href = '/signin';
            return;
        }

        if (requiredRole && user.role !== requiredRole && user.role !== 'platform-admin') {
            alert('Access Denied: Restricted to ' + requiredRole);
            this.redirectToPortal(user.role);
        }
    }
};

// Make available globally
if (typeof window !== 'undefined') {
    window.Auth = Auth;
    window.apiFetch = apiFetch;
}
