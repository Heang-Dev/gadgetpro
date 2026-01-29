import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./tabs/tabs.routes').then((m) => m.routes),
  },
  {
    path: 'product/:id',
    loadComponent: () => import('./product-detail/product-detail.page').then((m) => m.ProductDetailPage),
  },
  {
    path: 'checkout',
    loadComponent: () => import('./checkout/checkout.page').then((m) => m.CheckoutPage),
  },
  {
    path: 'login',
    loadComponent: () => import('./auth/login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'register',
    loadComponent: () => import('./auth/register/register.page').then((m) => m.RegisterPage),
  },
  {
    path: 'orders',
    loadComponent: () => import('./orders/orders.page').then((m) => m.OrdersPage),
  },
  {
    path: 'addresses',
    loadComponent: () => import('./addresses/addresses.page').then((m) => m.AddressesPage),
  },
  {
    path: 'support',
    loadComponent: () => import('./support/support.page').then((m) => m.SupportPage),
  },
];
