import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { RolService } from 'src/app/services/rol.service';

@Component({
  selector: 'app-rol-detalle',
  templateUrl: './rol-detalle.component.html',
  styleUrls: ['./rol-detalle.component.css'],
})
export class RolDetalleComponent implements OnInit {
  id: number = 0;
  rol: any;
  roldetalle: FormGroup;

  constructor(
    private rutaActiva: ActivatedRoute,
    private rolServ: RolService,
    private fb: FormBuilder,
    private router: Router,
  ) {
    this.roldetalle = fb.group({
      id: ['', Validators.required],
      nombre: ['', Validators.required],
      descripcion: ['', Validators.required],
      estado: [true],
    });
  }

  ngOnInit(): void {
    this.id = Number(this.rutaActiva.snapshot.paramMap.get('id'));
    this.obtenerRol();
  }

  obtenerRol() {
    this.rolServ.obtenerRolById(this.id).subscribe((resp) => {
      this.rol = resp;
      console.log(this.rol);
      this.roldetalle.patchValue({
        id: this.rol['id'],
        nombre: this.rol['nombre'],
        descripcion: this.rol['descripcion'],
      });
    });
  }

  editarRol() {
    this.rolServ
      .editarRol(Number(this.rol['id']), this.roldetalle.value)
      .subscribe((resp) => {
        console.log(resp);
        this.router.navigate(['/home/roles']);
      });
  }

  asignarUsuarios() {
    console.log(this.rol.id);
    this.router.navigate(['/home/asignarrolesuser', this.rol.id]);
  }

  asignarOpciones() {
    console.log(this.rol.id);
    this.router.navigate(['/home/asignarrolesopcion', this.rol.id]);
  }
}
