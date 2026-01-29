import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
    IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton,
    IonGrid, IonRow, IonCol, IonIcon, IonSearchbar, IonChip, IonLabel,
    IonButton, IonBadge
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
    optionsOutline, star, bagAdd, heartOutline, heart,
    filterOutline, swapVerticalOutline, searchOutline
} from 'ionicons/icons';
import { Product, Category } from '../interfaces/models';
import { ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';
import { WishlistService } from '../services/wishlist.service';

@Component({
    selector: 'app-products',
    templateUrl: './products.page.html',
    styleUrls: ['./products.page.scss'],
    standalone: true,
    imports: [
        CommonModule, FormsModule, RouterLink,
        IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton,
        IonGrid, IonRow, IonCol, IonIcon, IonSearchbar, IonChip, IonLabel,
        IonButton, IonBadge
    ]
})
export class ProductsPage implements OnInit {
    allProducts: Product[] = [];
    filteredProducts: Product[] = [];
    categories: Category[] = [];
    selectedCategory: string = 'All';
    searchQuery: string = '';
    sortBy: string = 'newest';

    constructor(
        private productService: ProductService,
        private cartService: CartService,
        private wishlistService: WishlistService
    ) {
        addIcons({
            optionsOutline, star, bagAdd, heartOutline, heart,
            filterOutline, swapVerticalOutline, searchOutline
        });
    }

    ngOnInit() {
        this.categories = [
            { id: 0, name: 'All', icon: 'grid-outline' },
            ...this.productService.getCategories()
        ];
        this.loadProducts();
    }

    loadProducts() {
        this.allProducts = this.productService.getProducts();
        this.applyFilters();
    }

    applyFilters() {
        let result = [...this.allProducts];

        // Filter by Category
        if (this.selectedCategory !== 'All') {
            result = result.filter(p => p.category === this.selectedCategory);
        }

        // Filter by Search
        if (this.searchQuery) {
            const q = this.searchQuery.toLowerCase();
            result = result.filter(p =>
                p.name.toLowerCase().includes(q) ||
                p.brand.toLowerCase().includes(q)
            );
        }

        // Sort
        this.filteredProducts = this.productService.sortProducts(result, this.sortBy);
    }

    selectCategory(category: string) {
        this.selectedCategory = category;
        this.applyFilters();
    }

    onSearch(event: any) {
        this.searchQuery = event.target.value;
        this.applyFilters();
    }

    toggleSort() {
        // Basic toggle between price low-high for demo
        this.sortBy = this.sortBy === 'price-low' ? 'price-high' : 'price-low';
        this.applyFilters();
    }

    addToCart(product: Product) {
        this.cartService.addToCart(product);
    }

    toggleFavorite(product: Product) {
        this.wishlistService.toggleWishlist(product);
    }

    isFavorite(productId: number): boolean {
        return this.wishlistService.isInWishlist(productId);
    }
}
