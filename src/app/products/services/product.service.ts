import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ProductsResponse } from '@products/interfaces/product.interface';
import { Observable, tap } from 'rxjs';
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

  getProducts(options: options): Observable<ProductsResponse> {
    const { limit = 9, offset = 0, gender = '' } = options;

    return this.http
      .get<ProductsResponse>(`/api/products`, {
        params: {
          limit,
          offset,
          gender,
        },
      })
      .pipe(tap((response) => console.log(response)));
  }

  getProductByIdSlug(IdSlug: string): Observable<ProductsResponse> {
    return this.http
      .get<ProductsResponse>(`/api/products/${IdSlug}`)
      .pipe(tap((response) => console.log(response, 'getProductByIdSlug')));
  }
}
