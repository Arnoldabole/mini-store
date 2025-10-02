import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';
import { User } from '../../core/models/user.model';
import { Cart } from '../../core/models/cart.model';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="bg-blue-600 text-white shadow-lg">
      <nav class="container mx-auto px-4 py-4">
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-4">
            <a routerLink="/" class="text-2xl font-bold">Mini-Store</a>
            <div class="hidden md:flex space-x-4">
              <a routerLink="/products" class="hover:text-blue-200">Produits</a>
            </div>
          </div>

          <div class="flex items-center space-x-4">
            <!-- Search Bar -->
            <div class="hidden md:flex">
              <input 
                type="text" 
                placeholder="Rechercher..." 
                class="px-3 py-2 text-black rounded-lg"
                (keyup.enter)="onSearch($event)">
            </div>

            <!-- Cart -->
            <a routerLink="/cart" class="relative">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5H19"></path>
              </svg>
              <ng-container *ngIf="(cart$ | async) as cart">
                <span *ngIf="cart.itemCount > 0" 
                      class="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-content text-xs">
                  {{ cart.itemCount }}
                </span>
              </ng-container>
            </a>

            <!-- User Menu -->
            <div *ngIf="currentUser$ | async as user; else loginButton" class="relative">
              <button (click)="toggleUserMenu()" class="flex items-center space-x-2">
                <span>{{ user.username }}</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>
              
              <div *ngIf="showUserMenu" class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                <a routerLink="/orders" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Mes commandes</a>
                <button (click)="logout()" class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  Déconnexion
                </button>
              </div>
            </div>

            <ng-template #loginButton>
              <a routerLink="/auth/login" class="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded">
                Connexion
              </a>
            </ng-template>
          </div>
        </div>
      </nav>
    </header>
  `,
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  currentUser$: Observable<User | null>;
  cart$: Observable<Cart>;
  showUserMenu = false;

  constructor(
    private authService: AuthService,
    private cartService: CartService
  ) {
    this.currentUser$ = this.authService.currentUser$;
    this.cart$ = this.cartService.cart$;
  }

  ngOnInit(): void {}

  onSearch(event: any): void {
    const query = event.target.value.trim();
    if (query) {
      // Implement search navigation
      console.log('Search:', query);
    }
  }

  toggleUserMenu(): void {
    this.showUserMenu = !this.showUserMenu;
  }

  logout(): void {
    this.authService.logout();
    this.showUserMenu = false;
  }
}