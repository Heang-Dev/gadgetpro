// Product Interface
export interface Product {
    id: number;
    name: string;
    brand: string;
    category: string;
    price: number;
    originalPrice?: number;
    discount?: number;
    image: string;
    images?: string[];
    rating: number;
    reviewCount: number;
    description: string;
    specifications?: { [key: string]: string };
    inStock: boolean;
    colors?: string[];
    isFavorite?: boolean;
}

// Category Interface
export interface Category {
    id: number;
    name: string;
    icon: string;
    image?: string;
}

// Cart Item Interface
export interface CartItem {
    product: Product;
    quantity: number;
    selectedColor?: string;
}

// Order Interface
export interface Order {
    id: string;
    items: CartItem[];
    subtotal: number;
    shipping: number;
    discount: number;
    total: number;
    status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
    shippingAddress: Address;
    paymentMethod: string;
    createdAt: Date;
    updatedAt: Date;
}

// User Interface
export interface User {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    phone?: string;
    avatar?: string;
    addresses: Address[];
    createdAt: Date;
}

// Address Interface
export interface Address {
    id: string;
    label: string;
    fullName: string;
    phone: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    isDefault: boolean;
}

// Review Interface
export interface Review {
    id: string;
    productId: number;
    userId: string;
    userName: string;
    rating: number;
    comment: string;
    createdAt: Date;
}
