export declare const APP_NAME = "Savora By Neoteric";
export declare const APP_TAGLINE = "Savor Every Moment";
export declare const APP_DESCRIPTION = "Premium food delivery experience crafted with excellence";
export declare const STORAGE_KEYS: {
    readonly AUTH_TOKEN: "@savora/auth_token";
    readonly REFRESH_TOKEN: "@savora/refresh_token";
    readonly USER: "@savora/user";
    readonly CART: "@savora/cart";
    readonly FAVORITES: "@savora/favorites";
    readonly RECENT_SEARCHES: "@savora/recent_searches";
    readonly ONBOARDING_COMPLETE: "@savora/onboarding_complete";
    readonly PUSH_TOKEN: "@savora/push_token";
    readonly LANGUAGE: "@savora/language";
    readonly THEME: "@savora/theme";
};
export declare const API_ENDPOINTS: {
    readonly AUTH: {
        readonly LOGIN: "/auth/login";
        readonly REGISTER: "/auth/register";
        readonly LOGOUT: "/auth/logout";
        readonly REFRESH: "/auth/refresh";
        readonly FORGOT_PASSWORD: "/auth/forgot-password";
        readonly RESET_PASSWORD: "/auth/reset-password";
        readonly VERIFY_EMAIL: "/auth/verify-email";
    };
    readonly USER: {
        readonly PROFILE: "/user/profile";
        readonly ADDRESSES: "/user/addresses";
        readonly ORDERS: "/user/orders";
        readonly FAVORITES: "/user/favorites";
        readonly REVIEWS: "/user/reviews";
        readonly NOTIFICATIONS: "/user/notifications";
    };
    readonly RESTAURANT: {
        readonly LIST: "/restaurants";
        readonly DETAIL: "/restaurants/:id";
        readonly MENU: "/restaurants/:id/menu";
        readonly CATEGORIES: "/restaurants/:id/categories";
        readonly REVIEWS: "/restaurants/:id/reviews";
    };
    readonly ORDERS: {
        readonly CREATE: "/orders";
        readonly LIST: "/orders";
        readonly DETAIL: "/orders/:id";
        readonly TRACK: "/orders/:id/track";
        readonly CANCEL: "/orders/:id/cancel";
        readonly RATE: "/orders/:id/rate";
    };
    readonly CART: {
        readonly GET: "/cart";
        readonly ADD: "/cart/add";
        readonly UPDATE: "/cart/update";
        readonly REMOVE: "/cart/remove";
        readonly CLEAR: "/cart/clear";
    };
    readonly ADMIN: {
        readonly DASHBOARD: "/admin/dashboard";
        readonly ORDERS: "/admin/orders";
        readonly MENU: "/admin/menu";
        readonly CATEGORIES: "/admin/categories";
        readonly USERS: "/admin/users";
        readonly SETTINGS: "/admin/settings";
        readonly ANALYTICS: "/admin/analytics";
    };
};
export declare const ORDER_STATUSES: {
    readonly pending: {
        readonly label: "Pending";
        readonly color: "warning";
    };
    readonly confirmed: {
        readonly label: "Confirmed";
        readonly color: "info";
    };
    readonly preparing: {
        readonly label: "Preparing";
        readonly color: "primary";
    };
    readonly ready: {
        readonly label: "Ready for Pickup";
        readonly color: "accent";
    };
    readonly out_for_delivery: {
        readonly label: "Out for Delivery";
        readonly color: "primary";
    };
    readonly delivered: {
        readonly label: "Delivered";
        readonly color: "success";
    };
    readonly cancelled: {
        readonly label: "Cancelled";
        readonly color: "error";
    };
};
export declare const PAYMENT_METHODS: {
    readonly card: {
        readonly label: "Credit/Debit Card";
        readonly icon: "credit-card";
    };
    readonly cash: {
        readonly label: "Cash on Delivery";
        readonly icon: "cash";
    };
    readonly wallet: {
        readonly label: "Savora Wallet";
        readonly icon: "wallet";
    };
};
export declare const CUISINE_TYPES: readonly ["Italian", "Mexican", "Chinese", "Japanese", "Indian", "Thai", "Mediterranean", "American", "French", "Korean", "Vietnamese", "Greek", "Spanish", "Middle Eastern", "Caribbean", "African", "Vegetarian", "Vegan", "Gluten-Free", "Seafood", "Steakhouse", "Burger", "Pizza", "Dessert", "Cafe", "Breakfast", "Brunch"];
export declare const DIETARY_TAGS: readonly [{
    readonly id: "vegetarian";
    readonly label: "Vegetarian";
    readonly icon: "leaf";
}, {
    readonly id: "vegan";
    readonly label: "Vegan";
    readonly icon: "seedling";
}, {
    readonly id: "gluten-free";
    readonly label: "Gluten Free";
    readonly icon: "grain-off";
}, {
    readonly id: "spicy";
    readonly label: "Spicy";
    readonly icon: "flame";
}, {
    readonly id: "halal";
    readonly label: "Halal";
    readonly icon: "certificate";
}, {
    readonly id: "kosher";
    readonly label: "Kosher";
    readonly icon: "star-of-david";
}, {
    readonly id: "dairy-free";
    readonly label: "Dairy Free";
    readonly icon: "milk-off";
}, {
    readonly id: "nut-free";
    readonly label: "Nut Free";
    readonly icon: "peanut-off";
}];
export declare const ALLERGENS: readonly ["gluten", "crustaceans", "eggs", "fish", "peanuts", "soybeans", "milk", "nuts", "celery", "mustard", "sesame", "sulphites", "lupin", "molluscs"];
export declare const DELIVERY_TIME_SLOTS: readonly ["ASAP", "15-20 min", "20-30 min", "30-45 min", "45-60 min", "1-1.5 hrs", "1.5-2 hrs"];
export declare const RATING_OPTIONS: readonly [1, 2, 3, 4, 5];
export declare const CURRENCY: {
    readonly code: "USD";
    readonly symbol: "$";
    readonly locale: "en-US";
};
export declare const DATE_FORMATS: {
    readonly short: "MMM d, yyyy";
    readonly long: "MMMM d, yyyy";
    readonly time: "h:mm a";
    readonly dateTime: "MMM d, yyyy h:mm a";
    readonly iso: "yyyy-MM-dd";
    readonly isoTime: "HH:mm";
};
export declare const REGEX_PATTERNS: {
    readonly email: RegExp;
    readonly phone: RegExp;
    readonly password: RegExp;
    readonly zipCode: RegExp;
    readonly creditCard: RegExp;
    readonly cvv: RegExp;
};
export declare const VALIDATION_RULES: {
    readonly password: {
        readonly minLength: 8;
        readonly requireUppercase: true;
        readonly requireLowercase: true;
        readonly requireNumber: true;
        readonly requireSpecialChar: true;
    };
    readonly name: {
        readonly minLength: 2;
        readonly maxLength: 50;
    };
    readonly phone: {
        readonly minLength: 10;
        readonly maxLength: 15;
    };
    readonly address: {
        readonly streetMinLength: 5;
        readonly cityMinLength: 2;
        readonly zipCodePattern: RegExp;
    };
};
export declare const PAGINATION: {
    readonly defaultPage: 1;
    readonly defaultLimit: 20;
    readonly maxLimit: 100;
};
export declare const CACHE_TTL: {
    readonly short: number;
    readonly medium: number;
    readonly long: number;
};
export declare const MAP_CONFIG: {
    readonly defaultZoom: 15;
    readonly maxZoom: 18;
    readonly minZoom: 10;
    readonly defaultCenter: {
        readonly latitude: 40.7128;
        readonly longitude: -74.006;
    };
};
export declare const PUSH_NOTIFICATION_CATEGORIES: readonly ["order_updates", "promotions", "system", "reviews"];
export declare const SUPPORTED_LANGUAGES: readonly [{
    readonly code: "en";
    readonly name: "English";
    readonly nativeName: "English";
}, {
    readonly code: "es";
    readonly name: "Spanish";
    readonly nativeName: "Español";
}, {
    readonly code: "fr";
    readonly name: "French";
    readonly nativeName: "Français";
}, {
    readonly code: "pt";
    readonly name: "Portuguese";
    readonly nativeName: "Português";
}, {
    readonly code: "zh";
    readonly name: "Chinese";
    readonly nativeName: "中文";
}, {
    readonly code: "ar";
    readonly name: "Arabic";
    readonly nativeName: "العربية";
}];
export declare const THEME_MODES: readonly ["light", "dark", "system"];
export declare const APP_VERSION = "1.0.0";
export declare const BUILD_NUMBER = 1;
export declare const MINIMUM_APP_VERSION = "1.0.0";
export declare const FEATURE_FLAGS: {
    readonly enableWallet: true;
    readonly enableLoyalty: false;
    readonly enableReferrals: false;
    readonly enableGroupOrders: false;
    readonly enableScheduledOrders: true;
    readonly enableLiveTracking: true;
    readonly enableChatSupport: false;
};
export declare const ERROR_CODES: {
    readonly NETWORK_ERROR: "NETWORK_ERROR";
    readonly UNAUTHORIZED: "UNAUTHORIZED";
    readonly FORBIDDEN: "FORBIDDEN";
    readonly NOT_FOUND: "NOT_FOUND";
    readonly VALIDATION_ERROR: "VALIDATION_ERROR";
    readonly SERVER_ERROR: "SERVER_ERROR";
    readonly RATE_LIMITED: "RATE_LIMITED";
    readonly MAINTENANCE: "MAINTENANCE";
    readonly VERSION_OUTDATED: "VERSION_OUTDATED";
};
export declare const HTTP_STATUS: {
    readonly OK: 200;
    readonly CREATED: 201;
    readonly NO_CONTENT: 204;
    readonly BAD_REQUEST: 400;
    readonly UNAUTHORIZED: 401;
    readonly FORBIDDEN: 403;
    readonly NOT_FOUND: 404;
    readonly CONFLICT: 409;
    readonly UNPROCESSABLE_ENTITY: 422;
    readonly TOO_MANY_REQUESTS: 429;
    readonly INTERNAL_SERVER_ERROR: 500;
    readonly SERVICE_UNAVAILABLE: 503;
};
//# sourceMappingURL=index.d.ts.map