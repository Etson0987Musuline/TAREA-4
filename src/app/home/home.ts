import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService, Product } from '../services/api.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  featuredDishes: Product[] = [];
  popularDishes: Product[] = [];

  constructor(private api: ApiService) {
    const all = this.api.getProducts();
    this.featuredDishes = all.slice(0, 4);
    this.popularDishes = all.slice(0, 3);
  }

  addToCart(product: Product) {
    this.api.addToCart(product);
    alert(`${product.name} añadido al carrito 🍕`);
  }
}