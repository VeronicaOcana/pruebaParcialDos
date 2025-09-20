// src/app/services/reporte-prestamos.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IRegistros } from '../Interface/iregistros.interface';

@Injectable({
  providedIn: 'root'
})
export class ReporteRegistrosService {
  private apiUrl = 'https://localhost:7194/api/registros';

  constructor(private http: HttpClient) {}

  // Obtener todos los préstamos
  todos(): Observable<IRegistros[]> {
    return this.http.get<IRegistros[]>(this.apiUrl);
  }
/*
  // Obtener préstamos por rango de fechas
  porFecha(inicio: Date, fin: Date): Observable<IPrestamos[]> {
    return this.http.get<IPrestamos[]>(`${this.apiUrl}/por-fecha?inicio=${inicio.toISOString()}&fin=${fin.toISOString()}`);
  }

  // Obtener préstamos por miembro
  porMiembro(miembroId: number): Observable<IPrestamos[]> {
    return this.http.get<IPrestamos[]>(`${this.apiUrl}/por-miembro/${miembroId}`);
  }*/
}