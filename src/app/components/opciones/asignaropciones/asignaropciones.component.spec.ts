import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AsignaropcionesComponent } from './asignaropciones.component';

describe('AsignaropcionesComponent', () => {
  let component: AsignaropcionesComponent;
  let fixture: ComponentFixture<AsignaropcionesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AsignaropcionesComponent]
    });
    fixture = TestBed.createComponent(AsignaropcionesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
