import { Component, inject, input, OnInit, signal } from '@angular/core';
import { Product } from '@products/interfaces/product.interface';
import { ProductCarousel } from '@products/components/product-carousel/product-carousel';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '@utils/form-utils';
import { FormErrors } from '@dashboard/components/form-errors/form-errors';
import { ProductService } from '@products/services/product.service';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'product-details',
  imports: [ProductCarousel, ReactiveFormsModule, FormErrors],
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit {
  product = input.required<Product>();
  productService = inject(ProductService);
  router = inject(Router);
  wasSaved = signal(false);

  fb = inject(FormBuilder);

  productForm = this.fb.group({
    title: ['', Validators.required],
    description: ['', Validators.required],
    slug: ['', [Validators.required, Validators.pattern(FormUtils.slugPattern)]],
    price: [0, [Validators.required, Validators.min(0)]],
    stock: [0, [Validators.required, Validators.min(0)]],
    tags: [''],
    sizes: [['']],
    images: [[]],
    gender: ['men', [Validators.required, Validators.pattern(/men|women|kid|unisex/)]],
  });

  sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  ngOnInit(): void {
    this.setFormValue(this.product());
  }

  setFormValue(formLike: Partial<Product>) {
    this.productForm.reset(this.product() as any);
    this.productForm.patchValue({ tags: formLike.tags?.join(', ') });
  }

  onSizeClick(size: string) {
    const currenSize = this.productForm.value.sizes;
    if (currenSize?.includes(size)) {
      currenSize.splice(currenSize.indexOf(size), 1);
    } else {
      currenSize?.push(size);
    }
    this.productForm.patchValue({ sizes: currenSize });
  }

  async submit() {
    const isvalid = this.productForm.valid;
    this.productForm.markAllAsTouched();

    if (!isvalid) return;

    const formValue = this.productForm.value;

    const productLike: Partial<Product> = {
      ...(formValue as any),
      tags:
        formValue.tags
          ?.toLowerCase()
          ?.split(',')
          .map((tag) => tag.trim()) ?? [],
    };

    if (this.product().id == 'new') {
      const product = await firstValueFrom(this.productService.createProduct(productLike));

      this.router.navigate(['/admin/products', product.id]);
    } else {
      await firstValueFrom(this.productService.updateProduct(this.product().id, productLike));
    }
    this.wasSaved.set(true);
    setTimeout(() => {
      this.wasSaved.set(false);
    }, 3000);
  }
}
