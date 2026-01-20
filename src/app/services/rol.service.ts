import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../interfaces/user';

@Injectable({
  providedIn: 'root',
})
export class RolService {
  urlbase: string = 'https://localhost:44384/';
  constructor(private http: HttpClient) {}

  obtenerRoles() {
    return this.http.get<any[]>(this.urlbase + 'api/roles');
  }

  obtenerRolById(id: number) {
    return this.http.get(this.urlbase + `api/roles/${id}`);
  }
  editarRol(id: number, rol: any) {
    return this.http.put(this.urlbase + `api/roles/${id}`, rol);
  }

  eliminarRol(id: number) {
    return this.http.delete(this.urlbase + `api/roles/${id}`);
  }

  crearRol(rol: any) {
    console.log(rol);
    return this.http.post(this.urlbase + `api/roles/`, rol);
  }

  guardarRolUsuarios(idRol: number, usuarios?: number[]) {
    const dto = {
      idRol: idRol,
      usuariosIds: usuarios,
    };
    console.log(dto);
    return this.http.post(
      this.urlbase + `api/roles/grabarUsuariosRolExistente`,
      dto,
    );
  }

  guardarRolOpciones(idRol: number, opciones?: number[]) {
    const dto = {
      idRol: idRol,
      opcionesIds: opciones,
    };
    console.log(dto);
    return this.http.post(
      this.urlbase + `api/roles/grabarOpcionesRolExistente`,
      dto,
    );
  }
}
