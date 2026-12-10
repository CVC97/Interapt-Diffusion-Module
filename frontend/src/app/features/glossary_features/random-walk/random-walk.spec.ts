import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RandomWalk } from './random-walk';

describe('RandomWalk', () => {
  let component: RandomWalk;
  let fixture: ComponentFixture<RandomWalk>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RandomWalk]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RandomWalk);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
