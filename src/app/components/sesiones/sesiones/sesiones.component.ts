import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-sesiones',
  templateUrl: './sesiones.component.html',
  styleUrls: ['./sesiones.component.css'],
})
export class SesionesComponent implements OnInit {
  sesiones: any[] = [];
  ngOnInit(): void {
    const value = localStorage.getItem('sesiones');
    console.log(value);

    if (value) {
      console.log(value);
      try {
        const parsed = JSON.parse(value);
        console.log(parsed);
        this.sesiones = Array.isArray(parsed) ? parsed : [];
        this.sesiones.forEach((e) => console.log(e));
      } catch (e) {
        console.log('catch');
        this.sesiones = [];
      }
    }
    //console.log(sesiones);
  }
}
