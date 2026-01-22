import { Routes } from '@angular/router';
import {FakeProductListPage} from './components/web/fake-product-list-page/fake-product-list-page';
import {FakeProductDetailPage} from './components/web/fake-product-detail-page/fake-product-detail-page';
import {CartListPage} from './components/web/cart-list-page/cart-list-page';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'product/list',
    pathMatch: 'full'
  },
  {
    path: 'product/list',
    component: FakeProductListPage
  },
  {
    path: 'product/edit/:id',
    component: FakeProductDetailPage
  },
  {
    path: 'product/add',
    component: FakeProductDetailPage
  },
  {
    path: 'cart',
    component: CartListPage
  },
  {
    path: '**',
    redirectTo: 'product/list',
    pathMatch: 'full'
  }
];
