import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService, Product } from '../services/api.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './menu.html',
  styleUrls: ['./menu.css']
})
export class MenuComponent {
  products: Product[] = [];

  constructor(private api: ApiService) {
    this.products = this.api.getProducts();
  }

  addToCart(product: Product) {
    this.api.addToCart(product);
    alert(`${product.name} añadido al carrito 🍕`);
  }
}