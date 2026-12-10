import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GreyFilter } from './grey-filter';

describe('GreyFilter', () => {
  let component: GreyFilter;
  let fixture: ComponentFixture<GreyFilter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GreyFilter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GreyFilter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
