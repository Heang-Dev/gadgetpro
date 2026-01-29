import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User, Address, Order } from '../interfaces/models';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private readonly SESSION_KEY = 'gadgetpro_user';
    private readonly USERS_KEY = 'gadgetpro_users';
    private readonly ORDERS_KEY = 'gadgetpro_orders';

    private userSubject = new BehaviorSubject<User | null>(this.loadSession());
    public user$ = this.userSubject.asObservable();

    private ordersSubject = new BehaviorSubject<Order[]>(this.loadOrders());
    public orders$ = this.ordersSubject.asObservable();

    constructor() { }

    isLoggedIn(): boolean {
        return this.userSubject.getValue() !== null;
    }

    getUser(): User | null {
        return this.userSubject.getValue();
    }

    login(email: string, password: string): { success: boolean; message: string } {
        if (!email || !password || password.length < 6) {
            return { success: false, message: 'Invalid email or password (min 6 characters)' };
        }

        // Check if user exists in registry (previously registered)
        const existingUser = this.findUserByEmail(email);
        if (existingUser) {
            this.setSession(existingUser);
            return { success: true, message: 'Login successful!' };
        }

        return { success: false, message: 'Account not found. Please register first.' };
    }

    register(email: string, password: string, firstName: string, lastName: string): { success: boolean; message: string } {
        if (!email || !password || password.length < 6) {
            return { success: false, message: 'Password must be at least 6 characters' };
        }

        // Check if email already registered
        if (this.findUserByEmail(email)) {
            return { success: false, message: 'An account with this email already exists' };
        }

        const user: User = {
            id: 'user_' + Date.now(),
            email,
            firstName,
            lastName,
            addresses: [],
            createdAt: new Date()
        };

        this.saveUserToRegistry(user);
        this.setSession(user);
        return { success: true, message: 'Registration successful!' };
    }

    logout(): void {
        // Save current user data to registry before clearing session
        const user = this.getUser();
        if (user) {
            this.saveUserToRegistry(user);
        }
        localStorage.removeItem(this.SESSION_KEY);
        this.userSubject.next(null);
    }

    updateProfile(updates: Partial<User>): void {
        const user = this.getUser();
        if (user) {
            const updatedUser = { ...user, ...updates };
            this.setSession(updatedUser);
            this.saveUserToRegistry(updatedUser);
        }
    }

    addAddress(address: Omit<Address, 'id'>): void {
        const user = this.getUser();
        if (user) {
            if (!user.addresses) {
                user.addresses = [];
            }

            const newAddress: Address = {
                ...address,
                id: 'addr_' + Date.now()
            };

            // If this is the first address or marked as default, make it default
            if (user.addresses.length === 0 || newAddress.isDefault) {
                user.addresses.forEach(a => a.isDefault = false);
                newAddress.isDefault = true;
            }

            const updatedAddresses = [...user.addresses, newAddress];
            this.updateProfile({ addresses: updatedAddresses });
        }
    }

    removeAddress(addressId: string): void {
        const user = this.getUser();
        if (user && user.addresses) {
            const updatedAddresses = user.addresses.filter(a => a.id !== addressId);
            this.updateProfile({ addresses: updatedAddresses });
        }
    }

    getOrders(): Order[] {
        return this.ordersSubject.getValue();
    }

    addOrder(order: Order): void {
        const orders = [...this.getOrders(), order];
        this.ordersSubject.next(orders);
        this.saveOrders(orders);
    }

    // --- Session management ---

    private loadSession(): User | null {
        try {
            const stored = localStorage.getItem(this.SESSION_KEY);
            if (!stored) return null;
            const user = JSON.parse(stored);
            if (!user.addresses) {
                user.addresses = [];
            }
            return user;
        } catch {
            return null;
        }
    }

    private setSession(user: User): void {
        try {
            localStorage.setItem(this.SESSION_KEY, JSON.stringify(user));
            this.userSubject.next(user);
        } catch (e) {
            console.error('Failed to save session:', e);
        }
    }

    // --- User registry (persists across login/logout) ---

    private loadUsersRegistry(): Record<string, User> {
        try {
            const stored = localStorage.getItem(this.USERS_KEY);
            return stored ? JSON.parse(stored) : {};
        } catch {
            return {};
        }
    }

    private saveUsersRegistry(registry: Record<string, User>): void {
        try {
            localStorage.setItem(this.USERS_KEY, JSON.stringify(registry));
        } catch (e) {
            console.error('Failed to save users registry:', e);
        }
    }

    private findUserByEmail(email: string): User | null {
        const registry = this.loadUsersRegistry();
        return registry[email.toLowerCase()] || null;
    }

    private saveUserToRegistry(user: User): void {
        const registry = this.loadUsersRegistry();
        registry[user.email.toLowerCase()] = user;
        this.saveUsersRegistry(registry);
    }

    // --- Orders ---

    private loadOrders(): Order[] {
        try {
            const stored = localStorage.getItem(this.ORDERS_KEY);
            return stored ? JSON.parse(stored) : [];
        } catch {
            return [];
        }
    }

    private saveOrders(orders: Order[]): void {
        try {
            localStorage.setItem(this.ORDERS_KEY, JSON.stringify(orders));
        } catch (e) {
            console.error('Failed to save orders:', e);
        }
    }
}
