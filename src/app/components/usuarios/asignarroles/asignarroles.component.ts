import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from 'src/app/interfaces/user';
import { Usuario } from 'src/app/interfaces/usuario';
import { RolService } from 'src/app/services/rol.service';
import { UsuarioService } from 'src/app/services/usuario.service';

@Component({
  selector: 'app-asignarroles',
  templateUrl: './asignarroles.component.html',
  styleUrls: ['./asignarroles.component.css'],
})
export class AsignarrolesComponent implements OnInit {
  usuarios?: any[];
  usuarioscheck?: User[] = [];
  //usuariocheck: User = { id: 0, username: '', selected: false };
  idrol: number = 0;
  rol: any;
  usuariosxrol?: any[] = [];
  constructor(
    private rutaActiva: ActivatedRoute,
    private usuarioServ: UsuarioService,
    private rolServ: RolService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.idrol = Number(this.rutaActiva.snapshot.paramMap.get('id'));
    console.log(this.idrol);
    this.obtenerRol();
    this.obtenerUsuarios();
    //this.obtenerUsuariosByRol(this.idrol);
    //this.checkearUsuarios();
  }

  obtenerRol() {
    this.rolServ.obtenerRolById(this.idrol).subscribe((resp) => {
      this.rol = resp;
      console.log('respuesta de usuarios de rol');
      console.log(this.rol);
    });
  }

  obtenerUsuariosByRol(idRol: number) {
    this.usuarioServ.obtenerUsuariosByRol(idRol).subscribe((resp) => {
      this.usuariosxrol = resp;
      console.log(resp);
      this.checkearUsuarios();
    });
  }

  checkearUsuarios() {
    console.log('Entra a chequear usuarios');
    this.usuariosxrol?.forEach((u) => {
      this.usuarioscheck?.forEach((p) => {
        console.log('por aqui');
        if (u.idUsuario == p.id) {
          console.log(u.username);
          p.selected = true;
        }
      });
    });
  }

  obtenerUsuarios() {
    this.usuarioServ.obtenerUsuarios().subscribe((resp) => {
      this.usuarios = resp;
      this.usuarios.forEach((u) => {
        const usuariocheck = {
          id: u.id,
          username: u.userName,
          selected: false,
        };
        this.usuarioscheck?.push(usuariocheck);
        this.obtenerUsuariosByRol(this.idrol);
      });
    });
  }

  guardar() {
    console.log('En guardar');
    const usuariosids: number[] = [];
    //console.log(this.usuarios);
    this.usuarioscheck?.forEach((u) => {
      console.log(this.rol.id);
      if (u.selected == true) {
        usuariosids.push(u.id);
        console.log(u.id);
      }
    });

    this.rolServ
      .guardarRolUsuarios(this.rol.id, usuariosids)
      .subscribe((resp) => console.log(resp));
    this.router.navigate(['/home/roles']);
  }

  onToggle(item: User, event: Event) {
    const input = event.target as HTMLInputElement;
    if (item) {
      item.selected = input.checked;
    }
  }
}
