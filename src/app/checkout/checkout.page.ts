import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
    IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon,
    IonBackButton, IonSegment, IonSegmentButton, IonLabel, IonInput, IonItem,
    IonList, IonRadio, IonRadioGroup
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
    chevronBackOutline, locationOutline, cardOutline, checkmarkCircle,
    cashOutline, walletOutline
} from 'ionicons/icons';
import { CartService } from '../services/cart.service';
import { AuthService } from '../services/auth.service';
import { Order, Address } from '../interfaces/models';

@Component({
    selector: 'app-checkout',
    templateUrl: './checkout.page.html',
    styleUrls: ['./checkout.page.scss'],
    standalone: true,
    imports: [
        CommonModule, FormsModule,
        IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon,
        IonBackButton, IonSegment, IonSegmentButton, IonLabel, IonInput, IonItem,
        IonList, IonRadio, IonRadioGroup
    ]
})
export class CheckoutPage implements OnInit {
    currentStep: number = 1;

    // Address Form
    address = {
        fullName: '',
        phone: '',
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'United States'
    };

    // Payment
    paymentMethod: string = 'card';

    // Order
    orderPlaced: boolean = false;
    orderId: string = '';

    constructor(
        private cartService: CartService,
        private authService: AuthService,
        private router: Router
    ) {
        addIcons({ chevronBackOutline, locationOutline, cardOutline, checkmarkCircle, cashOutline, walletOutline });
    }

    ngOnInit(): void {
        const user = this.authService.getUser();
        if (user) {
            this.address.fullName = `${user.firstName} ${user.lastName}`;
            if (user.addresses.length > 0) {
                const defaultAddr = user.addresses.find(a => a.isDefault) || user.addresses[0];
                this.address = { ...defaultAddr };
            }
        }
    }

    get cartItems() {
        return this.cartService.getCart();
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

    nextStep(): void {
        if (this.currentStep < 3) {
            this.currentStep++;
        }
    }

    prevStep(): void {
        if (this.currentStep > 1) {
            this.currentStep--;
        }
    }

    isAddressValid(): boolean {
        return !!(this.address.fullName && this.address.phone &&
            this.address.street && this.address.city &&
            this.address.zipCode);
    }

    placeOrder(): void {
        this.orderId = 'ORD-' + Date.now().toString(36).toUpperCase();

        const order: Order = {
            id: this.orderId,
            items: this.cartItems,
            subtotal: this.subtotal,
            shipping: this.shipping,
            discount: this.discount,
            total: this.total,
            status: 'pending',
            shippingAddress: {
                id: 'addr_' + Date.now(),
                label: 'Shipping',
                isDefault: false,
                ...this.address
            },
            paymentMethod: this.paymentMethod,
            createdAt: new Date(),
            updatedAt: new Date()
        };

        this.authService.addOrder(order);
        this.cartService.clearCart();
        this.orderPlaced = true;
    }

    goHome(): void {
        this.router.navigate(['/tabs/home']);
    }
}
