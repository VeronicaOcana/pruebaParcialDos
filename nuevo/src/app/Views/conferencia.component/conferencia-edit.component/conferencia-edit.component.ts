import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IAsistente } from '../../../Interface/iasistente.interface';
import { AsistenteService } from '../../../service/asistente.service';
import { IConferencia } from '../../../Interface/iconferencia.interface';
import { ConferenciaService } from '../../../service/conferencia.service';

@Component({
  selector: 'app-conferencia-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './conferencia-edit.component.html',
  styleUrl: './conferencia-edit.component.css'
})
export class ConferenciaEditComponent {
  conferencia!: IConferencia;
  fechaString: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private conferenicaService: ConferenciaService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.conferenicaService.getConferencia(id).subscribe(data => this.conferencia = data);
  }

  actualizar() {
    this.conferencia.fecha = new Date(this.fechaString);
    this.conferenicaService.updateConferencia(this.conferencia.conferencia_Id, this.conferencia).subscribe(() => {
      this.router.navigate(['/conferencias']);
    });
  }

}
