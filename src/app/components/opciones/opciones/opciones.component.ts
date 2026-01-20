import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { OpcionService } from 'src/app/services/opcion.service';

@Component({
  selector: 'app-opciones',
  templateUrl: './opciones.component.html',
  styleUrls: ['./opciones.component.css'],
})
export class OpcionesComponent {
  opciones: any[] = [];
  constructor(
    private opcionServ: OpcionService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.obtenerOpciones();
    //this.rolServ.obtenerRoles().subscribe((resp: any[]) => (this.roles = resp));
  }
  obtenerOpciones() {
    this.opcionServ
      .obtenerOpciones()
      .subscribe((resp: any[]) => (this.opciones = resp));
  }

  eliminarOpcion(id: number) {
    this.opcionServ.eliminarOpcion(id).subscribe((resp) => {
      console.log(resp);
      this.obtenerOpciones();
    });
  }

  crearOpcion() {
    this.router.navigate(['/home/opcion']);
  }
}
