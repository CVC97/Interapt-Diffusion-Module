import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DiffusionLength } from './diffusion-length';

describe('DiffusionLength', () => {
  let component: DiffusionLength;
  let fixture: ComponentFixture<DiffusionLength>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DiffusionLength]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DiffusionLength);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
