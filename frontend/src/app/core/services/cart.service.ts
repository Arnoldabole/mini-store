import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Cart, CartItem } from '../models/cart.model';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly STORAGE_KEY = 'mini_store_cart';
  private cartSubject = new BehaviorSubject<Cart>(this.loadCart());
  public cart$ = this.cartSubject.asObservable();

  constructor() {}

  addToCart(product: Product, quantity: number = 1): void {
    const currentCart = this.cartSubject.value;
    const existingItem = currentCart.items.find(item => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      const cartItem: CartItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity,
        image_url: product.image_url,
        stock: product.stock
      };
      currentCart.items.push(cartItem);
    }

    this.updateCart(currentCart);
  }

  removeFromCart(productId: number): void {
    const currentCart = this.cartSubject.value;
    currentCart.items = currentCart.items.filter(item => item.id !== productId);
    this.updateCart(currentCart);
  }

  updateQuantity(productId: number, quantity: number): void {
    const currentCart = this.cartSubject.value;
    const item = currentCart.items.find(item => item.id === productId);
    
    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(productId);
      } else {
        item.quantity = quantity;
        this.updateCart(currentCart);
      }
    }
  }

  clearCart(): void {
    const emptyCart: Cart = {
      items: [],
      total: 0,
      itemCount: 0
    };
    this.updateCart(emptyCart);
  }

  private updateCart(cart: Cart): void {
    cart.total = cart.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    cart.itemCount = cart.items.reduce((count, item) => count + item.quantity, 0);
    
    this.cartSubject.next(cart);
    this.saveCart(cart);
  }

  private loadCart(): Cart {
    const savedCart = localStorage.getItem(this.STORAGE_KEY);
    if (savedCart) {
      return JSON.parse(savedCart);
    }
    return { items: [], total: 0, itemCount: 0 };
  }

  private saveCart(cart: Cart): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(cart));
  }
}