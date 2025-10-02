// src/app/features/cart/cart.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { CartService } from '../../core/services/cart.service';
import { OrderService } from '../../core/services/order.service';
import { AuthService } from '../../core/services/auth.service';
import { Cart, CartItem } from '../../core/models/cart.model';
import { OrderCreate, OrderItem } from '../../core/models/order.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="space-y-8">
      <h1 class="text-3xl font-bold text-gray-900">Mon Panier</h1>

      <div *ngIf="cart$ | async as cart">
        <div *ngIf="cart.items.length > 0; else emptyCart" class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <!-- Cart Items -->
          <div class="lg:col-span-2 space-y-4">
            <div *ngFor="let item of cart.items" 
                 class="bg-white rounded-lg shadow-md p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              
              <!-- Product Image -->
              <div class="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center">
                <img *ngIf="item.image_url; else placeholderImage" 
                     [src]="item.image_url" 
                     [alt]="item.name"
                     class="w-full h-full object-cover rounded-lg">
                <ng-template #placeholderImage>
                  <svg class="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                </ng-template>
              </div>

              <!-- Product Info -->
              <div class="flex-1">
                <h3 class="text-lg font-semibold text-gray-900">{{ item.name }}</h3>
                <p class="text-gray-600">{{ item.price | currency:'EUR' }} l'unité</p>
                <p class="text-sm text-gray-500">Stock disponible: {{ item.stock }}</p>
              </div>

              <!-- Quantity Controls -->
              <div class="flex items-center space-x-3">
                <button
                  (click)="updateQuantity(item.id, item.quantity - 1)"
                  [disabled]="item.quantity <= 1"
                  class="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path>
                  </svg>
                </button>
                
                <span class="w-12 text-center font-semibold">{{ item.quantity }}</span>
                
                <button
                  (click)="updateQuantity(item.id, item.quantity + 1)"
                  [disabled]="item.quantity >= item.stock"
                  class="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                  </svg>
                </button>
              </div>

              <!-- Item Total -->
              <div class="text-right">
                <p class="text-lg font-semibold text-gray-900">
                  {{ item.price * item.quantity | currency:'EUR' }}
                </p>
                <button
                  (click)="removeItem(item.id)"
                  class="text-red-600 hover:text-red-700 text-sm">
                  Supprimer
                </button>
              </div>
            </div>
          </div>

          <!-- Order Summary -->
          <div class="lg:col-span-1">
            <div class="bg-white rounded-lg shadow-md p-6 sticky top-4">
              <h2 class="text-xl font-semibold text-gray-900 mb-4">Résumé de commande</h2>
              
              <div class="space-y-3 mb-6">
                <div class="flex justify-between text-gray-600">
                  <span>Sous-total ({{ cart.itemCount }} articles)</span>
                  <span>{{ cart.total | currency:'EUR' }}</span>
                </div>
                <div class="flex justify-between text-gray-600">
                  <span>Frais de livraison</span>
                  <span>Gratuit</span>
                </div>
                <hr class="border-gray-200">
                <div class="flex justify-between text-lg font-semibold text-gray-900">
                  <span>Total</span>
                  <span>{{ cart.total | currency:'EUR' }}</span>
                </div>
              </div>

              <!-- Checkout Button -->
              <div class="space-y-3">
                <button
                  *ngIf="isAuthenticated; else loginPrompt"
                  (click)="checkout()"
                  [disabled]="checkingOut"
                  class="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors">
                  <span *ngIf="checkingOut">Traitement...</span>
                  <span *ngIf="!checkingOut">Passer commande</span>
                </button>

                <ng-template #loginPrompt>
                  <div class="text-center space-y-2">
                    <p class="text-sm text-gray-600">Connectez-vous pour passer commande</p>
                    <a routerLink="/auth/login" 
                       class="block w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors text-center">
                      Se connecter
                    </a>
                  </div>
                </ng-template>

                <button
                  (click)="clearCart()"
                  class="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2 px-4 rounded-lg transition-colors">
                  Vider le panier
                </button>
              </div>
            </div>
          </div>
        </div>

        <ng-template #emptyCart>
          <div class="text-center py-12">
            <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5H19"></path>
            </svg>
            <h3 class="mt-2 text-sm font-medium text-gray-900">Votre panier est vide</h3>
            <p class="mt-1 text-sm text-gray-500">Commencez par ajouter quelques produits à votre panier.</p>
            <div class="mt-6">
              <a routerLink="/products" 
                 class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700">
                Découvrir nos produits
              </a>
            </div>
          </div>
        </ng-template>
      </div>
    </div>
  `
})
export class CartComponent implements OnInit {
  cart$: Observable<Cart>;
  isAuthenticated = false;
  checkingOut = false;

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    private authService: AuthService,
    private router: Router
  ) {
    this.cart$ = this.cartService.cart$;
  }

  ngOnInit(): void {
    this.isAuthenticated = this.authService.isAuthenticated();
  }

  updateQuantity(productId: number, quantity: number): void {
    this.cartService.updateQuantity(productId, quantity);
  }

  removeItem(productId: number): void {
    this.cartService.removeFromCart(productId);
  }

  clearCart(): void {
    if (confirm('Êtes-vous sûr de vouloir vider votre panier ?')) {
      this.cartService.clearCart();
    }
  }

  checkout(): void {
    this.checkingOut = true;

    this.cart$.subscribe(cart => {
      if (cart.items.length === 0) {
        this.checkingOut = false;
        return;
      }

      const orderItems: OrderItem[] = cart.items.map(item => ({
        product_id: item.id,
        quantity: item.quantity,
        unit_price: item.price
      }));

      const order: OrderCreate = {
        items: orderItems,
        shipping_address: 'Adresse par défaut' // TODO: Allow user to specify address
      };

      this.orderService.createOrder(order).subscribe({
        next: (createdOrder) => {
          this.cartService.clearCart();
          this.checkingOut = false;
          alert(`Commande #${createdOrder.id} créée avec succès !`);
          this.router.navigate(['/orders']);
        },
        error: (error) => {
          console.error('Error creating order:', error);
          this.checkingOut = false;
          alert('Erreur lors de la création de la commande. Veuillez réessayer.');
        }
      });
    });
  }
}