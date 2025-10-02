import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../../core/services/order.service';
import { Order } from '../../../core/models/order.model';

@Component({
  selector: 'app-order-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      <h1 class="text-3xl font-bold text-gray-900">Mes Commandes</h1>

      <div *ngIf="orders.length > 0; else noOrders" class="space-y-4">
        <div *ngFor="let order of orders" 
             class="bg-white rounded-lg shadow-md p-6">
          
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
            <div>
              <h3 class="text-lg font-semibold text-gray-900">
                Commande #{{ order.id }}
              </h3>
              <p class="text-sm text-gray-600">
                {{ order.created_at | date:'dd/MM/yyyy à HH:mm' }}
              </p>
            </div>
            
            <div class="mt-2 sm:mt-0">
              <span [ngClass]="{
                'bg-yellow-100 text-yellow-800': order.status === 'pending',
                'bg-blue-100 text-blue-800': order.status === 'processing',
                'bg-green-100 text-green-800': order.status === 'completed',
                'bg-red-100 text-red-800': order.status === 'cancelled'
              }" class="px-2 py-1 rounded-full text-xs font-medium">
                {{ getStatusLabel(order.status) }}
              </span>
            </div>
          </div>

          <div class="border-t pt-4">
            <div class="flex justify-between items-center">
              <div>
                <p class="text-sm text-gray-600">
                  {{ order.items.length }} article(s)
                </p>
                <p *ngIf="order.shipping_address" class="text-sm text-gray-600">
                  Livraison: {{ order.shipping_address }}
                </p>
              </div>
              <div class="text-right">
                <p class="text-lg font-bold text-gray-900">
                  {{ order.total_amount | currency:'EUR' }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ng-template #noOrders>
        <div class="text-center py-12">
          <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="M16 11V7a4 4 0 00-8 0v4M8 11v6h8v-6M8 11H6a2 2 0 00-2 2v6a2 2 0 002 2h12a2 2 0 002-2v-6a2 2 0 00-2-2h-2"></path>
          </svg>
          <h3 class="mt-2 text-sm font-medium text-gray-900">Aucune commande</h3>
          <p class="mt-1 text-sm text-gray-500">Vous n'avez pas encore passé de commande.</p>
          <div class="mt-6">
            <a routerLink="/products" 
               class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700">
              Découvrir nos produits
            </a>
          </div>
        </div>
      </ng-template>
    </div>
  `
})
export class OrderListComponent implements OnInit {
  orders: Order[] = [];
  loading = false;

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.loading = true;
    this.orderService.getOrders().subscribe({
      next: (orders) => {
        this.orders = orders.sort((a, b) => 
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading orders:', error);
        this.loading = false;
      }
    });
  }

  getStatusLabel(status: string): string {
    const labels: { [key: string]: string } = {
      'pending': 'En attente',
      'processing': 'En traitement',
      'completed': 'Terminée',
      'cancelled': 'Annulée'
    };
    return labels[status] || status;
  }
}