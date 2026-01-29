import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product, Category } from '../interfaces/models';

@Injectable({
    providedIn: 'root'
})
export class ProductService {

    private productsSubject = new BehaviorSubject<Product[]>(this.getMockProducts());
    public products$ = this.productsSubject.asObservable();

    private categoriesSubject = new BehaviorSubject<Category[]>(this.getMockCategories());
    public categories$ = this.categoriesSubject.asObservable();

    constructor() { }

    getProducts(): Product[] {
        return this.productsSubject.getValue();
    }

    getProductById(id: number): Product | undefined {
        return this.getProducts().find(p => p.id === id);
    }

    getProductsByCategory(category: string): Product[] {
        if (category === 'All') return this.getProducts();
        return this.getProducts().filter(p => p.category === category);
    }

    searchProducts(query: string): Product[] {
        const q = query.toLowerCase();
        return this.getProducts().filter(p =>
            p.name.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
        );
    }

    getAutocompleteSuggestions(query: string): Product[] {
        if (!query || query.trim().length < 2) return [];

        const q = query.toLowerCase().trim();
        const matches: Product[] = [];
        const products = this.getProducts();

        for (const product of products) {
            if (matches.length >= 5) break; // Limit 5 for performance

            const nameMatch = product.name.toLowerCase().includes(q);
            const brandMatch = product.brand.toLowerCase().includes(q);
            const catMatch = product.category.toLowerCase().includes(q);

            if (nameMatch || brandMatch || catMatch) {
                matches.push(product);
            }
        }
        return matches;
    }

    filterProducts(filters: {
        category?: string;
        minPrice?: number;
        maxPrice?: number;
        brands?: string[];
        minRating?: number;
    }): Product[] {
        let result = this.getProducts();

        if (filters.category && filters.category !== 'All') {
            result = result.filter(p => p.category === filters.category);
        }
        if (filters.minPrice !== undefined) {
            result = result.filter(p => p.price >= filters.minPrice!);
        }
        if (filters.maxPrice !== undefined) {
            result = result.filter(p => p.price <= filters.maxPrice!);
        }
        if (filters.brands && filters.brands.length > 0) {
            result = result.filter(p => filters.brands!.includes(p.brand));
        }
        if (filters.minRating !== undefined) {
            result = result.filter(p => p.rating >= filters.minRating!);
        }

        return result;
    }

    sortProducts(products: Product[], sortBy: string): Product[] {
        const sorted = [...products];
        switch (sortBy) {
            case 'price-low':
                return sorted.sort((a, b) => a.price - b.price);
            case 'price-high':
                return sorted.sort((a, b) => b.price - a.price);
            case 'rating':
                return sorted.sort((a, b) => b.rating - a.rating);
            case 'newest':
                return sorted.sort((a, b) => b.id - a.id);
            default:
                return sorted;
        }
    }

    getCategories(): Category[] {
        return this.categoriesSubject.getValue();
    }

    getBrands(): string[] {
        const brands = new Set(this.getProducts().map(p => p.brand));
        return Array.from(brands);
    }

    private getMockCategories(): Category[] {
        return [
            { id: 1, name: 'Laptops', icon: 'laptop-outline' },
            { id: 2, name: 'Phones', icon: 'phone-portrait-outline' },
            { id: 3, name: 'Tablets', icon: 'tablet-portrait-outline' },
            { id: 4, name: 'Desktops', icon: 'desktop-outline' },
            { id: 5, name: 'Accessories', icon: 'headset-outline' },
            { id: 6, name: 'Cameras', icon: 'camera-outline' },
        ];
    }

    private getMockProducts(): Product[] {
        return [
            {
                id: 1,
                name: 'MacBook Air M2',
                brand: 'Apple',
                category: 'Laptops',
                price: 1199.00,
                originalPrice: 1299.00,
                discount: 8,
                image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
                images: [
                    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
                    'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=500',
                ],
                rating: 4.8,
                reviewCount: 256,
                description: 'The M2 chip makes the incredibly thin and light MacBook Air a creative powerhouse.',
                specifications: {
                    'Processor': 'Apple M2 Chip',
                    'RAM': '8GB Unified Memory',
                    'Storage': '256GB SSD',
                    'Display': '13.6" Liquid Retina',
                    'Battery': 'Up to 18 hours'
                },
                inStock: true,
                colors: ['Silver', 'Space Gray', 'Midnight', 'Starlight']
            },
            {
                id: 2,
                name: 'iPhone 15 Pro',
                brand: 'Apple',
                category: 'Phones',
                price: 999.00,
                image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500',
                rating: 4.9,
                reviewCount: 1024,
                description: 'iPhone 15 Pro. Forged in titanium with the A17 Pro chip.',
                specifications: {
                    'Processor': 'A17 Pro chip',
                    'Display': '6.1" Super Retina XDR',
                    'Camera': '48MP Main camera',
                    'Storage': '128GB'
                },
                inStock: true,
                colors: ['Natural Titanium', 'Blue Titanium', 'White Titanium', 'Black Titanium']
            },
            {
                id: 3,
                name: 'Dell XPS 15',
                brand: 'Dell',
                category: 'Laptops',
                price: 1499.00,
                originalPrice: 1699.00,
                discount: 12,
                image: 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500',
                rating: 4.6,
                reviewCount: 189,
                description: 'Dell XPS 15 with InfinityEdge display and powerful performance.',
                specifications: {
                    'Processor': 'Intel Core i7-13700H',
                    'RAM': '16GB DDR5',
                    'Storage': '512GB SSD',
                    'Display': '15.6" OLED 3.5K'
                },
                inStock: true,
                colors: ['Platinum Silver']
            },
            {
                id: 4,
                name: 'Samsung Galaxy S24 Ultra',
                brand: 'Samsung',
                category: 'Phones',
                price: 1299.00,
                image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500',
                rating: 4.7,
                reviewCount: 512,
                description: 'Galaxy AI is here. The ultimate smartphone experience.',
                specifications: {
                    'Processor': 'Snapdragon 8 Gen 3',
                    'Display': '6.8" Dynamic AMOLED 2X',
                    'Camera': '200MP Main camera',
                    'Battery': '5000mAh'
                },
                inStock: true,
                colors: ['Titanium Gray', 'Titanium Black', 'Titanium Violet']
            },
            {
                id: 5,
                name: 'iPad Pro 12.9"',
                brand: 'Apple',
                category: 'Tablets',
                price: 1099.00,
                image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500',
                rating: 4.8,
                reviewCount: 342,
                description: 'The ultimate iPad experience with M2 chip and Liquid Retina XDR display.',
                specifications: {
                    'Processor': 'Apple M2 chip',
                    'Display': '12.9" Liquid Retina XDR',
                    'Storage': '128GB',
                    'Camera': '12MP Wide + 10MP Ultra Wide'
                },
                inStock: true,
                colors: ['Silver', 'Space Gray']
            },
            {
                id: 6,
                name: 'Sony WH-1000XM5',
                brand: 'Sony',
                category: 'Accessories',
                price: 349.00,
                originalPrice: 399.00,
                discount: 13,
                image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500',
                rating: 4.9,
                reviewCount: 876,
                description: 'Industry-leading noise cancellation headphones.',
                specifications: {
                    'Driver': '30mm',
                    'Battery': '30 hours',
                    'Noise Cancellation': 'Yes',
                    'Connectivity': 'Bluetooth 5.2'
                },
                inStock: true,
                colors: ['Black', 'Silver']
            },
            {
                id: 7,
                name: 'ASUS ROG Strix G16',
                brand: 'ASUS',
                category: 'Laptops',
                price: 1799.00,
                image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500',
                rating: 4.5,
                reviewCount: 124,
                description: 'Gaming laptop with RTX 4070 and 165Hz display.',
                specifications: {
                    'Processor': 'Intel Core i9-13980HX',
                    'GPU': 'NVIDIA RTX 4070',
                    'RAM': '16GB DDR5',
                    'Display': '16" QHD 165Hz'
                },
                inStock: true,
                colors: ['Eclipse Gray']
            },
            {
                id: 8,
                name: 'Canon EOS R6 Mark II',
                brand: 'Canon',
                category: 'Cameras',
                price: 2499.00,
                image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500',
                rating: 4.8,
                reviewCount: 89,
                description: 'Full-frame mirrorless camera with advanced autofocus.',
                specifications: {
                    'Sensor': '24.2MP Full-Frame CMOS',
                    'Video': '4K 60fps',
                    'ISO Range': '100-102400',
                    'Autofocus': 'Dual Pixel CMOS AF II'
                },
                inStock: true,
                colors: ['Black']
            },
            {
                id: 9,
                name: 'Apple Watch Ultra 2',
                brand: 'Apple',
                category: 'Accessories',
                price: 799.00,
                image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=500',
                rating: 4.7,
                reviewCount: 445,
                description: 'The most rugged and capable Apple Watch.',
                specifications: {
                    'Display': '49mm Always-On Retina',
                    'Water Resistance': '100m',
                    'Battery': '36 hours',
                    'GPS': 'Precision dual-frequency'
                },
                inStock: true,
                colors: ['Titanium']
            },
            {
                id: 10,
                name: 'Lenovo ThinkPad X1 Carbon',
                brand: 'Lenovo',
                category: 'Laptops',
                price: 1649.00,
                image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500',
                rating: 4.6,
                reviewCount: 167,
                description: 'Ultra-lightweight business laptop with legendary ThinkPad reliability.',
                specifications: {
                    'Processor': 'Intel Core i7-1365U',
                    'RAM': '16GB LPDDR5',
                    'Storage': '512GB SSD',
                    'Display': '14" 2.8K OLED'
                },
                inStock: true,
                colors: ['Deep Black']
            },
            {
                id: 11,
                name: 'iMac 24-inch M3',
                brand: 'Apple',
                category: 'Desktops',
                price: 1299.00,
                image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500',
                rating: 4.9,
                reviewCount: 128,
                description: 'The world\'s best all-in-one desktop, now supercharged by the M3 chip.',
                specifications: {
                    'Processor': 'Apple M3 Chip',
                    'RAM': '8GB Unified Memory',
                    'Storage': '256GB SSD',
                    'Display': '24" 4.5K Retina'
                },
                inStock: true,
                colors: ['Blue', 'Green', 'Pink', 'Silver', 'Yellow', 'Orange', 'Purple']
            },
            {
                id: 12,
                name: 'Alienware Aurora R15',
                brand: 'Dell',
                category: 'Desktops',
                price: 2199.00,
                originalPrice: 2499.00,
                discount: 12,
                image: 'https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=500',
                rating: 4.7,
                reviewCount: 85,
                description: 'High-performance gaming desktop with liquid-cooled processor and futuristic design.',
                specifications: {
                    'Processor': 'Intel Core i9-13900KF',
                    'GPU': 'NVIDIA RTX 4080',
                    'RAM': '32GB DDR5',
                    'Storage': '1TB NVMe SSD'
                },
                inStock: true,
                colors: ['Lunar Light', 'Dark Side of the Moon']
            },
            {
                id: 13,
                name: 'HP Pavilion Desktop',
                brand: 'HP',
                category: 'Desktops',
                price: 699.00,
                image: 'https://images.unsplash.com/photo-1626218174358-7769486c4b79?w=500',
                rating: 4.4,
                reviewCount: 210,
                description: 'Reliable and powerful desktop for everyday productivity and entertainment.',
                specifications: {
                    'Processor': 'Intel Core i5-13400',
                    'RAM': '12GB DDR4',
                    'Storage': '512GB SSD',
                    'OS': 'Windows 11 Home'
                },
                inStock: true,
                colors: ['Natural Silver']
            },
            {
                id: 14,
                name: 'Mac Studio',
                brand: 'Apple',
                category: 'Desktops',
                price: 1999.00,
                image: 'https://images.unsplash.com/photo-1647427017067-8f33ccbae493?w=500',
                rating: 4.9,
                reviewCount: 56,
                description: 'A remarkably compact powerhouse that fits right on your desk with advanced connectivity.',
                specifications: {
                    'Processor': 'Apple M2 Max Chip',
                    'RAM': '32GB Unified Memory',
                    'Storage': '512GB SSD',
                    'Ports': '4x Thunderbolt 4, 2x USB-A, HDMI'
                },
                inStock: true,
                colors: ['Silver']
            }
        ];
    }
}
