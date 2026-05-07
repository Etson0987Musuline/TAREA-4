import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService, CartItem } from '../services/api.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css']
})
export class CartComponent {
  cart: CartItem[] = [];
  total = 0;

  constructor(private api: ApiService) {
    this.api.cart$.subscribe(cart => {
      this.cart = cart;
      this.total = this.api.getCartTotal();
    });
  }

  updateQty(id: number, qty: number) { this.api.updateQuantity(id, qty); }
  remove(id: number) { this.api.removeFromCart(id); }
  clear() { this.api.clearCart(); }
  checkout() { this.api.checkout(); }
}