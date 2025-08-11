import axios from 'axios';

// ✅ Create Axios Instance
const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_BACKEND_SERVER_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// ✅ Clean Route Utility
const stripUrl = (url = '') => url.split('?')[0].replace(/\/+$/, '');


// ✅ Protected Routes That Require Token If Available (Optional Auth)
const tokenOptionalRoutes = ['/the_reserve_worker/create_booking'];
// ✅ Fully Protected Routes (Must Have Token)
const protectedRoutes = ['/user_bookings_with_filter'];


// ✅ Token Refresh Promise Holder
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
    failedQueue.forEach(prom => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve(token);
        }
    });
    failedQueue = [];
};

// ✅ Request Interceptor
api.interceptors.request.use(
    (config) => {
        if (typeof window !== 'undefined') {
            const userSession = localStorage.getItem('userSessionData');
            const token = userSession ? JSON.parse(userSession)?.accessToken : null;

            const reqUrl = stripUrl(config.url || '');

            const requiresAuth = protectedRoutes.some((route) => reqUrl.startsWith(route));
            const tokenOptional = tokenOptionalRoutes.some((route) => reqUrl.startsWith(route));

            if ((requiresAuth || tokenOptional) && token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// ✅ Response Interceptor with Token Refresh
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if ((error.response?.status === 401 || error.response?.status === 403) && !originalRequest._retry) {
            originalRequest._retry = true;

            if (isRefreshing) {
                return new Promise((resolve, reject) => {
                    failedQueue.push({ resolve, reject });
                })
                    .then((token) => {
                        originalRequest.headers['Authorization'] = 'Bearer ' + token;
                        return api(originalRequest);
                    })
                    .catch((err) => Promise.reject(err));
            }

            isRefreshing = true;

            try {
                const userSessionStr = localStorage.getItem('userSessionData');
                console.log('📦 Old session from localStorage:', userSessionStr);

                const userSession = JSON.parse(userSessionStr || '{}');
                const refreshToken = userSession?.refreshToken;

                if (!refreshToken) throw new Error('No refresh token');

                const res = await api.post('/authentication_here/refresh', { refreshToken });
                
                const newToken = res.data?.data?.accessToken;
                const newRefreshToken = res.data?.data?.refreshToken;

                console.log('🔑 New tokens:', { newToken, newRefreshToken });

                if (newToken) {
                    const updatedSession = {
                        ...userSession,
                        accessToken: newToken,
                        refreshToken: newRefreshToken || refreshToken,
                    };

                    console.log('💾 Updating localStorage:', updatedSession);
                    localStorage.setItem('userSessionData', JSON.stringify(updatedSession));
                    api.defaults.headers.common['Authorization'] = 'Bearer ' + newToken;

                    processQueue(null, newToken);
                    return api(originalRequest);
                } else {
                    throw new Error('Failed to refresh token');
                }
            } catch (refreshError) {
                console.error('❌ Token refresh failed:', refreshError);
                processQueue(refreshError, null);
                return Promise.reject(refreshError);
            } finally {
                isRefreshing = false;
            }

        }

        return Promise.reject(error);
    }
);

export default api;
