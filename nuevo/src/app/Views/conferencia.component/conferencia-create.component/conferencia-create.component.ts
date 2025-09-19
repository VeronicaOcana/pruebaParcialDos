import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IConferencia } from '../../../Interface/iconferencia.interface';


@Component({
  selector: 'app-conferencia-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './conferencia-create.component.html',
  styleUrl: './conferencia-create.component.css'
})
export class ConferenciaCreateComponent {
  asistente: IConferencia = {
    conferencia_Id: 0,
    nombre: '',
    fecha: '',
    ubicacion: '',
    descripcion: ''
  };

  constructor(private asistenteService: AsistenteService, private router: Router) {}

  guardar() {
    this.asistenteService.addAsistente(this.asistente).subscribe(() => {
      this.router.navigate(['/asistentes']);
    });
  }

}
