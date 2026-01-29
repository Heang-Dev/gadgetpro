import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
    IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonIcon,
    IonBackButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
    chevronBackOutline, chevronDownOutline, mailOutline,
    callOutline, chatbubblesOutline, logoGithub, globeOutline
} from 'ionicons/icons';

interface FaqItem {
    question: string;
    answer: string;
    open: boolean;
}

@Component({
    selector: 'app-support',
    templateUrl: './support.page.html',
    styleUrls: ['./support.page.scss'],
    standalone: true,
    imports: [
        CommonModule,
        IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonIcon,
        IonBackButton
    ]
})
export class SupportPage {
    faqItems: FaqItem[] = [
        {
            question: 'How do I place an order?',
            answer: 'Browse products from the Home page, add items to your cart, then proceed to checkout. You can choose your shipping address and payment method before placing the order.',
            open: false
        },
        {
            question: 'What payment methods are accepted?',
            answer: 'We accept Credit/Debit Cards (Visa, Mastercard), Digital Wallets (Apple Pay, Google Pay), and Cash on Delivery.',
            open: false
        },
        {
            question: 'How can I track my order?',
            answer: 'Go to Profile > My Orders to see all your orders and their current status. Orders progress through: Pending, Processing, Shipped, and Delivered.',
            open: false
        },
        {
            question: 'Can I cancel an order?',
            answer: 'Orders in "Pending" status can be cancelled. Once an order moves to "Processing" or "Shipped", it cannot be cancelled.',
            open: false
        },
        {
            question: 'How do discount codes work?',
            answer: 'Enter a discount code in your cart before checkout. Available codes: SAVE10 (10% off), SAVE20 (20% off), GADGET15 (15% off). Only one code can be used per order.',
            open: false
        },
        {
            question: 'Is shipping free?',
            answer: 'Shipping is free for orders over $100. For orders under $100, a flat shipping fee of $9.99 applies.',
            open: false
        }
    ];

    contactOptions = [
        { icon: 'mail-outline', label: 'Email Us', detail: 'support@gadgetpro.com' },
        { icon: 'call-outline', label: 'Call Us', detail: '+1 (800) 123-4567' },
        { icon: 'chatbubbles-outline', label: 'Live Chat', detail: 'Available 9AM - 6PM' }
    ];

    constructor() {
        addIcons({
            chevronBackOutline, chevronDownOutline, mailOutline,
            callOutline, chatbubblesOutline, logoGithub, globeOutline
        });
    }

    toggleFaq(index: number): void {
        const isOpen = this.faqItems[index].open;
        // Close all items first
        this.faqItems.forEach(item => item.open = false);
        // Toggle the clicked item (only opens if it was closed)
        this.faqItems[index].open = !isOpen;
    }
}
