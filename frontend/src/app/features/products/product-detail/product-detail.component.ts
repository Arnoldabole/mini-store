import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ProductService } from '../../../core/services/product.service';
import { CartService } from '../../../core/services/cart.service';
import { Product } from '../../../core/models/product.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div *ngIf="product; else loading" class="grid grid-cols-1 md:grid-cols-2 gap-8">
      
      <!-- Product Image -->
      <div class="aspect-square bg-gray-200 rounded-lg flex items-center justify-center">
        <img *ngIf="product.image_url; else placeholderImage" 
             [src]="product.image_url" 
             [alt]="product.name"
             class="w-full h-full object-cover rounded-lg">
        <ng-template #placeholderImage>
          <svg class="w-24 h-24 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
          </svg>
        </ng-template>
      </div>

      <!-- Product Info -->
      <div class="space-y-6">
        <div>
          <h1 class="text-3xl font-bold text-gray-900">{{ product.name }}</h1>
          <p class="mt-2 text-gray-600">{{ product.description }}</p>
        </div>

        <div class="flex items-center space-x-4">
          <span class="text-3xl font-bold text-blue-600">{{ product.price | currency:'EUR' }}</span>
          <span class="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm">{{ product.category }}</span>
        </div>

        <div class="space-y-2">
          <div class="flex items-center space-x-2">
            <span class="font-medium">Stock:</span>
            <span *ngIf="product.stock > 0" class="text-green-600">{{ product.stock }} disponible(s)</span>
            <span *ngIf="product.stock === 0" class="text-red-600">Rupture de stock</span>
          </div>
        </div>

        <!-- Quantity Selector -->
        <div class="flex items-center space-x-4">
          <label class="font-medium">Quantité:</label>
          <div class="flex items-center space-x-2">
            <button
              (click)="decreaseQuantity()"
              [disabled]="quantity <= 1"
              class="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50 flex items-center justify-center">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path>
              </svg>
            </button>
            
            <span class="w-12 text-center font-semibold">{{ quantity }}</span>
            
            <button
              (click)="increaseQuantity()"
              [disabled]="quantity >= product.stock"
              class="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50 flex items-center justify-center">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
              </svg>
            </button>
          </div>
        </div>

        <!-- Add to Cart Button -->
        <button
          [disabled]="product.stock === 0"
          (click)="addToCart()"
          class="w-full md:w-auto bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-8 rounded-lg transition-colors">
          <span *ngIf="product.stock > 0">Ajouter au panier</span>
          <span *ngIf="product.stock === 0">Rupture de stock</span>
        </button>

        <!-- Back Button -->
        <a routerLink="/products" 
           class="inline-flex items-center text-blue-600 hover:text-blue-700">
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
          </svg>
          Retour aux produits
        </a>
      </div>
    </div>

    <ng-template #loading>
      <div class="flex justify-center items-center h-64">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    </ng-template>
  `
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  quantity = 1;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.loadProduct(id);
    }
  }

  loadProduct(id: number): void {
    this.productService.getProduct(id).subscribe({
      next: (product) => {
        this.product = product;
      },
      error: (error) => {
        console.error('Error loading product:', error);
      }
    });
  }

  increaseQuantity(): void {
    if (this.product && this.quantity < this.product.stock) {
      this.quantity++;
    }
  }

  decreaseQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addToCart(): void {
    if (this.product) {
      this.cartService.addToCart(this.product, this.quantity);
      alert(`${this.quantity} ${this.product.name} ajouté(s) au panier !`);
    }
  }
}