import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product, CartItem } from '../interfaces/models';

@Injectable({
    providedIn: 'root'
})
export class CartService {
    private readonly STORAGE_KEY = 'gadgetpro_cart';

    private cartSubject = new BehaviorSubject<CartItem[]>(this.loadCart());
    public cart$ = this.cartSubject.asObservable();

    private discountCode: string | null = null;
    private discountPercent: number = 0;

    constructor() { }

    getCart(): CartItem[] {
        return this.cartSubject.getValue();
    }

    getItemCount(): number {
        return this.getCart().reduce((sum, item) => sum + item.quantity, 0);
    }

    addToCart(product: Product, quantity: number = 1, color?: string): void {
        const cart = this.getCart();
        const existingIndex = cart.findIndex(
            item => item.product.id === product.id && item.selectedColor === color
        );

        if (existingIndex >= 0) {
            cart[existingIndex].quantity += quantity;
        } else {
            cart.push({ product, quantity, selectedColor: color });
        }

        this.updateCart(cart);
    }

    removeFromCart(productId: number, color?: string): void {
        const cart = this.getCart().filter(
            item => !(item.product.id === productId && item.selectedColor === color)
        );
        this.updateCart(cart);
    }

    updateQuantity(productId: number, quantity: number, color?: string): void {
        const cart = this.getCart();
        const item = cart.find(
            i => i.product.id === productId && i.selectedColor === color
        );

        if (item) {
            if (quantity <= 0) {
                this.removeFromCart(productId, color);
            } else {
                item.quantity = quantity;
                this.updateCart(cart);
            }
        }
    }

    clearCart(): void {
        this.updateCart([]);
        this.discountCode = null;
        this.discountPercent = 0;
    }

    getSubtotal(): number {
        return this.getCart().reduce(
            (sum, item) => sum + (item.product.price * item.quantity),
            0
        );
    }

    getShipping(): number {
        const subtotal = this.getSubtotal();
        if (subtotal === 0) return 0;
        if (subtotal >= 100) return 0; // Free shipping over $100
        return 9.99;
    }

    getDiscount(): number {
        return (this.getSubtotal() * this.discountPercent) / 100;
    }

    getTotal(): number {
        return this.getSubtotal() + this.getShipping() - this.getDiscount();
    }

    applyDiscountCode(code: string): { success: boolean; message: string } {
        const validCodes: { [key: string]: number } = {
            'SAVE10': 10,
            'SAVE20': 20,
            'GADGET15': 15,
        };

        const upperCode = code.toUpperCase();
        if (validCodes[upperCode]) {
            this.discountCode = upperCode;
            this.discountPercent = validCodes[upperCode];
            return { success: true, message: `${this.discountPercent}% discount applied!` };
        } else {
            return { success: false, message: 'Invalid discount code' };
        }
    }

    getAppliedDiscount(): { code: string | null; percent: number } {
        return { code: this.discountCode, percent: this.discountPercent };
    }

    private updateCart(cart: CartItem[]): void {
        this.cartSubject.next(cart);
        this.saveCart(cart);
    }

    private loadCart(): CartItem[] {
        try {
            const stored = localStorage.getItem(this.STORAGE_KEY);
            return stored ? JSON.parse(stored) : [];
        } catch {
            return [];
        }
    }

    private saveCart(cart: CartItem[]): void {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(cart));
        } catch (e) {
            console.error('Failed to save cart:', e);
        }
    }
}
