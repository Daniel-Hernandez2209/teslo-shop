import { Component, inject } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ProductCard } from '@products/components/product-card/product-card';
import { ProductService } from '@products/services/product.service';
import { PaginationService } from '@shared/components/pagination/pagination.service';
import { map } from 'rxjs';
import { Pagination } from '@shared/components/pagination/pagination';

@Component({
  selector: 'app-gender-page',
  imports: [ProductCard, Pagination],
  templateUrl: './gender-page.html',
})
export class GenderPage {
  route = inject(ActivatedRoute);
  productService = inject(ProductService);
  paginationService = inject(PaginationService);

  gender = toSignal(this.route.paramMap.pipe(map((params) => params.get('gender'))));

  productsResource = rxResource({
    params: () => ({ gender: this.gender(), page: this.paginationService.currenPage() - 1 }),
    stream: ({ params }) => {
      return this.productService.getProducts({
        gender: params.gender || '',
        offset: params.page * 9,
      });
    },
  });
}
