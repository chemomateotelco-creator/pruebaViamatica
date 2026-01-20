import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Login } from '../interfaces/login';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  urlbase: string = 'https://localhost:44384/';
  constructor(private http: HttpClient) {}

  login(dto: Login) {
    return this.http.post(this.urlbase + 'api/Usuario/Login', dto);
  }

  logout(username: string) {
    console.log(username);
    console.log(this.urlbase + `api/Usuario/${username}`);
    return this.http.get(this.urlbase + `api/Usuario/cierre/${username}`);
  }
}
