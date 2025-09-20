import { Routes } from '@angular/router';
import { App } from './app';
import { DashboardComponent } from './Views/dashboard.component/dashboard.component';
import { LoginComponent } from './Views/login.component/login.component';
import { ReportesComponent } from './Views/reportes.component/reportes.component';
import { ReportesRegistrosComponent } from './Views/reportes-registros.component/reportes-registros.component';

export const routes: Routes = [
  {
    path: '',
    component: LoginComponent,
    pathMatch: 'full',
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
  },
  {
    path: 'repo',
    component: ReportesComponent,
  },
  {
    path: 'asistentes',
    loadChildren: () => import('./Views/asistente.component/asistente.routes').then(m => m.AsistentesRoutes)
  },
  {
    path: 'conferencias',
    loadChildren: () => import('./Views/conferencia.component/conferencia.routes').then(m => m.ConferenciaRoutes)
  },
  {
    path: 'registros',
    loadChildren: () => import('./Views/registros.component/registros.routes').then(m => m.RegistrosRoutes)
  },
  { 
    path: 'reportes-registros', 
    component: ReportesRegistrosComponent 
  },

  { 
    path: '**', 
    redirectTo: 'dashboard' 
  }
];
