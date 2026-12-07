export interface User {
    id: string;
    email: string;
    fullName: string;
    phone?: string;
    avatarUrl?: string;
    role: 'customer' | 'admin' | 'manager';
    createdAt: string;
    updatedAt: string;
}
export interface Restaurant {
    id: string;
    name: string;
    slug: string;
    description: string;
    logoUrl?: string;
    coverImageUrl?: string;
    address: string;
    phone: string;
    email: string;
    cuisineTypes: string[];
    openingHours: OpeningHours;
    deliveryFee: number;
    minimumOrder: number;
    averageRating: number;
    totalReviews: number;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}
export interface OpeningHours {
    monday: DayHours;
    tuesday: DayHours;
    wednesday: DayHours;
    thursday: DayHours;
    friday: DayHours;
    saturday: DayHours;
    sunday: DayHours;
}
export interface DayHours {
    isOpen: boolean;
    openTime: string;
    closeTime: string;
}
export interface Category {
    id: string;
    restaurantId: string;
    name: string;
    description?: string;
    imageUrl?: string;
    displayOrder: number;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}
export interface MenuItem {
    id: string;
    restaurantId: string;
    categoryId: string;
    name: string;
    description: string;
    price: number;
    imageUrl?: string;
    isVegetarian: boolean;
    isVegan: boolean;
    isGlutenFree: boolean;
    isSpicy: boolean;
    allergens: string[];
    calories?: number;
    preparationTime: number;
    isAvailable: boolean;
    displayOrder: number;
    createdAt: string;
    updatedAt: string;
}
export interface CartItem {
    menuItemId: string;
    quantity: number;
    specialInstructions?: string;
    selectedOptions: SelectedOption[];
}
export interface SelectedOption {
    optionGroupId: string;
    optionId: string;
}
export interface OptionGroup {
    id: string;
    menuItemId: string;
    name: string;
    isRequired: boolean;
    minSelections: number;
    maxSelections: number;
    options: Option[];
}
export interface Option {
    id: string;
    optionGroupId: string;
    name: string;
    priceAdjustment: number;
    isDefault: boolean;
}
export interface Order {
    id: string;
    restaurantId: string;
    userId: string;
    status: OrderStatus;
    items: OrderItem[];
    subtotal: number;
    deliveryFee: number;
    tax: number;
    tip: number;
    total: number;
    deliveryAddress: Address;
    paymentMethod: PaymentMethod;
    paymentStatus: PaymentStatus;
    specialInstructions?: string;
    estimatedDeliveryTime?: string;
    actualDeliveryTime?: string;
    createdAt: string;
    updatedAt: string;
}
export interface OrderItem {
    id: string;
    orderId: string;
    menuItemId: string;
    menuItemName: string;
    menuItemPrice: number;
    quantity: number;
    specialInstructions?: string;
    selectedOptions: SelectedOption[];
    totalPrice: number;
}
export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'ready' | 'out_for_delivery' | 'delivered' | 'cancelled';
export type PaymentMethod = 'card' | 'cash' | 'wallet';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';
export interface Address {
    id?: string;
    userId?: string;
    label: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    latitude?: number;
    longitude?: number;
    isDefault: boolean;
}
export interface Review {
    id: string;
    restaurantId: string;
    userId: string;
    orderId: string;
    rating: number;
    comment?: string;
    createdAt: string;
    updatedAt: string;
}
export interface Notification {
    id: string;
    userId: string;
    title: string;
    body: string;
    type: NotificationType;
    data?: Record<string, unknown>;
    isRead: boolean;
    createdAt: string;
}
export type NotificationType = 'order_placed' | 'order_confirmed' | 'order_preparing' | 'order_ready' | 'order_out_for_delivery' | 'order_delivered' | 'order_cancelled' | 'promotion' | 'system';
export interface PaginatedResponse<T> {
    data: T[];
    meta: PaginationMeta;
}
export interface PaginationMeta {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: ApiError;
    meta?: PaginationMeta;
}
export interface ApiError {
    code: string;
    message: string;
    details?: Record<string, unknown>;
}
export interface Database {
    public: {
        Tables: {
            users: {
                Row: User;
                Insert: Omit<User, 'id' | 'createdAt' | 'updatedAt'>;
                Update: Partial<Omit<User, 'id' | 'createdAt' | 'updatedAt'>>;
            };
            restaurants: {
                Row: Restaurant;
                Insert: Omit<Restaurant, 'id' | 'createdAt' | 'updatedAt'>;
                Update: Partial<Omit<Restaurant, 'id' | 'createdAt' | 'updatedAt'>>;
            };
            categories: {
                Row: Category;
                Insert: Omit<Category, 'id' | 'createdAt' | 'updatedAt'>;
                Update: Partial<Omit<Category, 'id' | 'createdAt' | 'updatedAt'>>;
            };
            menu_items: {
                Row: MenuItem;
                Insert: Omit<MenuItem, 'id' | 'createdAt' | 'updatedAt'>;
                Update: Partial<Omit<MenuItem, 'id' | 'createdAt' | 'updatedAt'>>;
            };
            orders: {
                Row: Order;
                Insert: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>;
                Update: Partial<Omit<Order, 'id' | 'createdAt' | 'updatedAt'>>;
            };
            order_items: {
                Row: OrderItem;
                Insert: Omit<OrderItem, 'id'>;
                Update: Partial<Omit<OrderItem, 'id'>>;
            };
            addresses: {
                Row: Address;
                Insert: Omit<Address, 'id'>;
                Update: Partial<Omit<Address, 'id'>>;
            };
            reviews: {
                Row: Review;
                Insert: Omit<Review, 'id' | 'createdAt' | 'updatedAt'>;
                Update: Partial<Omit<Review, 'id' | 'createdAt' | 'updatedAt'>>;
            };
            notifications: {
                Row: Notification;
                Insert: Omit<Notification, 'id' | 'createdAt'>;
                Update: Partial<Omit<Notification, 'id' | 'createdAt'>>;
            };
        };
        Views: {};
        Functions: {};
        Enums: {};
    };
}
//# sourceMappingURL=index.d.ts.map