import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import {
    IonHeader, IonToolbar, IonContent, IonButtons, IonButton, IonIcon,
    IonBackButton, IonBadge, IonChip, IonLabel
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
    heartOutline, heart, cartOutline, shareOutline, star,
    chevronBackOutline, addOutline, removeOutline, checkmarkCircle
} from 'ionicons/icons';
import { Product } from '../interfaces/models';
import { ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';
import { WishlistService } from '../services/wishlist.service';

@Component({
    selector: 'app-product-detail',
    templateUrl: './product-detail.page.html',
    styleUrls: ['./product-detail.page.scss'],
    standalone: true,
    imports: [
        CommonModule,
        IonHeader, IonToolbar, IonContent, IonButtons, IonButton, IonIcon,
        IonBackButton, IonBadge, IonChip, IonLabel
    ]
})
export class ProductDetailPage implements OnInit {
    product: Product | undefined;
    selectedImage: string = '';
    selectedColor: string = '';
    quantity: number = 1;
    cartItemCount: number = 0;
    addedToCart: boolean = false;

    constructor(
        private route: ActivatedRoute,
        private productService: ProductService,
        private cartService: CartService,
        private wishlistService: WishlistService
    ) {
        addIcons({
            heartOutline, heart, cartOutline, shareOutline, star,
            chevronBackOutline, addOutline, removeOutline, checkmarkCircle
        });
    }

    ngOnInit(): void {
        const productId = Number(this.route.snapshot.paramMap.get('id'));
        this.product = this.productService.getProductById(productId);

        if (this.product) {
            this.selectedImage = this.product.image;
            if (this.product.colors && this.product.colors.length > 0) {
                this.selectedColor = this.product.colors[0];
            }
        }

        this.cartService.cart$.subscribe(() => {
            this.cartItemCount = this.cartService.getItemCount();
        });
    }

    selectImage(image: string): void {
        this.selectedImage = image;
    }

    selectColor(color: string): void {
        this.selectedColor = color;
    }

    incrementQuantity(): void {
        this.quantity++;
    }

    decrementQuantity(): void {
        if (this.quantity > 1) {
            this.quantity--;
        }
    }

    addToCart(): void {
        if (this.product) {
            this.cartService.addToCart(this.product, this.quantity, this.selectedColor);
            this.addedToCart = true;
            setTimeout(() => this.addedToCart = false, 2000);
        }
    }

    toggleFavorite(): void {
        if (this.product) {
            this.wishlistService.toggleWishlist(this.product);
        }
    }

    isFavorite(): boolean {
        return this.product ? this.wishlistService.isInWishlist(this.product.id) : false;
    }

    getStars(rating: number): number[] {
        return Array(Math.floor(rating)).fill(0);
    }
}
