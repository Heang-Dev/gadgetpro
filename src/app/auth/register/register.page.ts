import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
    IonHeader, IonToolbar, IonContent, IonButtons, IonButton, IonIcon,
    IonBackButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { chevronBackOutline, personOutline, mailOutline, lockClosedOutline, eyeOutline, eyeOffOutline } from 'ionicons/icons';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-register',
    templateUrl: './register.page.html',
    styleUrls: ['./register.page.scss'],
    standalone: true,
    imports: [
        CommonModule, FormsModule, RouterLink,
        IonHeader, IonToolbar, IonContent, IonButtons, IonButton, IonIcon,
        IonBackButton
    ]
})
export class RegisterPage {
    firstName: string = '';
    lastName: string = '';
    email: string = '';
    password: string = '';
    confirmPassword: string = '';
    showPassword: boolean = false;
    errorMessage: string = '';
    isLoading: boolean = false;

    constructor(
        private authService: AuthService,
        private router: Router
    ) {
        addIcons({ chevronBackOutline, personOutline, mailOutline, lockClosedOutline, eyeOutline, eyeOffOutline });
    }

    togglePassword(): void {
        this.showPassword = !this.showPassword;
    }

    register(): void {
        this.errorMessage = '';

        if (this.password !== this.confirmPassword) {
            this.errorMessage = 'Passwords do not match';
            return;
        }

        this.isLoading = true;

        setTimeout(() => {
            const result = this.authService.register(this.email, this.password, this.firstName, this.lastName);
            this.isLoading = false;

            if (result.success) {
                this.router.navigate(['/tabs/profile']);
            } else {
                this.errorMessage = result.message;
            }
        }, 500);
    }

    isValid(): boolean {
        return !!(this.firstName && this.lastName && this.email.includes('@') &&
            this.password.length >= 6 && this.confirmPassword);
    }
}
