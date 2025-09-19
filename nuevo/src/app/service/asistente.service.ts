import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IAsistente } from '../Interface/iasistente.interface';

@Injectable({
  providedIn: 'root'
})
export class AsistenteService {
  private apiUrl = 'https://localhost:7194/api/Asistentes'; // Ajusta según tu backend

  constructor(private http: HttpClient) {}

  getAsistentes(): Observable<IAsistente[]> {
    return this.http.get<IAsistente[]>(this.apiUrl);
  }

  getAsistente(id: number): Observable<IAsistente> {
    return this.http.get<IAsistente>(`${this.apiUrl}/${id}`);
  }

  addAsistente(asistente: IAsistente): Observable<IAsistente> {
    return this.http.post<IAsistente>(this.apiUrl, asistente);
  }

  updateAsistente(id: number, asistente: IAsistente): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, asistente);
  }

  deleteAsistente(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
