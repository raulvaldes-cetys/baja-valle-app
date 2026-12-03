const Endpoints = {
    // app data
    PRODUCTS: '/products',
    CATEGORIES: '/categories',

    // auth
    AUTH_REGISTER: '/auth/register',
    AUTH_LOGIN: '/auth/login',
    AUTH_REFRESH: '/auth/refresh',
    AUTH_LOGOUT: '/auth/logout',
    AUTH_LOGOUT_ALL: '/auth/logout-all',
    PROFILE: '/users/me',
    PROFILE_EMAIL: '/users/me/email',
    PROFILE_PASSWORD: '/users/me/password',

    // solicitudes que se guardan y llegan al panel de admin
    QUOTES: '/quotes',
    CONTACT_REQUESTS: '/contact-requests',
}

export default Endpoints;