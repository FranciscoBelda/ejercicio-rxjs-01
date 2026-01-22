import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {FakeProduct} from '../common/interfaces';

@Injectable({
  providedIn: 'root',
})
export class FakeProductService {
  private readonly httpClient: HttpClient = inject(HttpClient);
  private readonly urlBase = 'https://fakestoreapi.com/products/';

  getProducts():Observable<FakeProduct[]>{
    return this.httpClient.get<FakeProduct[]>(this.urlBase)
  }
  getProduct(id: number):Observable<FakeProduct>{
    return this.httpClient.get<FakeProduct>(this.urlBase + id)
  }

  postProduct(fakeProduct: FakeProduct): Observable<FakeProduct>{
    return this.httpClient.post<FakeProduct>(this.urlBase, fakeProduct);
  }

  putProduct(fakeProduct: FakeProduct): Observable<FakeProduct>{
    return this.httpClient.put<FakeProduct>(this.urlBase + fakeProduct.id, fakeProduct);
  }

  deleteProduct(id: number): Observable<FakeProduct>{
    return this.httpClient.delete<FakeProduct>(this.urlBase + id);
  }
}
