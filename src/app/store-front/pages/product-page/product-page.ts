import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ProductService } from '@products/services/product.service';

@Component({
  selector: 'app-product-page',
  imports: [],
  templateUrl: './product-page.html',
})
export class ProductPage {
  productService = inject(ProductService);
  http = inject(HttpClient);

  idSlug = rxResource({
    stream: () =>
      this.productService.getProductByIdSlug(
        this.http.get<string>('/api/products/:idSlug') as unknown as string,
      ),
  });
}
