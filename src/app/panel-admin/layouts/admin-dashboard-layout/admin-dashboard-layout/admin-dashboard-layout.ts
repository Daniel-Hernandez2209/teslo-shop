import { Component, computed, inject } from '@angular/core';
import { AuthService } from '../../../../admin-dashboard/auth/services/auth.service';
import { RouterLink, RouterOutlet } from '@angular/router';
import { ProductsAdmin } from '@dashboard/pages/products-admin/products-admin';

@Component({
  selector: 'app-admin-dashboard-layout',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './admin-dashboard-layout.html',
})
export class AdminDashboardLayout {
  authService = inject(AuthService);

  user = computed(() => this.authService.user());
}
