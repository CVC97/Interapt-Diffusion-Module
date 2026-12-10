import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Diffusion } from './diffusion';

describe('Diffusion', () => {
  let component: Diffusion;
  let fixture: ComponentFixture<Diffusion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Diffusion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Diffusion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
