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
    cashOutline, walletOutline, addOutline, checkmarkCircleOutline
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

    // Saved addresses
    savedAddresses: Address[] = [];
    selectedAddressId: string = '';
    useManualAddress: boolean = false;

    // Address Form (manual)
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
        addIcons({
            chevronBackOutline, locationOutline, cardOutline, checkmarkCircle,
            cashOutline, walletOutline, addOutline, checkmarkCircleOutline
        });
    }

    ngOnInit(): void {
        // Redirect to login if not authenticated
        if (!this.authService.isLoggedIn()) {
            this.router.navigate(['/login']);
            return;
        }

        const user = this.authService.getUser();
        if (user) {
            this.address.fullName = `${user.firstName} ${user.lastName}`;
            this.savedAddresses = user.addresses || [];

            if (this.savedAddresses.length > 0) {
                // Pre-select the default address
                const defaultAddr = this.savedAddresses.find(a => a.isDefault) || this.savedAddresses[0];
                this.selectedAddressId = defaultAddr.id;
            } else {
                // No saved addresses, show manual form
                this.useManualAddress = true;
            }
        }
    }

    selectSavedAddress(addressId: string): void {
        this.selectedAddressId = addressId;
        this.useManualAddress = false;
    }

    toggleManualAddress(): void {
        this.useManualAddress = !this.useManualAddress;
        if (this.useManualAddress) {
            this.selectedAddressId = '';
        }
    }

    goToAddresses(): void {
        this.router.navigate(['/addresses']);
    }

    get selectedAddress(): Address | null {
        return this.savedAddresses.find(a => a.id === this.selectedAddressId) || null;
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
        if (!this.useManualAddress) {
            return !!this.selectedAddressId;
        }
        return !!(this.address.fullName && this.address.phone &&
            this.address.street && this.address.city &&
            this.address.zipCode);
    }

    private getShippingAddress(): Address {
        if (!this.useManualAddress && this.selectedAddress) {
            return { ...this.selectedAddress };
        }
        return {
            id: 'addr_' + Date.now(),
            label: 'Shipping',
            isDefault: false,
            ...this.address
        };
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
            shippingAddress: this.getShippingAddress(),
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
