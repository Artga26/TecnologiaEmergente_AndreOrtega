import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TecnologiaEmergenteAndreOrtega } from './tecnologia-emergente-andre-ortega';

describe('TecnologiaEmergenteAndreOrtega', () => {
  let component: TecnologiaEmergenteAndreOrtega;
  let fixture: ComponentFixture<TecnologiaEmergenteAndreOrtega>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TecnologiaEmergenteAndreOrtega]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TecnologiaEmergenteAndreOrtega);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
