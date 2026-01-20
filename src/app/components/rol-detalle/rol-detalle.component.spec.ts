import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RolDetalleComponent } from './rol-detalle.component';

describe('RolDetalleComponent', () => {
  let component: RolDetalleComponent;
  let fixture: ComponentFixture<RolDetalleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RolDetalleComponent]
    });
    fixture = TestBed.createComponent(RolDetalleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
