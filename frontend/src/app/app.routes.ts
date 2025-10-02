import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { GuestGuard } from './core/guards/guest.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/products',
    pathMatch: 'full'
  },
  {
    path: 'products',
    loadComponent: () => import('./features/products/product-list/product-list.component')
      .then(c => c.ProductListComponent)
  },
  {
    path: 'products/:id',
    loadComponent: () => import('./features/products/product-detail/product-detail.component')
      .then(c => c.ProductDetailComponent)
  },
  {
    path: 'cart',
    loadComponent: () => import('./features/cart/cart.component')
      .then(c => c.CartComponent)
  },
  {
    path: 'orders',
    loadComponent: () => import('./features/orders/order-list/order-list.component')
      .then(c => c.OrderListComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'auth/login',
    loadComponent: () => import('./features/auth/login/login.component')
      .then(c => c.LoginComponent),
    canActivate: [GuestGuard]
  },
  {
    path: 'auth/register',
    loadComponent: () => import('./features/auth/register/register.component')
      .then(c => c.RegisterComponent),
    canActivate: [GuestGuard]
  },
  {
    path: '**',
    redirectTo: '/products'
  }
];