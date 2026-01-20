import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { NavbarComponent } from './components/navbar/navbar.component';
import { RolesComponent } from './components/roles/roles.component';
import { HomeComponent } from './components/home/home.component';
import { RolDetalleComponent } from './components/rol-detalle/rol-detalle.component';
import { RolComponent } from './components/rol/rol.component';
import { OpcionesComponent } from './components/opciones/opciones/opciones.component';
import { OpcionDetalleComponent } from './components/opciones/opcion-detalle/opcion-detalle.component';
import { OpcionComponent } from './components/opciones/opcion/opcion.component';
import { UsuariosComponent } from './components/usuarios/usuarios/usuarios.component';
import { UsuarioComponent } from './components/usuarios/usuario/usuario.component';
import { UsuariodetalleComponent } from './components/usuarios/usuariodetalle/usuariodetalle.component';
import { AsignarrolesComponent } from './components/usuarios/asignarroles/asignarroles.component';
import { AsignaropcionesComponent } from './components/opciones/asignaropciones/asignaropciones.component';
import { SesionesComponent } from './components/sesiones/sesiones/sesiones.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    NavbarComponent,
    RolesComponent,
    HomeComponent,
    RolDetalleComponent,
    RolComponent,
    OpcionesComponent,
    OpcionDetalleComponent,
    OpcionComponent,
    UsuariosComponent,
    UsuarioComponent,
    UsuariodetalleComponent,
    AsignarrolesComponent,
    AsignaropcionesComponent,
    SesionesComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    HttpClientModule,
    FormsModule,
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
