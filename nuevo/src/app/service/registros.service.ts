import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IRegistros } from '../Interface/iregistros.interface';

@Injectable({
  providedIn: 'root'
})
export class RegistrosService {
  private apiUrl = 'https://localhost:7194/api/registros';

  constructor(private http: HttpClient) {}

  getRegistros(): Observable<IRegistros[]> {
    return this.http.get<IRegistros[]>(this.apiUrl);
  }

  createRegistro(registros: IRegistros): Observable<IRegistros> {
    return this.http.post<IRegistros>(this.apiUrl, registros);
  }
}