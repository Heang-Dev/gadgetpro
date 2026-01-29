import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
    IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonIcon,
    IonBackButton, IonButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
    chevronBackOutline, locationOutline, addOutline, trashOutline,
    checkmarkCircleOutline, createOutline
} from 'ionicons/icons';
import { User, Address } from '../interfaces/models';
import { AuthService } from '../services/auth.service';

@Component({
    selector: 'app-addresses',
    templateUrl: './addresses.page.html',
    styleUrls: ['./addresses.page.scss'],
    standalone: true,
    imports: [
        CommonModule, FormsModule,
        IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonIcon,
        IonBackButton, IonButton
    ]
})
export class AddressesPage implements OnInit {
    user: User | null = null;
    showForm: boolean = false;

    newAddress = {
        label: '',
        fullName: '',
        phone: '',
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'United States',
        isDefault: false
    };

    constructor(
        private authService: AuthService,
        private router: Router
    ) {
        addIcons({
            chevronBackOutline, locationOutline, addOutline, trashOutline,
            checkmarkCircleOutline, createOutline
        });
    }

    ngOnInit(): void {
        this.authService.user$.subscribe(user => {
            this.user = user;
            // Redirect to login if not authenticated
            if (!user) {
                this.router.navigate(['/login']);
            }
        });
    }

    get addresses(): Address[] {
        return this.user?.addresses || [];
    }

    toggleForm(): void {
        this.showForm = !this.showForm;
        if (!this.showForm) {
            this.resetForm();
        }
    }

    isFormValid(): boolean {
        return !!(this.newAddress.label && this.newAddress.fullName &&
            this.newAddress.phone && this.newAddress.street &&
            this.newAddress.city && this.newAddress.zipCode);
    }

    addAddress(): void {
        if (!this.isFormValid()) return;

        this.authService.addAddress({
            label: this.newAddress.label,
            fullName: this.newAddress.fullName,
            phone: this.newAddress.phone,
            street: this.newAddress.street,
            city: this.newAddress.city,
            state: this.newAddress.state,
            zipCode: this.newAddress.zipCode,
            country: this.newAddress.country,
            isDefault: this.newAddress.isDefault
        });

        this.resetForm();
        this.showForm = false;
    }

    removeAddress(addressId: string): void {
        this.authService.removeAddress(addressId);
    }

    setDefault(addressId: string): void {
        if (!this.user) return;
        const addresses = this.user.addresses.map(a => ({
            ...a,
            isDefault: a.id === addressId
        }));
        this.authService.updateProfile({ addresses });
    }

    private resetForm(): void {
        this.newAddress = {
            label: '',
            fullName: '',
            phone: '',
            street: '',
            city: '',
            state: '',
            zipCode: '',
            country: 'United States',
            isDefault: false
        };
    }
}
