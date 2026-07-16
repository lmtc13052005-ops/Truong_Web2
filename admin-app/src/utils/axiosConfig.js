import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8900' // Default API Gateway URL
});

// Add a request interceptor
api.interceptors.request.use(
    (config) => {
        // Get token from localStorage before each request
        const token = localStorage.getItem('token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add a response interceptor
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if (error.response && error.response.status === 401) {
            // Unauthorized - token might be expired
            console.error("Authentication failed. Token may be expired.");
            localStorage.removeItem('token');
            // Dispatch a custom event that App.jsx can listen to for logout
            window.dispatchEvent(new Event('auth-failed'));
        } else if (error.response && error.response.status === 403) {
            console.error("Forbidden. You don't have permission to access this resource.");
        }
        return Promise.reject(error);
    }
);

export default api;
