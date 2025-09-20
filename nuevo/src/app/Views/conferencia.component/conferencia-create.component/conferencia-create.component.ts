import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IConferencia } from '../../../Interface/iconferencia.interface';
import { ConferenciaService } from '../../../service/conferencia.service';

@Component({
  selector: 'app-conferencia-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './conferencia-create.component.html',
  styleUrl: './conferencia-create.component.css'
})
export class ConferenciaCreateComponent {
  // String temporal para el input de fecha
  fechaString: string = '';

 conferencia: IConferencia = {
  conferencia_Id: 0,
  nombre: '',
  fecha: new Date(),
  ubicacion: '',
  dscripcion: '' // ✅ nombre correcto
};


  constructor(
    private conferenciaService: ConferenciaService,
    private router: Router
  ) {}

  guardar() {
  this.conferencia.fecha = new Date(this.fechaString);
  this.conferenciaService.addConferencia(this.conferencia).subscribe(() => {
    this.router.navigate(['/conferencias']);
  });
}

}
