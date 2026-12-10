import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Concentration } from './concentration';

describe('Concentration', () => {
  let component: Concentration;
  let fixture: ComponentFixture<Concentration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Concentration]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Concentration);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
