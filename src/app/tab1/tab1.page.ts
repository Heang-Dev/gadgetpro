import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Subject } from 'rxjs';
import { debounceTime, finalize } from 'rxjs/operators';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon,
  IonAvatar, IonChip, IonLabel, IonGrid, IonRow, IonCol, IonBadge, IonSearchbar,
  IonSpinner, IonList, IonItem, IonThumbnail
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  searchOutline, laptopOutline, desktopOutline, headsetOutline, bagAdd, star,
  phonePortraitOutline, cartOutline, heartOutline, heart, tabletPortraitOutline,
  cameraOutline, chevronForwardOutline, gridOutline, personOutline
} from 'ionicons/icons';
import { Product, Category, User } from '../interfaces/models';
import { ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';
import { WishlistService } from '../services/wishlist.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon,
    IonAvatar, IonChip, IonLabel, IonGrid, IonRow, IonCol, IonBadge, IonSearchbar,
    IonSpinner, IonList, IonItem, IonThumbnail
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class Tab1Page implements OnInit {
  user: User | null = null;
  categories: Category[] = [];
  popularProducts: Product[] = [];
  bestSellingProducts: Product[] = [];
  cartItemCount: number = 0;
  searchQuery: string = '';
  selectedCategory: string = 'All';

  // Autocomplete properties
  suggestions: Product[] = [];
  showSuggestions: boolean = false;
  isLoadingSuggestions: boolean = false;
  private searchSubject = new Subject<string>();

  // បន្ថែម Vertical Slide Options
  slideOpts = {
    direction: 'vertical' as const, // កំណត់ជា vertical slide
    autoplay: {
      delay: 3000, // ៣វិនាទីរាល់ៗ slide
      reverseDirection: false, // true បើចង់អោយ slide ឡើងលើ
      disableOnInteraction: false, // បន្ត autoplay ក្រោយអ្នកប្រើទាញ
    },
    speed: 800, // ល្បឿន slide
    loop: true, // ទៅមុខទៅក្រោយបាន
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    spaceBetween: 0,
    slidesPerView: 1,
  };

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private wishlistService: WishlistService,
    private authService: AuthService,
    private router: Router
  ) {
    addIcons({
      searchOutline, laptopOutline, desktopOutline, headsetOutline, bagAdd, star,
      phonePortraitOutline, cartOutline, heartOutline, heart, tabletPortraitOutline,
      cameraOutline, chevronForwardOutline, gridOutline, personOutline
    });

    // Setup debounced search for autocomplete
    this.searchSubject.pipe(
      debounceTime(300)
    ).subscribe(query => {
      this.performAutocomplete(query);
    });
  }

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();

    // Subscribe to auth state
    this.authService.user$.subscribe(user => {
      this.user = user;
    });

    // Subscribe to cart changes
    this.cartService.cart$.subscribe(() => {
      this.cartItemCount = this.cartService.getItemCount();
    });
  }

  loadCategories(): void {
    this.categories = [
      { id: 0, name: 'All', icon: 'grid-outline' },
      ...this.productService.getCategories()
    ];
  }

  loadProducts(): void {
    const allProducts = this.productService.getProducts();

    // Get top rated as popular
    this.popularProducts = this.productService.sortProducts(allProducts, 'rating').slice(0, 5);

    // Get all products for the main grid
    this.bestSellingProducts = allProducts;
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
    if (category === 'All') {
      this.bestSellingProducts = this.productService.getProducts();
    } else {
      this.bestSellingProducts = this.productService.getProductsByCategory(category);
    }
  }

  onSearch(event: any): void {
    const query = event.target.value;
    this.searchQuery = query;

    if (query && query.trim().length >= 2) {
      this.isLoadingSuggestions = true;
      this.showSuggestions = true;
      this.searchSubject.next(query);
    } else {
      this.suggestions = [];
      this.showSuggestions = false;
      this.isLoadingSuggestions = false;
      this.loadProducts();
    }
  }

  private performAutocomplete(query: string): void {
    this.suggestions = this.productService.getAutocompleteSuggestions(query);
    this.isLoadingSuggestions = false;
  }

  selectSuggestion(product: Product): void {
    this.showSuggestions = false;
    this.searchQuery = ''; // Clear search input as requested
    this.suggestions = [];
    this.router.navigate(['/product', product.id]);
  }

  closeSuggestions(): void {
    // Small timeout to allow click event on suggestion to fire
    setTimeout(() => {
      this.showSuggestions = false;
    }, 200);
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
  }

  toggleFavorite(product: Product): void {
    this.wishlistService.toggleWishlist(product);
  }

  isFavorite(productId: number): boolean {
    return this.wishlistService.isInWishlist(productId);
  }
}