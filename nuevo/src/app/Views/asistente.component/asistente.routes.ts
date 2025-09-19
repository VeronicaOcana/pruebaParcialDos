import { Routes } from '@angular/router';
import { AsistenteComponent } from './asistente.component';
import { AsistenteCreateComponent } from './asistente-create.component/asistente-create.component';
import { AsistenteEditComponent } from './asistente-edit.component/asistente-edit.component';

export const AsistentesRoutes: Routes = [
  { path: '', component: AsistenteComponent },
  { path: 'crear', component: AsistenteCreateComponent },
    { path: 'editar/:id', component: AsistenteEditComponent },
];