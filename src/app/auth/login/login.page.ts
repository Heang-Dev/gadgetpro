import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
    IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon,
    IonBackButton, IonInput, IonItem, IonLabel
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { chevronBackOutline, mailOutline, lockClosedOutline, eyeOutline, eyeOffOutline } from 'ionicons/icons';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-login',
    templateUrl: './login.page.html',
    styleUrls: ['./login.page.scss'],
    standalone: true,
    imports: [
        CommonModule, FormsModule, RouterLink,
        IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon,
        IonBackButton, IonInput, IonItem, IonLabel
    ]
})
export class LoginPage {
    email: string = '';
    password: string = '';
    showPassword: boolean = false;
    errorMessage: string = '';
    isLoading: boolean = false;

    constructor(
        private authService: AuthService,
        private router: Router
    ) {
        addIcons({ chevronBackOutline, mailOutline, lockClosedOutline, eyeOutline, eyeOffOutline });
    }

    togglePassword(): void {
        this.showPassword = !this.showPassword;
    }

    login(): void {
        this.errorMessage = '';
        this.isLoading = true;

        setTimeout(() => {
            const result = this.authService.login(this.email, this.password);
            this.isLoading = false;

            if (result.success) {
                this.router.navigate(['/tabs/profile']);
            } else {
                this.errorMessage = result.message;
            }
        }, 500);
    }

    isValid(): boolean {
        return this.email.includes('@') && this.password.length >= 6;
    }
}
