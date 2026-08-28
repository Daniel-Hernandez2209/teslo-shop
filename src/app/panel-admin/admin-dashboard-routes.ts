import { Routes } from '@angular/router';
import { AdminDashboardLayout } from './layouts/admin-dashboard-layout/admin-dashboard-layout/admin-dashboard-layout';
import { ProductAdmin } from './pages/product-admin/product-admin';
import { ProductsAdmin } from './pages/products-admin/products-admin';

export const adminDashboard: Routes = [
  {
    path: '',
    component: AdminDashboardLayout,
    children: [
      {
        path: 'products',
        component: ProductsAdmin,
      },
      {
        path: 'product/:id',
        component: ProductAdmin,
      },
      {
        path: '**',
        redirectTo: 'products',
      },
    ],
  },
];

export default adminDashboard;
