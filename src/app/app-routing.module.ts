import { UsuarioComponent } from './components/usuarios/usuario/usuario.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { AppComponent } from './app.component';
import { RolesComponent } from './components/roles/roles.component';
import { HomeComponent } from './components/home/home.component';
import { RolDetalleComponent } from './components/rol-detalle/rol-detalle.component';
import { RolComponent } from './components/rol/rol.component';
import { OpcionesComponent } from './components/opciones/opciones/opciones.component';
import { OpcionDetalleComponent } from './components/opciones/opcion-detalle/opcion-detalle.component';
import { OpcionComponent } from './components/opciones/opcion/opcion.component';
import { UsuariosComponent } from './components/usuarios/usuarios/usuarios.component';
import { UsuariodetalleComponent } from './components/usuarios/usuariodetalle/usuariodetalle.component';
import { AsignarrolesComponent } from './components/usuarios/asignarroles/asignarroles.component';
import { AsignaropcionesComponent } from './components/opciones/asignaropciones/asignaropciones.component';
import { SesionesComponent } from './components/sesiones/sesiones/sesiones.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: 'home',
    component: HomeComponent,
    children: [
      { path: 'roles', component: RolesComponent },
      { path: 'roldetail/:id', component: RolDetalleComponent },
      { path: 'rol', component: RolComponent },
      { path: 'opciones', component: OpcionesComponent },
      { path: 'opciondetail/:id', component: OpcionDetalleComponent },
      { path: 'opcion', component: OpcionComponent },
      { path: 'usuarios', component: UsuariosComponent },
      { path: 'usuario', component: UsuarioComponent },
      { path: 'usuariodetail/:id', component: UsuariodetalleComponent },
      { path: 'asignarrolesuser/:id', component: AsignarrolesComponent },
      { path: 'asignarrolesopcion/:id', component: AsignaropcionesComponent },
      { path: '', redirectTo: 'sesiones', pathMatch: 'full' },
      { path: 'sesiones', component: SesionesComponent },
    ],
  },
  { path: '**', pathMatch: 'full', redirectTo: 'login' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
