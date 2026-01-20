import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { RolService } from 'src/app/services/rol.service';

@Component({
  selector: 'app-rol',
  templateUrl: './rol.component.html',
  styleUrls: ['./rol.component.css'],
})
export class RolComponent {
  roldetalle: FormGroup;

  constructor(
    private rolServ: RolService,
    private fb: FormBuilder,
    private router: Router,
  ) {
    this.roldetalle = fb.group({
      id: [0],
      nombre: ['', Validators.required],
      descripcion: ['', Validators.required],
      estado: [true],
    });
  }

  crearRol() {
    console.log('Creacion de rol');
    this.rolServ.crearRol(this.roldetalle.value).subscribe((resp) => {
      console.log(resp);
      this.router.navigate(['/home/roles']);
    });
  }
}
