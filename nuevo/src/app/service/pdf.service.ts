import { Injectable } from '@angular/core';
import jsPDF from 'jspdf';
import autoTable, { RowInput } from 'jspdf-autotable';
import { IRegistros } from '../Interface/iregistros.interface';

@Injectable({
  providedIn: 'root'
})
export class PdfService {
  // Método original para usuarios - CORREGIDO
  async generarPDF(lista_usuarios: any[], titulo = "Lista de Usuarios"): Promise<Blob> {
    const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });

    doc.setFontSize(16);
    doc.text(titulo, 40, 40);

    doc.setFontSize(12);
    doc.text(`Generado: ${new Date().toLocaleDateString()}`, 40, 60);

    const cabecera = [['#', 'Nombre', 'Email', 'Rol', 'Estado']];

    const body: RowInput[] = lista_usuarios.map((usuario, index) => [
      String(index + 1),
      usuario.nombre || '',
      usuario.email || '',
      usuario.rol || '',
      usuario.estado || ''
    ]);

    autoTable(doc, {
      head: cabecera,
      body: body,
      startY: 80,
      styles: { fontSize: 9, cellPadding: 6, overflow: 'linebreak' },
      headStyles: { fillColor: [30, 64, 175] },
      columnStyles: {
        0: { cellWidth: 30 },
        1: { cellWidth: 80 },
        2: { cellWidth: 120 },
        3: { cellWidth: 60 },
        4: { cellWidth: 60 }
      },
      didDrawPage: data => {
        const str = `Página ${data.pageNumber}`;
        doc.setFontSize(10);
        doc.text(str, doc.internal.pageSize.getWidth() - 60, doc.internal.pageSize.getHeight() - 10);
      }
    });

    // Asegurar que siempre retornamos un Blob
    const blob = doc.output('blob');
    return blob ?? new Blob([], { type: 'application/pdf' });
  }

  // Nuevo método para registros (ya corregido)
  generarRegistrosPDF(lista_registros: IRegistros[], titulo = "Reporte de Registros"): Blob {
    const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });

    doc.setFontSize(16);
    doc.text(titulo, 40, 40);

    doc.setFontSize(12);
    doc.text(`Generado: ${new Date().toLocaleDateString()}`, 40, 60);

    const cabecera = [['#', 'Nombre', 'Apellido', 'Email', 'Conferencia', 'Fecha', 'Ubicación', 'Descripción']];

    const body: RowInput[] = lista_registros.map(registro => [
      String(registro.registros_Id),
      registro.iAsistentes?.nombre || '',
      registro.iAsistentes?.apellido || '',
      registro.iAsistentes?.email || '',
      registro.iConferencias?.nombre || '',
      registro.iConferencias?.fecha ? new Date(registro.iConferencias.fecha).toLocaleDateString() : '',
      registro.iConferencias?.ubicacion || '',
      registro.iConferencias?.dscripcion || ''
    ]);

    autoTable(doc, {
      head: cabecera,
      body: body,
      startY: 80,
      styles: { fontSize: 9, cellPadding: 6, overflow: 'linebreak' },
      headStyles: { fillColor: [30, 64, 175] },
      columnStyles: {
        0: { cellWidth: 30 },
        1: { cellWidth: 70 },
        2: { cellWidth: 70 },
        3: { cellWidth: 100 },
        4: { cellWidth: 90 },
        5: { cellWidth: 60 },
        6: { cellWidth: 70 },
        7: { cellWidth: 120 }
      },
      didDrawPage: data => {
        const str = `Página ${data.pageNumber}`;
        doc.setFontSize(10);
        doc.text(str, doc.internal.pageSize.getWidth() - 60, doc.internal.pageSize.getHeight() - 10);
      }
    });

    const blob = doc.output('blob');
    return blob ?? new Blob([], { type: 'application/pdf' });
  }

  descargarBlob(blob: Blob, nombre = "lista.pdf") {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.download = nombre;
    a.href = url;
    a.click();
    URL.revokeObjectURL(url);
  }
}