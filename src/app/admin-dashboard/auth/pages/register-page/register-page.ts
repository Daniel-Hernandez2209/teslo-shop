import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'register-page',
  imports: [ReactiveFormsModule],
  templateUrl: './register-page.html',
})
export class RegisterPage {
  fb = inject(FormBuilder);
  router = inject(Router);
  authService = inject(AuthService);
  hasError = signal(false);

  formRegister = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(20)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(20)]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  onSubmit() {
    if (this.formRegister.invalid) {
      this.hasError.set(true);
      setTimeout(() => this.hasError.set(false), 3000);
      return;
    }

    const { fullName = '', email = '', password = '' } = this.formRegister.value;
    this.authService.register(fullName!, email!, password!).subscribe((isAuthenticated) => {
      if (isAuthenticated) {
        this.router.navigateByUrl('/');
        return;
      }
      this.hasError.set(true);
      setTimeout(() => this.hasError.set(false), 3000);
    });
  }

  errorMessage(field: string): string {
    if (this.formRegister.get(field)?.hasError('required')) {
      return 'This field is required';
    }
    if (this.formRegister.get(field)?.hasError('minlength')) {
      return 'This field is too short';
    }
    if (this.formRegister.get(field)?.hasError('maxlength')) {
      return 'This field is too long';
    }
    if (this.formRegister.get(field)?.hasError('email')) {
      return 'Please enter a valid email address';
    }
    return '';
  }
}
