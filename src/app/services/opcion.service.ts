import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class OpcionService {
  urlbase: string = 'https://localhost:44384/';
  constructor(private http: HttpClient) {}

  obtenerOpciones() {
    return this.http.get<any[]>(this.urlbase + 'api/opciones');
  }

  obtenerOpcionById(id: number) {
    return this.http.get(this.urlbase + `api/opciones/${id}`);
  }
  editarOpcion(id: number, opcion: any) {
    console.log(opcion);
    return this.http.put(this.urlbase + `api/opciones/${id}`, opcion);
  }

  eliminarOpcion(id: number) {
    return this.http.delete(this.urlbase + `api/opciones/${id}`);
  }

  crearOpcion(opcion: any) {
    console.log(opcion);
    return this.http.post(this.urlbase + `api/opciones/`, opcion);
  }

  obtenerOpcionesByRol(idRol: number) {
    return this.http.get<any[]>(this.urlbase + `api/opciones/ByRol/${idRol}`);
  }
}
