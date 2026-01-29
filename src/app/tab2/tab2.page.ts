import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon,
  IonGrid, IonRow, IonCol
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { heartOutline, heart, trashOutline, bagAdd, star } from 'ionicons/icons';
import { Product } from '../interfaces/models';
import { WishlistService } from '../services/wishlist.service';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true,
  imports: [
    CommonModule, RouterLink,
    IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon,
    IonGrid, IonRow, IonCol
  ],
})
export class Tab2Page implements OnInit {
  favorites: Product[] = [];

  constructor(
    private wishlistService: WishlistService,
    private cartService: CartService
  ) {
    addIcons({ heartOutline, heart, trashOutline, bagAdd, star });
  }

  ngOnInit(): void {
    this.wishlistService.wishlist$.subscribe(items => {
      this.favorites = items;
    });
  }

  removeFromWishlist(product: Product): void {
    this.wishlistService.removeFromWishlist(product.id);
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
  }

  clearWishlist(): void {
    this.wishlistService.clearWishlist();
  }
}
