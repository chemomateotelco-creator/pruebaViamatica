import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from 'src/app/services/login.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
})
export class NavbarComponent implements OnInit {
  opciones = 'Opciones';
  usuarios = 'Usuarios';
  roles = 'Roles';
  sesiones = 'Sesiones';

  usuariologueado: any;

  constructor(
    private loginServ: LoginService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    console.log('en navbar');
    console.log(localStorage.getItem('usuario'));
    this.usuariologueado = localStorage.getItem('usuario');
    console.log(this.usuariologueado);
    console.log(localStorage.getItem('opciones')); //this.validar();
  }

  validar(opcion: string) {
    if (localStorage.getItem('opciones')?.includes(opcion)) {
      return true;
    } else {
      return false;
    }
  }

  salir() {
    console.log('salir');
    this.loginServ.logout(this.usuariologueado).subscribe((resp) => {
      console.log(resp);
    });
    localStorage.removeItem('usuario');
    this.router.navigate(['login']);
  }
}
