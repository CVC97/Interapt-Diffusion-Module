import { ComponentFixture, TestBed } from '@angular/core/testing';

import { provideRouter } from '@angular/router';
import { TarDiffusion } from './tar-diffusion';

describe('TarDiffusion', () => {
  let component: TarDiffusion;
  let fixture: ComponentFixture<TarDiffusion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarDiffusion],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TarDiffusion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
