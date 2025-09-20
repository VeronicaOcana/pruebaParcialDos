import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IRegistros } from '../../Interface/iregistros.interface';
import { ReporteRegistrosService } from '../../service/reporte-registros.service';
import { PdfService } from '../../service/pdf.service';

@Component({
  selector: 'app-reportes-registros',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reportes-registros.component.html',
  styleUrls: ['./reportes-registros.component.css']
})
export class ReportesRegistrosComponent implements OnInit {
  registros: IRegistros[] = [];
  cargando = false;
  error: string | null = null;

  constructor(
    private reporteRegistrosService: ReporteRegistrosService,
    private pdfService: PdfService
  ) {}

  ngOnInit(): void {
    this.cargarRegistros();
  }

  cargarRegistros() {
    this.cargando = true;
    this.error = null;

    this.reporteRegistrosService.todos().subscribe({
      next: (data) => {
        this.registros = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al cargar registros:', err);
        this.error = 'No se pudieron cargar los registros.';
        this.cargando = false;
      }
    });
  }

  async exportarPDF() {
    if (!this.registros.length) {
      alert('No hay registros para exportar');
      return;
    }
    this.cargando = true;

    try {
      // Aquí asumo que pdfService tiene un método para generar PDF de registros
      const blob = await this.pdfService.generarRegistrosPDF(this.registros);
this.pdfService.descargarBlob(blob, 'reporte_registros.pdf');

    } catch (error) {
      console.error('Error generando PDF:', error);
      alert('Error al generar el PDF');
    } finally {
      this.cargando = false;
    }
  }
}
