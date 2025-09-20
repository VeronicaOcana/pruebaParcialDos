import { Component, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterOutlet, RouterModule } from '@angular/router';
import Swal from 'sweetalert2';
import { ILoginInterface } from './Interface/ilogin.interface';
import { LoginService } from './service/login.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ReactiveFormsModule, FormsModule, RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('nuevo');

  // Método para verificar si la ruta actual es el login
  isLoginRoute(): boolean {
    return this.router.url === '/';
  }

  // Método para cerrar sesión
  logout() {
    Swal.fire({
      title: '¿Cerrar sesión?',
      text: 'Estás seguro de que deseas salir del sistema',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sí, cerrar sesión',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        // Lógica para cerrar sesión
        this.router.navigate(['/']);
        Swal.fire('Sesión cerrada', 'Has cerrado sesión correctamente', 'success');
      }
    });
  }

  constructor(private router: Router, private loginService: LoginService) {}
}