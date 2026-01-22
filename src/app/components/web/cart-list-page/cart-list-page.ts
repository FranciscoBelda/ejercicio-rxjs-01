import {Component, inject, OnInit, signal, WritableSignal} from '@angular/core';
import {FakeProductService} from '../../../services/fake-product-service';
import {CartItem, FakeProduct} from '../../../common/interfaces';
import {CartService} from '../../../services/cart-service';
import {CurrencyPipe} from '@angular/common';

@Component({
  selector: 'app-cart-list-page',
  imports: [
    CurrencyPipe
  ],
  templateUrl: './cart-list-page.html',
  styleUrl: './cart-list-page.css',
})
export class CartListPage implements OnInit {
  private readonly cartService: CartService = inject(CartService);
  cartItems = this.cartService.cartItems;
  cartTotal = this.cartService.cartTotal;


  ngOnInit() {
  }

  plusItem(item: CartItem) {
    this.cartService.updateQuantity(item.id, item.quantity +1);
  }
  minusItem(item: CartItem) {
    this.cartService.updateQuantity(item.id, item.quantity -1);
  }
}
