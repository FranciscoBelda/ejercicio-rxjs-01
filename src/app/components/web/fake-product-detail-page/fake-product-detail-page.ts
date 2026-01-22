import {Component, inject, Input, OnInit, signal, WritableSignal} from '@angular/core';
import {FakeProduct, Rating} from '../../../common/interfaces';
import {FakeProductService} from '../../../services/fake-product-service';
import {Loading} from '../../common/loading/loading';
import {CurrencyPipe} from '@angular/common';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {FormValidators} from '../../../validators/FormValidators';

@Component({
  selector: 'app-fake-product-detail-page',
  imports: [
    Loading,
    CurrencyPipe,
    ReactiveFormsModule
  ],
  templateUrl: './fake-product-detail-page.html',
  styleUrl: './fake-product-detail-page.css',
})
export class FakeProductDetailPage implements OnInit {
  @Input('id') idProduct!: number;
  private readonly productService: FakeProductService = inject(FakeProductService);
  loaded: boolean = false;
  private readonly formBuilder: FormBuilder = inject(FormBuilder);
  private readonly router: Router = inject(Router);

  productForm: FormGroup = this.formBuilder.group({
    id: [0],
    title: ['', [Validators.required, Validators.minLength(5), FormValidators.notOnlyWhiteSpace]],
    price: ['',[Validators.required, Validators.min(1)]],
    description: ['', [Validators.required, Validators.minLength(10)]],
    category: ['',[Validators.required, Validators.minLength(3), FormValidators.notOnlyWhiteSpace]],
    image: ['', [Validators.required, FormValidators.allowedExtension(new RegExp(/.png|.jpg|.jpeg/))]],
    rating: this.formBuilder.group({
      rate: [0],
      count: [1]
    })
  });

  // GETTERS
  get id(): any{
    return this.productForm.get('id');
  }
  get title(): any{
    return this.productForm.get('title');
  }
  get price(): any{
    return this.productForm.get('price');
  }
  get description(): any{
    return this.productForm.get('description');
  }
  get category(): any{
    return this.productForm.get('category');
  }
  get image(): any{
    return this.productForm.get('image');
  }
  get rate(): any{
    return this.productForm.get('rating.rate');
  }
  get count(): any{
    return this.productForm.get('rating.count');
  }

  // TODO LIST
  // OK 1. Diferenciar Add de Edit
  // OK 2. Crear el FormGroup y sus getters
  // OK 3. Funciones de AddProduct y UpdateProduct
  // OK 4. Form HTML
  // 5. Validators
  // 6. CustomValidator
  // 7. Validator HTML

  ngOnInit() {
    if (this.idProduct){
      this.loadProduct();
    }else {
      this.productForm.reset();
      this.loaded = true;

    }
  }

  private loadProduct() {
    this.productService.getProduct(this.idProduct).subscribe(
      {
        next: product => {
          this.productForm.setValue(product);
          this.loaded = true;
        },
        error: error => {
          console.error(error);
        }
      }
    )
  }

  addProduct(){
    if (this.productForm.invalid){
      this.productForm.markAllAsTouched();
      return;
    }

    this.productService.postProduct(this.productForm.getRawValue()).subscribe(
      {
        next: product => {
          console.log('Product added: ', product);
          alert('Producto añadido: '+product.title);
          this.router.navigateByUrl('/products/list')
        },
        error: error => {
          console.error(error);
        }
      }
    )
  }

  updateProduct(){
    if (this.productForm.invalid){
      this.productForm.markAllAsTouched();
      return;
    }

    this.productService.putProduct(this.productForm.getRawValue()).subscribe(
      {
        next: product => {
          console.log('Product updated: ', product);
          alert('Product updated: '+product.title);
          this.router.navigateByUrl('/products/list')
        },
        error: error => {
          console.error(error);
        }
      }
    )
  }
}
