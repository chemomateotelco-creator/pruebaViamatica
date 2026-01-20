import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RolService } from 'src/app/services/rol.service';

@Component({
  selector: 'app-roles',
  templateUrl: './roles.component.html',
  styleUrls: ['./roles.component.css'],
})
export class RolesComponent implements OnInit {
  roles: any[] = [];
  constructor(
    private rolServ: RolService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.obtenerRoles();
    //this.rolServ.obtenerRoles().subscribe((resp: any[]) => (this.roles = resp));
  }
  obtenerRoles() {
    this.rolServ.obtenerRoles().subscribe((resp: any[]) => (this.roles = resp));
  }

  eliminarRol(id: number) {
    this.rolServ.eliminarRol(id).subscribe((resp) => {
      console.log(resp);
      this.obtenerRoles();
    });
  }

  crearRol() {
    this.router.navigate(['/home/rol']);
  }
}
