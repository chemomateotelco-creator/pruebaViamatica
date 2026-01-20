import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UsuarioService } from 'src/app/services/usuario.service';

@Component({
  selector: 'app-usuarios',
  templateUrl: './usuarios.component.html',
  styleUrls: ['./usuarios.component.css'],
})
export class UsuariosComponent {
  usuarios: any[] = [];
  constructor(
    private usuarioServ: UsuarioService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.obtenerUsuarios();
    //this.rolServ.obtenerRoles().subscribe((resp: any[]) => (this.roles = resp));
  }
  obtenerUsuarios() {
    this.usuarioServ
      .obtenerUsuarios()
      .subscribe((resp: any[]) => (this.usuarios = resp));
  }

  eliminarUsuario(id: number) {
    this.usuarioServ.eliminarUsuario(id).subscribe((resp) => {
      console.log(resp);
      this.obtenerUsuarios();
    });
  }

  crearUsuario() {
    this.router.navigate(['/home/usuario']);
  }
}
