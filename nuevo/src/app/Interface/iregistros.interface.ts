// src/app/Interface/iprestamo.interface.ts
export interface IRegistros {
  registros_Id?: number;
  asistente_Id: number;
  conferencia_Id: number;
  
  // Propiedades de navegación (opcionales porque vienen del backend)
  iAsistentes?: {
    asistente_Id: number;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  };
  
  iConferencias?: {
    conferencia_Id: number;
  nombre: string;
  fecha: Date;
  ubicacion: string;
  dscripcion: string;
  };
}