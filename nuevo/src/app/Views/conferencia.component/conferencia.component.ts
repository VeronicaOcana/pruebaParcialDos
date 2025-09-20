import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IConferencia } from '../../Interface/iconferencia.interface';
import { ConferenciaService } from '../../service/conferencia.service';

@Component({
  selector: 'app-conferencia',
  standalone : true,
  imports: [CommonModule, RouterModule],
  templateUrl: './conferencia.component.html',
  styleUrl: './conferencia.component.css'
})
export class ConferenciaComponent {
  conferencias: IConferencia[] = [];

  constructor(private conferenciaService: ConferenciaService, private router: Router) {}

  ngOnInit() {
    this.cargarConferencias();
  }

  cargarConferencias() {
    this.conferenciaService.getConferencias().subscribe(data => this.conferencias = data);
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar este registro?')) {
      this.conferenciaService.deleteConferencia(id).subscribe(() => this.cargarConferencias());
    }
  }

  editar(id: number) {
    this.router.navigate(['/conferencias/editar', id]);
  }
}
