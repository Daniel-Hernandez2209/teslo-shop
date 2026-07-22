import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'productImagePipe',
})
export class ProductImagePipe implements PipeTransform {
  transform(value: string | string[]): any {
    if (Array.isArray(value) && value.length > 0) {
      return value[0];
    }
    if (typeof value == 'string') {
      return value;
    } else {
      console.log('No image found');
      return './assets/fonts/no-image/no-image.jpg';
    }
  }
}
