import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { ProductService } from '../../../core/services/product.service';
import { CartService } from '../../../core/services/cart.service';
import { Product } from '../../../core/models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <h1 class="text-3xl font-bold text-gray-900">Nos Produits</h1>
        
        <div class="flex flex-col sm:flex-row gap-4">
          <!-- Search -->
          <input
            type="text"
            [(ngModel)]="searchQuery"
            (ngModelChange)="onSearch()"
            placeholder="Rechercher un produit..."
            class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
          
          <!-- Category Filter -->
          <select
            [(ngModel)]="selectedCategory"
            (ngModelChange)="onCategoryChange()"
            class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">Toutes les catégories</option>
            <option value="electronics">Électronique</option>
            <option value="clothing">Vêtements</option>
            <option value="books">Livres</option>
            <option value="home">Maison</option>
          </select>
        </div>
      </div>

      <!-- Products Grid -->
      <div *ngIf="products.length > 0; else noProducts" 
           class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <div *ngFor="let product of products" 
             class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          
          <!-- Product Image -->
          <div class="h-48 bg-gray-200 flex items-center justify-center">
            <img *ngIf="product.image_url; else placeholderImage" 
                 [src]="product.image_url" 
                 [alt]="product.name"
                 class="w-full h-full object-cover">
            <ng-template #placeholderImage>
              <svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
              </svg>
            </ng-template>
          </div>

          <!-- Product Info -->
          <div class="p-4">
            <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ product.name }}</h3>
            <p class="text-gray-600 text-sm mb-2 line-clamp-2">{{ product.description }}</p>
            <div class="flex items-center justify-between mb-3">
              <span class="text-2xl font-bold text-blue-600">{{ product.price | currency:'FCFA' }}</span>
              <span class="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">{{ product.category }}</span>
            </div>
            
            <!-- Stock Info -->
            <div class="mb-3">
              <span *ngIf="product.stock > 0" class="text-green-600 text-sm">
                En stock ({{ product.stock }})
              </span>
              <span *ngIf="product.stock === 0" class="text-red-600 text-sm">
                Rupture de stock
              </span>
            </div>

            <!-- Actions -->
            <div class="flex space-x-2">
              <button
                [disabled]="product.stock === 0"
                (click)="addToCart(product)"
                class="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-2 px-4 rounded-lg transition-colors">
                Ajouter au panier
              </button>
              <button
                (click)="viewProduct(product.id)"
                class="bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg transition-colors">
                Voir
              </button>
            </div>
          </div>
        </div>
      </div>

      <ng-template #noProducts>
        <div class="text-center py-12">
          <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.034 0-3.935.761-5.344 2.013M15 6.75a3 3 0 11-6 0 3 3 0 016 0z"></path>
          </svg>
          <h3 class="mt-2 text-sm font-medium text-gray-900">Aucun produit trouvé</h3>
          <p class="mt-1 text-sm text-gray-500">Essayez de modifier vos critères de recherche.</p>
        </div>
      </ng-template>
    </div>
  `
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  searchQuery = '';
  selectedCategory = '';
  loading = false;

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    const filters = {
      search: this.searchQuery || undefined,
      category: this.selectedCategory || undefined,
      limit: 50
    };

    this.productService.getProducts(filters).subscribe({
      next: (products) => {
        this.products = products;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.loading = false;
      }
    });
  }

  onSearch(): void {
    this.loadProducts();
  }

  onCategoryChange(): void {
    this.loadProducts();
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product, 1);
  }

  viewProduct(id: number): void {
    // Navigate to product detail
    console.log('View product:', id);
  }
}