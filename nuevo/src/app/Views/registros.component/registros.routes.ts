import { Routes } from '@angular/router';

export const RegistrosRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('../lista-registros/lista-registros').then(m => m.ListaRegistrosComponent)
  },
  {
    path: 'lista',
    loadComponent: () => import('../lista-registros/lista-registros').then(m => m.ListaRegistrosComponent)
  },
  {
    path: 'nuevo',
    loadComponent: () => import('./registros.component').then(m => m.RegistrosComponent)
  },
  {
    path: 'editar/:id',
    loadComponent: () => import('./registros.component').then(m => m.RegistrosComponent)
  }
];
