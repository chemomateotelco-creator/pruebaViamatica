import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Opcion } from 'src/app/interfaces/opcion';
import { OpcionService } from 'src/app/services/opcion.service';
import { RolService } from 'src/app/services/rol.service';

@Component({
  selector: 'app-asignaropciones',
  templateUrl: './asignaropciones.component.html',
  styleUrls: ['./asignaropciones.component.css'],
})
export class AsignaropcionesComponent implements OnInit {
  opciones?: any[];
  opcionescheck?: Opcion[] = [];
  //usuariocheck: User = { id: 0, username: '', selected: false };
  idrol: number = 0;
  rol: any;
  opcionesxrol?: any[] = [];
  constructor(
    private rutaActiva: ActivatedRoute,
    private opcionServ: OpcionService,
    private rolServ: RolService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.idrol = Number(this.rutaActiva.snapshot.paramMap.get('id'));
    console.log(this.idrol);
    this.obtenerRol();
    this.obtenerOpciones();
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

  obtenerOpcionesByRol(idRol: number) {
    this.opcionServ.obtenerOpcionesByRol(idRol).subscribe((resp) => {
      this.opcionesxrol = resp;
      console.log(resp);
      this.checkearOpciones();
    });
  }

  checkearOpciones() {
    console.log('Entra a chequear opciones');
    this.opcionesxrol?.forEach((u) => {
      this.opcionescheck?.forEach((p) => {
        console.log('por aqui');
        if (u.idOpcion == p.id) {
          console.log(u.nombre);
          p.selected = true;
        }
      });
    });
  }

  obtenerOpciones() {
    this.opcionServ.obtenerOpciones().subscribe((resp) => {
      console.log('en obtener opciones');
      console.log(resp);
      this.opciones = resp;
      this.opciones?.forEach((u) => {
        const opcioncheck = {
          id: u.id,
          nombre: u.nombre,
          selected: false,
        };
        this.opcionescheck?.push(opcioncheck);
        this.obtenerOpcionesByRol(this.idrol);
      });
    });
  }

  guardar() {
    console.log('En guardar');
    const opcionesids: number[] = [];
    //console.log(this.usuarios);
    this.opcionescheck?.forEach((u) => {
      console.log(this.rol.id);
      if (u.selected == true) {
        opcionesids.push(u.id);
        console.log(u.id);
      }
    });

    this.rolServ
      .guardarRolOpciones(this.rol.id, opcionesids)
      .subscribe((resp) => console.log(resp));
    this.router.navigate(['/home/roles']);
  }

  onToggle(item: Opcion, event: Event) {
    const input = event.target as HTMLInputElement;
    if (item) {
      item.selected = input.checked;
    }
  }
}
