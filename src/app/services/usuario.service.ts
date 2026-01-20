import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Usuario } from '../interfaces/usuario';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UsuarioService {
  urlbase: string = 'https://localhost:44384/';
  constructor(private http: HttpClient) {}

  obtenerUsuarios() {
    return this.http.get<any[]>(this.urlbase + 'api/Usuario');
  }

  eliminarUsuario(id: number) {
    return this.http.delete(this.urlbase + `api/Usuario/${id}`);
  }

  crearUsuario(usuario: Usuario) {
    console.log(usuario);
    return this.http.post(this.urlbase + `api/Usuario/`, usuario);
  }

  actualizarUsuario(id: number, usuario: Usuario) {
    return this.http.put(this.urlbase + `api/Usuario/${id}`, usuario);
  }

  obtenerUsuarioById(id: number) {
    return this.http.get(this.urlbase + `api/Usuario/${id}`);
  }

  obtenerUsuariosByRol(idRol: number) {
    return this.http.get<any[]>(this.urlbase + `api/Usuario/ByRol/${idRol}`);
  }
}
