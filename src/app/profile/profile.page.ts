import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonButton,
  IonIcon,
  IonList,
  IonItem,
  IonLabel,
  IonToggle,
  IonAvatar,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  personOutline,
  bagOutline,
  heartOutline,
  locationOutline,
  settingsOutline,
  helpCircleOutline,
  logOutOutline,
  chevronForwardOutline,
  moonOutline,
  notificationsOutline,
} from 'ionicons/icons';
import { User, Order } from '../interfaces/models';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-profile',
  templateUrl: 'profile.page.html',
  styleUrls: ['profile.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonButton,
    IonIcon,
    IonList,
    IonItem,
    IonLabel,
    IonToggle,
    IonAvatar,
  ],
})
export class ProfilePage implements OnInit {
  user: User | null = null;
  orders: Order[] = [];
  darkMode: boolean = false;

  // Items that require authentication
  authMenuItems = [
    { icon: 'bag-outline', label: 'My Orders', route: '/orders' },
    { icon: 'location-outline', label: 'Addresses', route: '/addresses' },
    { icon: 'notifications-outline', label: 'Notifications', route: '/tabs/notifications' },
  ];

  // Items accessible to everyone
  publicMenuItems = [
    { icon: 'heart-outline', label: 'Wishlist', route: '/tabs/favorite' },
    { icon: 'help-circle-outline', label: 'Help & Support', route: '/support' },
  ];

  constructor(private authService: AuthService) {
    addIcons({
      personOutline,
      bagOutline,
      heartOutline,
      locationOutline,
      settingsOutline,
      helpCircleOutline,
      logOutOutline,
      chevronForwardOutline,
      moonOutline,
      notificationsOutline,
    });
  }

  ngOnInit(): void {
    this.authService.user$.subscribe((user) => {
      this.user = user;
    });

    this.authService.orders$.subscribe((orders) => {
      this.orders = orders;
    });

    // Load dark mode preference
    this.darkMode = localStorage.getItem('darkMode') === 'true';
    this.applyDarkMode();
  }

  toggleDarkMode(): void {
    this.darkMode = !this.darkMode;
    localStorage.setItem('darkMode', String(this.darkMode));
    this.applyDarkMode();
  }

  private applyDarkMode(): void {
    document.body.classList.toggle('dark', this.darkMode);
  }

  logout(): void {
    this.authService.logout();
  }
}
