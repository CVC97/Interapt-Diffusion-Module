import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DiffusionCoefficient } from './diffusion-coefficient';

describe('DiffusionCoefficient', () => {
  let component: DiffusionCoefficient;
  let fixture: ComponentFixture<DiffusionCoefficient>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DiffusionCoefficient]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DiffusionCoefficient);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
