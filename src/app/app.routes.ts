import { Routes } from '@angular/router';
import { notAutenticatedGuard } from './admin-dashboard/auth/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./admin-dashboard/auth/auth.route'),

    canMatch: [notAutenticatedGuard],
  },
  {
    path: 'admin',
    loadChildren: () => import('./panel-admin/admin-dashboard-routes'),
  },
  {
    path: '',
    loadChildren: () => import('./store-front/store-front.routes'),
  },
];
