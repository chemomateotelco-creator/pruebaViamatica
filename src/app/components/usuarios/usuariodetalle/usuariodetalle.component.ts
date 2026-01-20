import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UsuarioService } from 'src/app/services/usuario.service';

@Component({
  selector: 'app-usuariodetalle',
  templateUrl: './usuariodetalle.component.html',
  styleUrls: ['./usuariodetalle.component.css'],
})
export class UsuariodetalleComponent implements OnInit {
  usuariodetalle: FormGroup;
  id: number = 0;
  usuario: any;

  constructor(
    private usuarioServ: UsuarioService,
    private fb: FormBuilder,
    private router: Router,
    private rutaActiva: ActivatedRoute,
  ) {
    this.usuariodetalle = fb.group({
      id: [''],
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
      mail: ['', Validators.required],
      status: [true],
    });
  }

  ngOnInit(): void {
    this.id = Number(this.rutaActiva.snapshot.paramMap.get('id'));
    console.log(this.id);
    this.obtenerUsuario();
  }

  obtenerUsuario() {
    this.usuarioServ.obtenerUsuarioById(this.id).subscribe((resp) => {
      this.usuario = resp;
      let fechanac: Date = new Date();
      let fecha: string;
      fechanac = this.usuario.persona['fechaNacimiento'];
      fecha = this.usuario.persona['fechaNacimiento'];
      console.log(fechanac);
      console.log(fecha);
      console.log(this.usuario);
      this.usuariodetalle.patchValue({
        id: this.usuario['id'],
        nombres: this.usuario.persona['nombres'],
        apellidos: this.usuario.persona['apellidos'],
        identificacion: this.usuario.persona['identificacion'],
        fechaNacimiento: fecha.substring(0, 10),
        userName: this.usuario['userName'],
        password: this.usuario['password'],
        mail: this.usuario['mail'],
      });
    });
  }

  editarUsuario() {
    this.usuarioServ
      .actualizarUsuario(this.usuario.id, this.usuariodetalle.value)
      .subscribe((resp: any) => {
        console.log(resp);
        this.router.navigate(['/home/usuarios']);
      });
  }
}
