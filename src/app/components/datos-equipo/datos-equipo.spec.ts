import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DatosEquipo } from './datos-equipo';

describe('DatosEquipo', () => {
  let component: DatosEquipo;
  let fixture: ComponentFixture<DatosEquipo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DatosEquipo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DatosEquipo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
