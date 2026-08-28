import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '@products/interfaces/product.interface';
import { ProductImagePipe } from '@products/pipes/product-image.pipe';
import { environment } from '../../../../environments/environment.development';

@Component({
  selector: 'product-table',
  imports: [RouterLink, ProductImagePipe, CurrencyPipe],
  templateUrl: './product-table.html',
})
export class ProductTable {
  products = input.required<Product[]>();
  urlViewImages(product: Product): string {
    return `${environment.baseUrl}api/files/product/${product.images[0]}`;
  }
}
