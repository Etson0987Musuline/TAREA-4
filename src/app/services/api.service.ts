import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Product {
  id: number;
  name: string;
  price: number;
  discount_price?: number;
  image: string;
  restaurant?: string;
  description?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  // 🛒 Carrito persistente
  private cartSubject = new BehaviorSubject<CartItem[]>(this.loadCart());
  cart$ = this.cartSubject.asObservable();

  // 📦 Catálogo de productos (se guarda en localStorage)
  private products: Product[] = [];

  constructor() {
    // Cargar productos desde localStorage (si existen)
    const storedProducts = localStorage.getItem('menuProducts');
    if (storedProducts) {
      this.products = JSON.parse(storedProducts);
    } else {
      // Productos iniciales (con URLs de imágenes funcionales)
      this.products = [
        {
          id: 1,
          name: 'Penne Alla Vodka',
          price: 12.99,
          image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=400&q=80', // ✅ Nueva URL válida
          description: 'Pasta cremosa con salsa de vodka',
          restaurant: 'Italian Kitchen'
        },
        {
          id: 2,
          name: 'Asparagus Risotto',
          price: 14.99,
          discount_price: 11.99,
          image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80',
          description: 'Risotto con espárragos frescos',
          restaurant: 'Green Garden'
        },
        {
          id: 3,
          name: 'Istanbul Doner Kebab',
          price: 250.00,
          discount_price: 225.00,
          image: 'https://images.unsplash.com/photo-1504544750208-dc0358e63f7f?auto=format&fit=crop&w=400&q=80', // ✅ Kebab real
          description: 'Receta de especias y algo de...',
          restaurant: 'Uskudar Kebab'
        },
        {
          id: 4,
          name: 'Pasta Perfection',
          price: 99.00,
          discount_price: 89.00,
          image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=400&q=80',
          description: 'Pasta italiana con salsa de tomate',
          restaurant: 'Bella Napoli'
        }
      ];
      // Guardar productos iniciales en localStorage
      localStorage.setItem('menuProducts', JSON.stringify(this.products));
    }
  }

  // ========== PRODUCTOS ==========
  getProducts(): Product[] {
    return this.products;
  }

  // ✅ EL MÉTODO QUE TE FALTA: Agregar Producto
  addProductToMenu(newProduct: Product): void {
    const maxId = this.products.reduce((max, p) => p.id > max ? p.id : max, 0);
    newProduct.id = maxId + 1; // Auto-generar ID
    this.products.push(newProduct);
    // Guardar en localStorage para persistencia
    localStorage.setItem('menuProducts', JSON.stringify(this.products));
  }

  // ========== CARRITO ==========
  addToCart(product: Product) {
    const cart = this.cartSubject.value;
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    this.updateCart(cart);
  }

  removeFromCart(id: number) {
    const cart = this.cartSubject.value.filter(item => item.id !== id);
    this.updateCart(cart);
  }

  updateQuantity(id: number, quantity: number) {
    const cart = this.cartSubject.value;
    const item = cart.find(i => i.id === id);
    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(id);
      } else {
        item.quantity = quantity;
        this.updateCart(cart);
      }
    }
  }

  getCart(): CartItem[] {
    return this.cartSubject.value;
  }

  clearCart() {
    this.updateCart([]);
  }

  getCartTotal(): number {
    return this.cartSubject.value.reduce((acc, item) => acc + item.price * item.quantity, 0);
  }

  // ✅ Método checkout (que estaba faltando)
  checkout(): boolean {
    if (this.getCart().length === 0) {
      return false;
    }
    alert('🎉 ¡Gracias por tu pedido! Llegará en 30-45 minutos.');
    this.clearCart();
    return true;
  }

  private updateCart(cart: CartItem[]) {
    localStorage.setItem('cart', JSON.stringify(cart));
    this.cartSubject.next(cart);
  }

  private loadCart(): CartItem[] {
    const stored = localStorage.getItem('cart');
    return stored ? JSON.parse(stored) : [];
  }
}