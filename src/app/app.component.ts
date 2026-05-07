import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { HttpClientModule } from '@angular/common/http';
import { ApiService, Product, CartItem } from './services/api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  
  currentPage: 'home' | 'menu' | 'cart' = 'home';

  
  allProducts: Product[] = [];
  featuredDishes: Product[] = [];
  popularDishes: Product[] = [];
  cartItems: CartItem[] = [];
  cartTotal = 0;
  
  
  showModal = false;
  newProduct: Product = {
    id: 0,
    name: '',
    price: 0,
    image: '',
    description: '',
    restaurant: ''
  };

  heroImage: string = 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80'; // Pizza flotando

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.loadProducts();
    this.subscribeToCart();
  }

  loadProducts() {
    this.allProducts = this.apiService.getProducts();
    this.featuredDishes = this.allProducts.slice(0, 4);
    this.popularDishes = this.allProducts.slice(0, 3);
  }

  subscribeToCart() {
    this.apiService.cart$.subscribe(cart => {
      this.cartItems = cart;
      this.cartTotal = this.apiService.getCartTotal();
    });
  }

  // 🧭 Navegación
  navigateTo(page: 'home' | 'menu' | 'cart') {
    this.currentPage = page;
    // Al navegar al menú, recargar la lista de productos
    if (page === 'menu') {
      this.loadProducts();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // 🛒 Acciones del carrito
  addToCart(product: Product) {
    this.apiService.addToCart(product);
    this.showNotification(`✓ ${product.name} agregado al carrito`);
  }

  updateQuantity(id: number, quantity: number) {
    this.apiService.updateQuantity(id, quantity);
  }

  removeFromCart(id: number) {
    this.apiService.removeFromCart(id);
  }

  clearCart() {
    if (confirm('¿Estás seguro de que quieres vaciar el carrito?')) {
      this.apiService.clearCart();
    }
  }

  checkout() {
    if (this.cartItems.length === 0) {
      alert('Tu carrito está vacío. Agrega algunos platillos primero.');
      return;
    }
    this.apiService.checkout();
    this.navigateTo('home');
  }

  // ✅ AGREGAR PRODUCTO (Modal)
  openAddProductModal() {
    // Resetear el formulario
    this.newProduct = { id: 0, name: '', price: 0, image: '', description: '', restaurant: '' };
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  saveProduct() {
    if (!this.newProduct.name || !this.newProduct.image || this.newProduct.price <= 0) {
      alert('Por favor, completa al menos el nombre, precio y URL de la imagen.');
      return;
    }
    this.apiService.addProductToMenu(this.newProduct);
    this.loadProducts(); // Recargar la lista para ver el nuevo producto
    this.closeModal();
    alert('✅ Producto añadido correctamente al menú.');
  }

  // 🔔 Notificación temporal
  private showNotification(message: string) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: #4CAF50;
      color: white;
      padding: 12px 20px;
      border-radius: 8px;
      z-index: 9999;
      font-family: 'Poppins', sans-serif;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 2000);
  }

  scrollTo(section: string) {
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
}