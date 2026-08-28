import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Gender, Product, ProductsResponse } from '@products/interfaces/product.interface';
import { Observable, of, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { User } from '../../admin-dashboard/auth/interfaces/user.interface';
import { Router } from '@angular/router';

const baseUrl = environment.baseUrl;

interface options {
  limit?: number;
  offset?: number;
  gender?: string;
}

const emptyproduct: Product = {
  id: 'new',
  title: '',
  price: 0,
  description: '',
  slug: '',
  stock: 0,
  sizes: [],
  gender: Gender.Kid,
  tags: [],
  images: [],
  user: {} as User,
};

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private productCache = new Map<string, ProductsResponse>();
  private cacheProduct = new Map<string, Product>();
  router = inject(Router);

  getProducts(options: options): Observable<ProductsResponse> {
    const { limit = 9, offset = 0, gender = '' } = options;
    const key = `${limit}-${offset}-${gender}`;

    if (this.productCache.has(key)) {
      return of(this.productCache.get(key)!);
    }
    const params: any = { limit, offset };
    if (gender) {
      params.gender = gender;
    }

    return this.http
      .get<ProductsResponse>(`/api/products`, { params })
      .pipe(tap((resp) => this.productCache.set(key, resp)));
  }

  getProductByIdSlug(IdSlug: string): Observable<Product> {
    if (this.cacheProduct.has(IdSlug)) {
      return of(this.cacheProduct.get(IdSlug)!);
    }

    return this.http
      .get<Product>(`/api/products/${IdSlug}`)
      .pipe(tap((resp) => this.cacheProduct.set(IdSlug, resp)))
      .pipe(tap((resp) => console.log(resp)));
  }
  getProductById(Id: string): Observable<Product> {
    if (Id == 'new') {
      return of(emptyproduct);
    }

    if (this.cacheProduct.has(Id)) {
      return of(this.cacheProduct.get(Id)!);
    }

    return this.http
      .get<Product>(`/api/products/${Id}`)
      .pipe(tap((resp) => this.cacheProduct.set(Id, resp)))
      .pipe(tap((resp) => console.log(resp)));
  }

  updateProduct(id: string, productLike: Partial<Product>): Observable<Product> {
    return this.http
      .patch<Product>(`/api/products/${id}`, productLike)
      .pipe(tap((product) => this.updateProductCache(product)));
  }

  updateProductCache(product: Product) {
    const productId = product.id;
    this.cacheProduct.set(productId, product);

    this.productCache.forEach((productResponse) => {
      productResponse.products = productResponse.products.map((currentProduct) => {
        return currentProduct.id == productId ? product : currentProduct;
      });
    });
  }

  createProduct(productLike: Partial<Product>): Observable<Product> {
    return this.http
      .post<Product>(`/api/products`, productLike)
      .pipe(tap((product) => this.updateProductCache(product)));
  }
}
