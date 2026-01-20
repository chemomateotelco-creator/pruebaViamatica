import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { OpcionService } from 'src/app/services/opcion.service';

@Component({
  selector: 'app-opcion-detalle',
  templateUrl: './opcion-detalle.component.html',
  styleUrls: ['./opcion-detalle.component.css'],
})
export class OpcionDetalleComponent {
  id: number = 0;
  opcion: any;
  opciondetalle: FormGroup;

  constructor(
    private rutaActiva: ActivatedRoute,
    private opcionServ: OpcionService,
    private fb: FormBuilder,
    private router: Router,
  ) {
    this.opciondetalle = fb.group({
      id: ['', Validators.required],
      nombre: ['', Validators.required],
      descripcion: ['', Validators.required],
      estado: [true],
    });
  }

  ngOnInit(): void {
    this.id = Number(this.rutaActiva.snapshot.paramMap.get('id'));
    this.obtenerOpcion();
  }

  obtenerOpcion() {
    this.opcionServ.obtenerOpcionById(this.id).subscribe((resp) => {
      this.opcion = resp;
      console.log(this.opcion);
      this.opciondetalle.patchValue({
        id: this.opcion['id'],
        nombre: this.opcion['nombre'],
        descripcion: this.opcion['descripcion'],
      });
    });
  }

  editarOpcion() {
    this.opcionServ
      .editarOpcion(Number(this.opcion['id']), this.opciondetalle.value)
      .subscribe((resp) => {
        console.log(resp);
        this.router.navigate(['/home/opciones']);
      });
  }
}
