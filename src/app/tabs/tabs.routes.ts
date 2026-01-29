import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

export const routes: Routes = [
    {
        path: 'tabs',
        component: TabsPage,
        children: [
            {
                path: 'home',
                loadComponent: () =>
                    import('../tab1/tab1.page').then((m) => m.Tab1Page),
            },
            {
                path: 'favorite',
                loadComponent: () =>
                    import('../tab2/tab2.page').then((m) => m.Tab2Page),
            },
            {
                path: 'cart',
                loadComponent: () =>
                    import('../cart/cart.page').then((m) => m.CartPage),
            },
            {
                path: 'notifications',
                loadComponent: () =>
                    import('../tab3/tab3.page').then((m) => m.Tab3Page),
            },
            {
                path: 'profile',
                loadComponent: () =>
                    import('../profile/profile.page').then((m) => m.ProfilePage),
            },
            {
                path: 'products',
                loadComponent: () =>
                    import('../products/products.page').then((m) => m.ProductsPage),
            },
            {
                path: '',
                redirectTo: '/tabs/home',
                pathMatch: 'full',
            },
        ],
    },
    {
        path: '',
        redirectTo: '/tabs/home',
        pathMatch: 'full',
    },
];
