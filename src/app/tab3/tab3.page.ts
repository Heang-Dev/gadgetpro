import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonIcon, IonButtons,
  IonButton, IonList, IonItem, IonLabel, IonItemSliding, IonItemOptions,
  IonItemOption, IonListHeader, IonActionSheet
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  notificationsOutline, bagOutline, heartOutline, cardOutline,
  checkmarkDoneOutline, trashOutline, ellipsisHorizontalOutline,
  walletOutline, starOutline, rocketOutline
} from 'ionicons/icons';

interface Notification {
  id: number;
  type: 'order' | 'promo' | 'wishlist' | 'system' | 'wallet';
  title: string;
  message: string;
  time: string;
  dateType: 'Today' | 'Yesterday' | 'Older';
  read: boolean;
}

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: true,
  imports: [
    CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonIcon,
    IonButtons, IonButton, IonList, IonItem, IonLabel, IonItemSliding,
    IonItemOptions, IonItemOption, IonListHeader, IonActionSheet
  ],
})
export class Tab3Page implements OnInit {
  notifications: Notification[] = [];
  sections: { 'Today': Notification[], 'Yesterday': Notification[], 'Older': Notification[] } = {
    'Today': [],
    'Yesterday': [],
    'Older': []
  };

  constructor() {
    addIcons({
      notificationsOutline, bagOutline, heartOutline, cardOutline,
      checkmarkDoneOutline, trashOutline, ellipsisHorizontalOutline,
      walletOutline, starOutline, rocketOutline
    });
  }

  ngOnInit(): void {
    this.loadMockNotifications();
  }

  loadMockNotifications(): void {
    const rawData: Notification[] = [
      {
        id: 1,
        type: 'order',
        title: 'Order Delivered',
        message: 'Great news! Your order #ORD-GAD789 has been delivered. Enjoy your new setup!',
        time: '12:45 PM',
        dateType: 'Today',
        read: false
      },
      {
        id: 2,
        type: 'wallet',
        title: 'Cashback Earned',
        message: 'You earned $25.00 cashback from your last purchase with GadgetPro Rewards.',
        time: '09:20 AM',
        dateType: 'Today',
        read: false
      },
      {
        id: 3,
        type: 'wishlist',
        title: 'Price Drop Alert',
        message: 'An item in your wishlist "MacBook Pro M3" just dropped by 15%!',
        time: 'Yesterday',
        dateType: 'Yesterday',
        read: true
      },
      {
        id: 4,
        type: 'promo',
        title: 'exclusive Weekend Deal',
        message: 'Flash Sale! Get 30% off on all Premium Accessories this weekend. Use code: FLASH30.',
        time: 'Yesterday',
        dateType: 'Yesterday',
        read: true
      },
      {
        id: 5,
        type: 'order',
        title: 'Payment Successful',
        message: 'Your payment for order #ORD-GAD901 was processed successfully.',
        time: '2 days ago',
        dateType: 'Older',
        read: true
      },
      {
        id: 6,
        type: 'system',
        title: 'Security Update',
        message: 'Your account password was successfully updated. If you didn\'t do this, contact support.',
        time: '3 days ago',
        dateType: 'Older',
        read: true
      }
    ];

    this.notifications = rawData;
    this.groupNotifications();
  }

  groupNotifications(): void {
    this.sections = {
      'Today': this.notifications.filter(n => n.dateType === 'Today'),
      'Yesterday': this.notifications.filter(n => n.dateType === 'Yesterday'),
      'Older': this.notifications.filter(n => n.dateType === 'Older')
    };
  }

  getIcon(type: string): string {
    switch (type) {
      case 'order': return 'bag-outline';
      case 'promo': return 'rocket-outline';
      case 'wishlist': return 'heart-outline';
      case 'wallet': return 'wallet-outline';
      case 'system': return 'star-outline';
      default: return 'notifications-outline';
    }
  }

  markAsRead(notification: Notification): void {
    notification.read = true;
  }

  markAllAsRead(): void {
    this.notifications.forEach(n => n.read = true);
  }

  deleteNotification(notification: Notification): void {
    this.notifications = this.notifications.filter(n => n.id !== notification.id);
    this.groupNotifications();
  }

  clearAll(): void {
    this.notifications = [];
    this.groupNotifications();
  }

  get unreadCount(): number {
    return this.notifications.filter(n => !n.read).length;
  }
}
