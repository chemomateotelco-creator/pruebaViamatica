import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UsuariodetalleComponent } from './usuariodetalle.component';

describe('UsuariodetalleComponent', () => {
  let component: UsuariodetalleComponent;
  let fixture: ComponentFixture<UsuariodetalleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UsuariodetalleComponent]
    });
    fixture = TestBed.createComponent(UsuariodetalleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
