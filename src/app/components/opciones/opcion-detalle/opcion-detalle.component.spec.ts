import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpcionDetalleComponent } from './opcion-detalle.component';

describe('OpcionDetalleComponent', () => {
  let component: OpcionDetalleComponent;
  let fixture: ComponentFixture<OpcionDetalleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [OpcionDetalleComponent]
    });
    fixture = TestBed.createComponent(OpcionDetalleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
