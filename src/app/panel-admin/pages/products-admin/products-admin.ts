import { Component, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ProductTable } from '@products/components/product-table/product-table';
import { ProductService } from '@products/services/product.service';
import { PaginationService } from '@shared/components/pagination/pagination.service';
import { Pagination } from '@shared/components/pagination/pagination';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'products-admin',
  imports: [ProductTable, Pagination, RouterLink],
  templateUrl: './products-admin.html',
})
export class ProductsAdmin {
  productService = inject(ProductService);
  paginationService = inject(PaginationService);
  productsPerPage = signal(10);
  // currenPage = toSignal(
  //   this.activatedRoute.queryParamMap.pipe(
  //     map((params) => (params.get('page') ? +params.get('page')! : 1)),
  //     map((page) => (isNaN(page) ? 1 : page)),
  //   ),
  //   {
  //     initialValue: 1,
  //   },
  // );

  productsResource = rxResource({
    params: () => ({ page: this.paginationService.currenPage() - 1 }),
    stream: ({ params }) => {
      return this.productService.getProducts({
        offset: params.page * 9,
      });
    },
  });
}
