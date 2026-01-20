import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UsuarioService } from 'src/app/services/usuario.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-usuario',
  templateUrl: './usuario.component.html',
  styleUrls: ['./usuario.component.css'],
})
export class UsuarioComponent {
  usuariodetalle: FormGroup;

  constructor(
    private usuarioServ: UsuarioService,
    private fb: FormBuilder,
    private router: Router,
  ) {
    this.usuariodetalle = fb.group({
      nombres: ['', Validators.required],
      apellidos: ['', Validators.required],
      identificacion: [
        '',
        [
          Validators.required,
          Validators.pattern('^[0-9]+$'),
          Validators.minLength(10),
          Validators.maxLength(10),
        ],
      ],
      fechaNacimiento: [new Date(), Validators.required],
      userName: ['', Validators.required],
      password: ['', Validators.required],
      mail: [''],
      status: [true],
    });
  }

  crearUsuario() {
    if (this.usuariodetalle.valid) {
      this.usuarioServ
        .crearUsuario(this.usuariodetalle.value)
        .subscribe((resp: any) => {
          console.log(resp);
          Swal.fire('Informacion', 'Usuario creado con exito');
          this.router.navigate(['/home/usuarios']);
        });
    } else {
      Swal.fire('Informacion', 'Datos incorrectos en el formulario');
    }
  }

  get identificacionNoValido() {
    return (
      this.usuariodetalle.get('identificacion')?.invalid &&
      this.usuariodetalle.get('identificacion')?.touched
    );
  }

  get nombreusuarioNovalido() {
    const soloAlfaNumerico = /^[A-Za-z0-9]+$/.test(
      this.usuariodetalle.get('userName')?.value,
    );

    const tieneNumero = /[0-9]/.test(
      this.usuariodetalle.get('userName')?.value,
    );

    const tieneMayuscula = /[A-Z]/.test(
      this.usuariodetalle.get('userName')?.value,
    );

    const tieneRangoCaracteres =
      String(this.usuariodetalle.get('userName')?.value).length >= 8 &&
      String(this.usuariodetalle.get('userName')?.value).length <= 20;
    if (
      tieneMayuscula &&
      tieneNumero &&
      soloAlfaNumerico &&
      tieneRangoCaracteres
    ) {
      return false;
    } else {
      return true;
    }
  }
}
