import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FicksLaws } from './ficks-laws';

describe('FicksLaws', () => {
  let component: FicksLaws;
  let fixture: ComponentFixture<FicksLaws>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FicksLaws]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FicksLaws);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
