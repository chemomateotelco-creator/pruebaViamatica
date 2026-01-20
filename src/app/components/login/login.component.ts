import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginService } from 'src/app/services/login.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  loginForm: FormGroup;
  sesiones: any[] = [];

  constructor(
    private fb: FormBuilder,
    private loginService: LoginService,
    private router: Router,
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  login() {
    this.loginService.login(this.loginForm.value).subscribe((resp: any) => {
      console.log(resp);
      if (resp['success']) {
        console.log(this.loginForm.value.username);
        this.router.navigate(['home']);
        localStorage.setItem('usuario', this.loginForm.value.username);
        localStorage.setItem('opciones', resp['opciones']);
        this.sesiones = resp['sesiones'];
        localStorage.setItem('sesiones', JSON.stringify(resp['sesiones']));
      } else {
        Swal.fire('Hola', resp['mensaje'], 'warning');
      }
    });
    console.log('logoneando');
  }
}
