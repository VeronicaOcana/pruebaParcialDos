import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IAsistente } from '../../Interface/iasistente.interface';
import { AsistenteService } from '../../service/asistente.service';

@Component({
  selector: 'app-asistente',
  standalone : true,
  imports: [CommonModule, RouterModule],
  templateUrl: './asistente.component.html',
  styleUrl: './asistente.component.css'
})
export class AsistenteComponent {
  asistentes: IAsistente[] = [];

  constructor(private asistenteService: AsistenteService, private router: Router) {}

  ngOnInit() {
    this.cargarAsistentes();
  }

  cargarAsistentes() {
    this.asistenteService.getAsistentes().subscribe(data => this.asistentes = data);
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar este registro?')) {
      this.asistenteService.deleteAsistente(id).subscribe(() => this.cargarAsistentes());
    }
  }

  editar(id: number) {
    this.router.navigate(['/asistentes/editar', id]);
  }
}
