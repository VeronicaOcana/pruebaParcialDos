// src/app/Views/lista-prestamos/lista-prestamos.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { IRegistros } from '../../Interface/iregistros.interface';
import { RegistrosService } from '../../service/registros.service';

@Component({
  selector: 'app-lista-registros',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './lista-registros.html',
  styleUrls: ['./lista-registros.css']
})
export class ListaRegistrosComponent implements OnInit {
  registros: IRegistros[] = [];
  loading = true;
  error: string | null = null;

  constructor(private registrosService: RegistrosService) {}

  ngOnInit() {
    this.cargarRegistros();
  }

  cargarRegistros() {
    this.loading = true;
    this.error = null;
    
    this.registrosService.getRegistros().subscribe({
      next: (data) => {
        this.registros = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar registros:', error);
        this.error = 'Error al cargar los registros. Por favor, intente nuevamente.';
        this.loading = false;
      }
    });
  }

  verDetalle(prestamo: IRegistros) {
    // Implementar lógica para ver detalle
    console.log('Ver detalle:', prestamo);
    alert(`Detalle del préstamo #${prestamo.registros_Id}`);
  }


  editarRegistro(prestamo: IRegistros) {
    // Implementar lógica para editar
    console.log('Editar registro:', prestamo);
    alert(`Editar préstamo #${prestamo.registros_Id}`);
  }

  eliminarRegistro(prestamo: IRegistros) {
    if (confirm(`¿Está seguro de eliminar el préstamo #${prestamo.registros_Id}?`)) {
      // Implementar lógica para eliminar
      console.log('Eliminar préstamo:', prestamo);
      alert(`Préstamo #${prestamo.registros_Id} eliminado`);
    }
  }
}