import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IConferencia } from '../Interface/iconferencia.interface';

@Injectable({
  providedIn: 'root'
})
export class ConferenciaService {
  private apiUrl = 'https://localhost:7194/api/Conferencias'; 

  constructor(private http: HttpClient) {}

  getConferencias(): Observable<IConferencia[]> {
    return this.http.get<IConferencia[]>(this.apiUrl);
  }

  getConferencia(id: number): Observable<IConferencia> {
    return this.http.get<IConferencia>(`${this.apiUrl}/${id}`);
  }

  addConferencia(conferencia: IConferencia): Observable<IConferencia> {
    return this.http.post<IConferencia>(this.apiUrl, conferencia);
  }

  updateConferencia(id: number, conferencia: IConferencia): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, conferencia);
  }

  deleteConferencia(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
