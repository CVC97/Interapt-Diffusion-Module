import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BrownianMotion } from './brownian-motion';

describe('BrownianMotion', () => {
  let component: BrownianMotion;
  let fixture: ComponentFixture<BrownianMotion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BrownianMotion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BrownianMotion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
