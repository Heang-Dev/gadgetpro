import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
    IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon,
    IonBackButton, IonList, IonItem, IonLabel, IonInput, IonNote
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
    trashOutline, addOutline, removeOutline, bagOutline,
    chevronBackOutline, ticketOutline, chevronForwardOutline
} from 'ionicons/icons';
import { CartItem } from '../interfaces/models';
import { CartService } from '../services/cart.service';
import { AuthService } from '../services/auth.service';

@Component({
    selector: 'app-cart',
    templateUrl: 'cart.page.html',
    styleUrls: ['cart.page.scss'],
    standalone: true,
    imports: [
        CommonModule, FormsModule, RouterLink,
        IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon,
        IonBackButton, IonList, IonItem, IonLabel, IonInput, IonNote
    ]
})
export class CartPage implements OnInit {
    cartItems: CartItem[] = [];
    discountCode: string = '';
    discountMessage: string = '';
    discountSuccess: boolean = false;

    constructor(
        private cartService: CartService,
        private authService: AuthService
    ) {
        addIcons({ trashOutline, bagOutline, removeOutline, addOutline, ticketOutline, chevronForwardOutline, chevronBackOutline });
    }

    ngOnInit(): void {
        this.cartService.cart$.subscribe(items => {
            this.cartItems = items;
        });
    }

    get subtotal(): number {
        return this.cartService.getSubtotal();
    }

    get shipping(): number {
        return this.cartService.getShipping();
    }

    get discount(): number {
        return this.cartService.getDiscount();
    }

    get total(): number {
        return this.cartService.getTotal();
    }

    get appliedDiscount() {
        return this.cartService.getAppliedDiscount();
    }

    incrementQuantity(item: CartItem): void {
        this.cartService.updateQuantity(item.product.id, item.quantity + 1, item.selectedColor);
    }

    decrementQuantity(item: CartItem): void {
        this.cartService.updateQuantity(item.product.id, item.quantity - 1, item.selectedColor);
    }

    removeItem(item: CartItem): void {
        this.cartService.removeFromCart(item.product.id, item.selectedColor);
    }

    applyDiscount(): void {
        if (this.discountCode.trim()) {
            const result = this.cartService.applyDiscountCode(this.discountCode);
            this.discountMessage = result.message;
            this.discountSuccess = result.success;
            if (result.success) {
                this.discountCode = '';
            }
        }
    }

    get isLoggedIn(): boolean {
        return this.authService.isLoggedIn();
    }

    clearCart(): void {
        this.cartService.clearCart();
        this.discountMessage = '';
    }
}
