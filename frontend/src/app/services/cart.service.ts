import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Event } from './event.service';

export interface CartItem {
  event: Event;
  quantity: number;
  price: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);
  public cartItems$: Observable<CartItem[]> = this.cartItemsSubject.asObservable();
  private readonly STORAGE_KEY = 'event_platform_cart';

  constructor() {
    this.loadCartFromStorage();
  }

  /**
   * Charger le panier depuis le localStorage
   */
  private loadCartFromStorage(): void {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored) {
      try {
        const items = JSON.parse(stored);
        this.cartItemsSubject.next(items);
      } catch (e) {
        console.error('Error loading cart from storage', e);
        this.cartItemsSubject.next([]);
      }
    }
  }

  /**
   * Sauvegarder le panier dans le localStorage
   */
  private saveCartToStorage(items: CartItem[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(items));
  }

  /**
   * Ajouter un événement au panier
   */
  addToCart(event: Event, quantity: number = 1): boolean {
    if (quantity < 1 || quantity > 4) {
      return false;
    }

    if (!event.availableTickets || event.availableTickets < quantity) {
      return false;
    }

    const currentItems = this.cartItemsSubject.value;
    const existingItemIndex = currentItems.findIndex(item => item.event.id === event.id);

    let updatedItems: CartItem[];

    if (existingItemIndex >= 0) {
      // Mettre à jour la quantité si l'item existe déjà
      const existingItem = currentItems[existingItemIndex];
      const newQuantity = existingItem.quantity + quantity;
      
      if (newQuantity > 4) {
        return false; // Limite de 4 tickets par événement
      }

      updatedItems = [...currentItems];
      updatedItems[existingItemIndex] = {
        ...existingItem,
        quantity: newQuantity,
        price: event.price * newQuantity
      };
    } else {
      // Ajouter un nouvel item
      updatedItems = [
        ...currentItems,
        {
          event,
          quantity,
          price: event.price * quantity
        }
      ];
    }

    this.cartItemsSubject.next(updatedItems);
    this.saveCartToStorage(updatedItems);
    return true;
  }

  /**
   * Retirer un événement du panier
   */
  removeFromCart(eventId: number): void {
    const currentItems = this.cartItemsSubject.value;
    const updatedItems = currentItems.filter(item => item.event.id !== eventId);
    this.cartItemsSubject.next(updatedItems);
    this.saveCartToStorage(updatedItems);
  }

  /**
   * Mettre à jour la quantité d'un item
   */
  updateQuantity(eventId: number, quantity: number): boolean {
    if (quantity < 1 || quantity > 4) {
      return false;
    }

    const currentItems = this.cartItemsSubject.value;
    const itemIndex = currentItems.findIndex(item => item.event.id === eventId);

    if (itemIndex >= 0) {
      const item = currentItems[itemIndex];
      if (item.event.availableTickets && item.event.availableTickets < quantity) {
        return false;
      }

      const updatedItems = [...currentItems];
      updatedItems[itemIndex] = {
        ...item,
        quantity,
        price: item.event.price * quantity
      };

      this.cartItemsSubject.next(updatedItems);
      this.saveCartToStorage(updatedItems);
      return true;
    }

    return false;
  }

  /**
   * Vider le panier
   */
  clearCart(): void {
    this.cartItemsSubject.next([]);
    localStorage.removeItem(this.STORAGE_KEY);
  }

  /**
   * Obtenir tous les items du panier
   */
  getCartItems(): CartItem[] {
    return this.cartItemsSubject.value;
  }

  /**
   * Obtenir le nombre total d'items dans le panier
   */
  getTotalItems(): number {
    return this.cartItemsSubject.value.reduce((total, item) => total + item.quantity, 0);
  }

  /**
   * Obtenir le total du panier
   */
  getTotalPrice(): number {
    return this.cartItemsSubject.value.reduce((total, item) => total + item.price, 0);
  }

  /**
   * Vérifier si le panier est vide
   */
  isEmpty(): boolean {
    return this.cartItemsSubject.value.length === 0;
  }
}

