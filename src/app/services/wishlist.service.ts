import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../interfaces/models';

@Injectable({
    providedIn: 'root'
})
export class WishlistService {
    private readonly STORAGE_KEY = 'gadgetpro_wishlist';

    private wishlistSubject = new BehaviorSubject<Product[]>(this.loadWishlist());
    public wishlist$ = this.wishlistSubject.asObservable();

    constructor() { }

    getWishlist(): Product[] {
        return this.wishlistSubject.getValue();
    }

    isInWishlist(productId: number): boolean {
        return this.getWishlist().some(p => p.id === productId);
    }

    addToWishlist(product: Product): void {
        if (!this.isInWishlist(product.id)) {
            const wishlist = [...this.getWishlist(), product];
            this.updateWishlist(wishlist);
        }
    }

    removeFromWishlist(productId: number): void {
        const wishlist = this.getWishlist().filter(p => p.id !== productId);
        this.updateWishlist(wishlist);
    }

    toggleWishlist(product: Product): boolean {
        if (this.isInWishlist(product.id)) {
            this.removeFromWishlist(product.id);
            return false;
        } else {
            this.addToWishlist(product);
            return true;
        }
    }

    clearWishlist(): void {
        this.updateWishlist([]);
    }

    private updateWishlist(wishlist: Product[]): void {
        this.wishlistSubject.next(wishlist);
        this.saveWishlist(wishlist);
    }

    private loadWishlist(): Product[] {
        try {
            const stored = localStorage.getItem(this.STORAGE_KEY);
            return stored ? JSON.parse(stored) : [];
        } catch {
            return [];
        }
    }

    private saveWishlist(wishlist: Product[]): void {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(wishlist));
        } catch (e) {
            console.error('Failed to save wishlist:', e);
        }
    }
}
