import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IAsistente } from '../../Interface/iasistente.interface';
import { IConferencia } from '../../Interface/iconferencia.interface';
import { AsistenteService } from '../../service/asistente.service';
import { ConferenciaService } from '../../service/conferencia.service';
import { RegistrosService } from '../../service/registros.service';
import { IRegistros } from '../../Interface/iregistros.interface';


@Component({
  selector: 'app-registros',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './registros.component.html',
  styleUrls: ['./registros.component.css']
})
export class RegistrosComponent {
  registroForm: FormGroup;
  asistentes: IAsistente[] = [];
  conferencias: IConferencia[] = [];

  constructor(
    private fb: FormBuilder,
    private registrosService: RegistrosService,
    private asistenteService: AsistenteService,
    private conferenciaService: ConferenciaService,
    private router: Router
  ) {
    // Inicializar el formulario
    this.registroForm = this.fb.group({
      asistente_Id: ['', Validators.required],
      conferencia_Id: ['', Validators.required],
    });

    // Cargar datos para los selects
    this.loadAsistentes();
    this.loadConferencias();
  }

  loadAsistentes() {
    this.asistenteService.getAsistentes().subscribe({
      next: (data: IAsistente[]) => {
        this.asistentes = data;
      },
      error: err => {
        console.error('Error al cargar asistentes:', err);
      }
    });
  }

  loadConferencias() {
    this.conferenciaService.getConferencias().subscribe({
      next: (data: IConferencia[]) => {
        this.conferencias = data;
      },
      error: err => {
        console.error('Error al cargar registros:', err);
      }
    });
  }

  guardarRegistros() {
    if (this.registroForm.valid) {
      const nuevoRegistro: IRegistros = this.registroForm.value;

      this.registrosService.createRegistro(nuevoRegistro).subscribe({
        next: res => {
          alert('✅ Préstamo guardado correctamente');
          this.registroForm.reset();
          this.router.navigate(['/registros']);
        },
        error: err => {
          console.error('Error al guardar registros:', err);
          alert('❌ Error al guardar el préstamo');
        }
      });
    } else {
      alert('⚠️ Por favor completa todos los campos del formulario');
    }
  }
}
