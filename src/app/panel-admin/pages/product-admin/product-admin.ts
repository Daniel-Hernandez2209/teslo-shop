import { Component, effect, inject } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductTable } from '@products/components/product-table/product-table';
import { ProductService } from '@products/services/product.service';
import { PaginationService } from '@shared/components/pagination/pagination.service';
import { map } from 'rxjs';
import { ProductDetails } from './product-details/product-details';

@Component({
  selector: 'app-product-admin',
  imports: [ProductDetails],
  templateUrl: './product-admin.html',
})
export class ProductAdmin {
  router = inject(Router);
  activatedRoute = inject(ActivatedRoute);
  productService = inject(ProductService);

  productId = toSignal(this.activatedRoute.params.pipe(map((params) => params['id'])));
  productResource = rxResource({
    params: () => ({ id: this.productId() }),
    stream: ({ params }) => {
      return this.productService.getProductById(params.id);
    },
  });

  redirect = effect(() => {
    if (this.productResource.error()) {
      this.router.navigate(['/admin/products']);
    }
  });
}
