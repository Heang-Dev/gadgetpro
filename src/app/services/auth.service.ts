import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User, Address, Order } from '../interfaces/models';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private readonly USER_KEY = 'gadgetpro_user';
    private readonly ORDERS_KEY = 'gadgetpro_orders';

    private userSubject = new BehaviorSubject<User | null>(this.loadUser());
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
        // Mock login - in real app, this would call an API
        if (email && password.length >= 6) {
            const user: User = {
                id: 'user_' + Date.now(),
                email: email,
                firstName: email.split('@')[0],
                lastName: '',
                addresses: [],
                createdAt: new Date()
            };
            this.saveUser(user);
            this.userSubject.next(user);
            return { success: true, message: 'Login successful!' };
        }
        return { success: false, message: 'Invalid credentials' };
    }

    register(email: string, password: string, firstName: string, lastName: string): { success: boolean; message: string } {
        if (!email || !password || password.length < 6) {
            return { success: false, message: 'Password must be at least 6 characters' };
        }

        const user: User = {
            id: 'user_' + Date.now(),
            email,
            firstName,
            lastName,
            addresses: [],
            createdAt: new Date()
        };

        this.saveUser(user);
        this.userSubject.next(user);
        return { success: true, message: 'Registration successful!' };
    }

    logout(): void {
        localStorage.removeItem(this.USER_KEY);
        this.userSubject.next(null);
    }

    updateProfile(updates: Partial<User>): void {
        const user = this.getUser();
        if (user) {
            const updatedUser = { ...user, ...updates };
            this.saveUser(updatedUser);
            this.userSubject.next(updatedUser);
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

    private loadUser(): User | null {
        try {
            const stored = localStorage.getItem(this.USER_KEY);
            if (!stored) return null;
            const user = JSON.parse(stored);
            // Ensure addresses array always exists (handles data from before addresses feature)
            if (!user.addresses) {
                user.addresses = [];
            }
            return user;
        } catch {
            return null;
        }
    }

    private saveUser(user: User): void {
        try {
            localStorage.setItem(this.USER_KEY, JSON.stringify(user));
        } catch (e) {
            console.error('Failed to save user:', e);
        }
    }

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
