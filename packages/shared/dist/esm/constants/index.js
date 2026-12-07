export const APP_NAME = 'Savora By Neoteric';
export const APP_TAGLINE = 'Savor Every Moment';
export const APP_DESCRIPTION = 'Premium food delivery experience crafted with excellence';
export const STORAGE_KEYS = {
    AUTH_TOKEN: '@savora/auth_token',
    REFRESH_TOKEN: '@savora/refresh_token',
    USER: '@savora/user',
    CART: '@savora/cart',
    FAVORITES: '@savora/favorites',
    RECENT_SEARCHES: '@savora/recent_searches',
    ONBOARDING_COMPLETE: '@savora/onboarding_complete',
    PUSH_TOKEN: '@savora/push_token',
    LANGUAGE: '@savora/language',
    THEME: '@savora/theme',
};
export const API_ENDPOINTS = {
    AUTH: {
        LOGIN: '/auth/login',
        REGISTER: '/auth/register',
        LOGOUT: '/auth/logout',
        REFRESH: '/auth/refresh',
        FORGOT_PASSWORD: '/auth/forgot-password',
        RESET_PASSWORD: '/auth/reset-password',
        VERIFY_EMAIL: '/auth/verify-email',
    },
    USER: {
        PROFILE: '/user/profile',
        ADDRESSES: '/user/addresses',
        ORDERS: '/user/orders',
        FAVORITES: '/user/favorites',
        REVIEWS: '/user/reviews',
        NOTIFICATIONS: '/user/notifications',
    },
    RESTAURANT: {
        LIST: '/restaurants',
        DETAIL: '/restaurants/:id',
        MENU: '/restaurants/:id/menu',
        CATEGORIES: '/restaurants/:id/categories',
        REVIEWS: '/restaurants/:id/reviews',
    },
    ORDERS: {
        CREATE: '/orders',
        LIST: '/orders',
        DETAIL: '/orders/:id',
        TRACK: '/orders/:id/track',
        CANCEL: '/orders/:id/cancel',
        RATE: '/orders/:id/rate',
    },
    CART: {
        GET: '/cart',
        ADD: '/cart/add',
        UPDATE: '/cart/update',
        REMOVE: '/cart/remove',
        CLEAR: '/cart/clear',
    },
    ADMIN: {
        DASHBOARD: '/admin/dashboard',
        ORDERS: '/admin/orders',
        MENU: '/admin/menu',
        CATEGORIES: '/admin/categories',
        USERS: '/admin/users',
        SETTINGS: '/admin/settings',
        ANALYTICS: '/admin/analytics',
    },
};
export const ORDER_STATUSES = {
    pending: { label: 'Pending', color: 'warning' },
    confirmed: { label: 'Confirmed', color: 'info' },
    preparing: { label: 'Preparing', color: 'primary' },
    ready: { label: 'Ready for Pickup', color: 'accent' },
    out_for_delivery: { label: 'Out for Delivery', color: 'primary' },
    delivered: { label: 'Delivered', color: 'success' },
    cancelled: { label: 'Cancelled', color: 'error' },
};
export const PAYMENT_METHODS = {
    card: { label: 'Credit/Debit Card', icon: 'credit-card' },
    cash: { label: 'Cash on Delivery', icon: 'cash' },
    wallet: { label: 'Savora Wallet', icon: 'wallet' },
};
export const CUISINE_TYPES = [
    'Italian',
    'Mexican',
    'Chinese',
    'Japanese',
    'Indian',
    'Thai',
    'Mediterranean',
    'American',
    'French',
    'Korean',
    'Vietnamese',
    'Greek',
    'Spanish',
    'Middle Eastern',
    'Caribbean',
    'African',
    'Vegetarian',
    'Vegan',
    'Gluten-Free',
    'Seafood',
    'Steakhouse',
    'Burger',
    'Pizza',
    'Dessert',
    'Cafe',
    'Breakfast',
    'Brunch',
];
export const DIETARY_TAGS = [
    { id: 'vegetarian', label: 'Vegetarian', icon: 'leaf' },
    { id: 'vegan', label: 'Vegan', icon: 'seedling' },
    { id: 'gluten-free', label: 'Gluten Free', icon: 'grain-off' },
    { id: 'spicy', label: 'Spicy', icon: 'flame' },
    { id: 'halal', label: 'Halal', icon: 'certificate' },
    { id: 'kosher', label: 'Kosher', icon: 'star-of-david' },
    { id: 'dairy-free', label: 'Dairy Free', icon: 'milk-off' },
    { id: 'nut-free', label: 'Nut Free', icon: 'peanut-off' },
];
export const ALLERGENS = [
    'gluten',
    'crustaceans',
    'eggs',
    'fish',
    'peanuts',
    'soybeans',
    'milk',
    'nuts',
    'celery',
    'mustard',
    'sesame',
    'sulphites',
    'lupin',
    'molluscs',
];
export const DELIVERY_TIME_SLOTS = [
    'ASAP',
    '15-20 min',
    '20-30 min',
    '30-45 min',
    '45-60 min',
    '1-1.5 hrs',
    '1.5-2 hrs',
];
export const RATING_OPTIONS = [1, 2, 3, 4, 5];
export const CURRENCY = {
    code: 'USD',
    symbol: '$',
    locale: 'en-US',
};
export const DATE_FORMATS = {
    short: 'MMM d, yyyy',
    long: 'MMMM d, yyyy',
    time: 'h:mm a',
    dateTime: 'MMM d, yyyy h:mm a',
    iso: 'yyyy-MM-dd',
    isoTime: 'HH:mm',
};
export const REGEX_PATTERNS = {
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    phone: /^\+?[1-9]\d{1,14}$/,
    password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    zipCode: /^\d{5}(-\d{4})?$/,
    creditCard: /^\d{13,19}$/,
    cvv: /^\d{3,4}$/,
};
export const VALIDATION_RULES = {
    password: {
        minLength: 8,
        requireUppercase: true,
        requireLowercase: true,
        requireNumber: true,
        requireSpecialChar: true,
    },
    name: {
        minLength: 2,
        maxLength: 50,
    },
    phone: {
        minLength: 10,
        maxLength: 15,
    },
    address: {
        streetMinLength: 5,
        cityMinLength: 2,
        zipCodePattern: REGEX_PATTERNS.zipCode,
    },
};
export const PAGINATION = {
    defaultPage: 1,
    defaultLimit: 20,
    maxLimit: 100,
};
export const CACHE_TTL = {
    short: 60 * 5,
    medium: 60 * 30,
    long: 60 * 60 * 24,
};
export const MAP_CONFIG = {
    defaultZoom: 15,
    maxZoom: 18,
    minZoom: 10,
    defaultCenter: {
        latitude: 40.7128,
        longitude: -74.0060,
    },
};
export const PUSH_NOTIFICATION_CATEGORIES = [
    'order_updates',
    'promotions',
    'system',
    'reviews',
];
export const SUPPORTED_LANGUAGES = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'es', name: 'Spanish', nativeName: 'Español' },
    { code: 'fr', name: 'French', nativeName: 'Français' },
    { code: 'pt', name: 'Portuguese', nativeName: 'Português' },
    { code: 'zh', name: 'Chinese', nativeName: '中文' },
    { code: 'ar', name: 'Arabic', nativeName: 'العربية' },
];
export const THEME_MODES = ['light', 'dark', 'system'];
export const APP_VERSION = '1.0.0';
export const BUILD_NUMBER = 1;
export const MINIMUM_APP_VERSION = '1.0.0';
export const FEATURE_FLAGS = {
    enableWallet: true,
    enableLoyalty: false,
    enableReferrals: false,
    enableGroupOrders: false,
    enableScheduledOrders: true,
    enableLiveTracking: true,
    enableChatSupport: false,
};
export const ERROR_CODES = {
    NETWORK_ERROR: 'NETWORK_ERROR',
    UNAUTHORIZED: 'UNAUTHORIZED',
    FORBIDDEN: 'FORBIDDEN',
    NOT_FOUND: 'NOT_FOUND',
    VALIDATION_ERROR: 'VALIDATION_ERROR',
    SERVER_ERROR: 'SERVER_ERROR',
    RATE_LIMITED: 'RATE_LIMITED',
    MAINTENANCE: 'MAINTENANCE',
    VERSION_OUTDATED: 'VERSION_OUTDATED',
};
export const HTTP_STATUS = {
    OK: 200,
    CREATED: 201,
    NO_CONTENT: 204,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    UNPROCESSABLE_ENTITY: 422,
    TOO_MANY_REQUESTS: 429,
    INTERNAL_SERVER_ERROR: 500,
    SERVICE_UNAVAILABLE: 503,
};
