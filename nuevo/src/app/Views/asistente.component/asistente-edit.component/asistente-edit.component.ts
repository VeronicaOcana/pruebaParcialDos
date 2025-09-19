import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IAsistente } from '../../../Interface/iasistente.interface';
import { AsistenteService } from '../../../service/asistente.service';

@Component({
  selector: 'app-libros-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './asistente-edit.component.html',
  styleUrl: './asistente-edit.component.css'
})
export class AsistenteEditComponent {
  asistente!: IAsistente;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private asistenteService: AsistenteService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.asistenteService.getAsistente(id).subscribe(data => this.asistente = data);
  }

  actualizar() {
    this.asistenteService.updateAsistente(this.asistente.asistente_Id, this.asistente).subscribe(() => {
      this.router.navigate(['/asistentes']);
    });
  }

}
