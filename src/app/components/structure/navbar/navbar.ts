import {Component, inject, OnInit} from '@angular/core';
import {RouterLink} from '@angular/router';
import {CartService} from '../../../services/cart-service';
import {CurrencyPipe} from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [
    RouterLink,
    CurrencyPipe
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar{
  cartItems: number = 0;
  private readonly cartService: CartService = inject(CartService);
  cartTotalItems = this.cartService.cartTotalItems;
  cartTotalPrice = this.cartService.cartTotal;

}
