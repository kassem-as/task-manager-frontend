import axios from 'axios'

// ============================================
// AXIOS INSTANZ ERSTELLEN
// ============================================


const api = axios.create({
    baseURL: 'http://localhost:8080/api',
    headers: {
        'Content-Type': 'application/json'
    }
})

// ============================================
// REQUEST INTERCEPTOR
// Wird VOR jedem Request ausgeführt
// ============================================

api.interceptors.request.use(
    (config) => {
        // Token aus localStorage holen
        const token = localStorage.getItem('token');

        // Wenn token existiert, füge ihn yum Header hinzu
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// ============================================
// RESPONSE INTERCEPTOR
// Wird NACH jedem Response ausgeführt
// ============================================

api.interceptors.response.use(
    (response) => {
        // Erfolgreiche Responses einfach durchreichen
        return response;
    },
    (error) => {
        // Wenn 401 (Unauthorized), dann logout
        if(error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
        }

        return Promise.reject(error);
    }
);

export default api;