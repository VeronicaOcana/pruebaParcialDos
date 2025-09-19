import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IAsistente } from '../../../Interface/iasistente.interface';
import { AsistenteService } from '../../../service/asistente.service';


@Component({
  selector: 'app-asistente-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './asistente-create.component.html',
  styleUrl: './asistente-create.component.css'
})
export class AsistenteCreateComponent {
  asistente: IAsistente = {
    asistente_Id: 0,
    nombre: '',
    apellido: '',
    email: '',
    telefono: ''
  };

  constructor(private asistenteService: AsistenteService, private router: Router) {}

  guardar() {
    this.asistenteService.addAsistente(this.asistente).subscribe(() => {
      this.router.navigate(['/asistentes']);
    });
  }

}
