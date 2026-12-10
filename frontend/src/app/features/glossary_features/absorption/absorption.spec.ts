import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Absorption } from './absorption';

describe('Absorption', () => {
  let component: Absorption;
  let fixture: ComponentFixture<Absorption>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Absorption]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Absorption);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
