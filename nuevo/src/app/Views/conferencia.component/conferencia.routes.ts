import { Routes } from '@angular/router';
import { ConferenciaComponent } from './conferencia.component';
import { ConferenciaCreateComponent } from './conferencia-create.component/conferencia-create.component';
import { ConferenciaEditComponent } from './conferencia-edit.component/conferencia-edit.component';

export const ConferenciaRoutes: Routes = [
  { path: '', component: ConferenciaComponent },
  { path: 'crear', component: ConferenciaCreateComponent },
  { path: 'editar/:id', component: ConferenciaEditComponent },
];