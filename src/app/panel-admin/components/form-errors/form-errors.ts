import { Component, input } from '@angular/core';
import { AbstractControl, ValidationErrors } from '@angular/forms';
import { FormUtils } from '@utils/form-utils';

@Component({
  selector: 'form-errors',
  imports: [],
  templateUrl: './form-errors.html',
})
export class FormErrors {
  control = input.required<AbstractControl>();
  get messageError() {
    const control = this.control();
    if (!control) return null;
    const errors: ValidationErrors = control.errors || {};

    return this.control().touched && Object.keys(errors).length > 0
      ? FormUtils.getTextError(errors)
      : null;
  }
}
