import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContinuityEquation } from './continuity-equation';

describe('ContinuityEquation', () => {
  let component: ContinuityEquation;
  let fixture: ComponentFixture<ContinuityEquation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContinuityEquation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContinuityEquation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
