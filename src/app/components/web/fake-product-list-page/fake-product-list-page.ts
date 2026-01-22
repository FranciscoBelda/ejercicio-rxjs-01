import {Component, inject, OnInit, signal, WritableSignal} from '@angular/core';
import {FakeProductService} from '../../../services/fake-product-service';
import {FakeProduct} from '../../../common/interfaces';
import {CartService} from '../../../services/cart-service';
import {CurrencyPipe} from '@angular/common';
import {RouterLink} from '@angular/router';
import {Loading} from '../../common/loading/loading';

@Component({
  selector: 'app-fake-product-list-page',
  imports: [
    CurrencyPipe,
    RouterLink,
    Loading
  ],
  templateUrl: './fake-product-list-page.html',
  styleUrl: './fake-product-list-page.css',
})
export class FakeProductListPage implements OnInit {
  private readonly productService: FakeProductService = inject(FakeProductService);
  private readonly cartService: CartService = inject(CartService);
  productList: WritableSignal<FakeProduct[]> = signal<FakeProduct[]>([]);
  loaded: boolean = false;

  ngOnInit() {
    this.loadProducts();
  }

  private loadProducts() {
    this.productService.getProducts().subscribe(
      {
        next: products => {
          this.productList.set(products);
          this.loaded = true;
        },
        error: error => {
          console.error(error);
        }
      }
    )
  }

  deleteProduct(id: number) {
    this.productService.deleteProduct(id).subscribe(
      {
        next: product => {
          console.log(product);
        },
        error: error => {
          console.error(error);
        }
      }
    )
  }

  addToCart(product: FakeProduct) {
    this.cartService.addToCart(product);
  }
}
