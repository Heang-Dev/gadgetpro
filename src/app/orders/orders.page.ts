import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
    IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonIcon,
    IonBackButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
    chevronBackOutline, bagOutline, chevronForwardOutline,
    timeOutline, checkmarkCircleOutline, carOutline, closeCircleOutline, reloadOutline
} from 'ionicons/icons';
import { Order } from '../interfaces/models';
import { AuthService } from '../services/auth.service';

@Component({
    selector: 'app-orders',
    templateUrl: './orders.page.html',
    styleUrls: ['./orders.page.scss'],
    standalone: true,
    imports: [
        CommonModule,
        IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonIcon,
        IonBackButton
    ]
})
export class OrdersPage implements OnInit {
    orders: Order[] = [];

    constructor(
        private authService: AuthService,
        private router: Router
    ) {
        addIcons({
            chevronBackOutline, bagOutline, chevronForwardOutline,
            timeOutline, checkmarkCircleOutline, carOutline, closeCircleOutline, reloadOutline
        });
    }

    ngOnInit(): void {
        // Redirect to login if not authenticated
        if (!this.authService.isLoggedIn()) {
            this.router.navigate(['/login']);
            return;
        }

        this.authService.orders$.subscribe(orders => {
            this.orders = [...orders].reverse();
        });
    }

    getStatusIcon(status: string): string {
        switch (status) {
            case 'pending': return 'time-outline';
            case 'processing': return 'reload-outline';
            case 'shipped': return 'car-outline';
            case 'delivered': return 'checkmark-circle-outline';
            case 'cancelled': return 'close-circle-outline';
            default: return 'time-outline';
        }
    }

    getStatusColor(status: string): string {
        switch (status) {
            case 'pending': return '#f59e0b';
            case 'processing': return '#3b82f6';
            case 'shipped': return '#8b5cf6';
            case 'delivered': return '#16a34a';
            case 'cancelled': return '#ef4444';
            default: return '#64748b';
        }
    }

    formatDate(date: Date): string {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }

    goHome(): void {
        this.router.navigate(['/tabs/home']);
    }
}
