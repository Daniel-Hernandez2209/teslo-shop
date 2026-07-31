import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product, ProductsResponse } from '@products/interfaces/product.interface';
import { Observable, of, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

const baseUrl = environment.baseUrl;

interface options {
  limit?: number;
  offset?: number;
  gender?: string;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private productCache = new Map<string, ProductsResponse>();
  private cacheProduct = new Map<string, Product>();

  getProducts(options: options): Observable<ProductsResponse> {
    const { limit = 9, offset = 0, gender = '' } = options;
    const key = `${limit}-${offset}-${gender}`;

    if (this.productCache.has(key)) {
      return of(this.productCache.get(key)!);
    }

    return this.http
      .get<ProductsResponse>(`/api/products`, {
        params: {
          limit,
          offset,
          gender,
        },
      })
      .pipe(tap((resp) => this.productCache.set(key, resp)))
      .pipe(tap((resp) => console.log(resp)));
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
}
