import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { OpcionService } from 'src/app/services/opcion.service';

@Component({
  selector: 'app-opcion',
  templateUrl: './opcion.component.html',
  styleUrls: ['./opcion.component.css'],
})
export class OpcionComponent {
  opciondetalle: FormGroup;

  constructor(
    private opcionServ: OpcionService,
    private fb: FormBuilder,
    private router: Router,
  ) {
    this.opciondetalle = fb.group({
      id: [0],
      nombre: ['', Validators.required],
      descripcion: ['', Validators.required],
      estado: [true],
    });
  }

  crearOpcion() {
    console.log('Creacion de rol');
    this.opcionServ.crearOpcion(this.opciondetalle.value).subscribe((resp) => {
      console.log(resp);
      this.router.navigate(['/home/opciones']);
    });
  }
}
