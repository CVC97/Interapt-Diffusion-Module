import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErrorFunction } from './error-function';

describe('ErrorFunction', () => {
  let component: ErrorFunction;
  let fixture: ComponentFixture<ErrorFunction>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErrorFunction]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ErrorFunction);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
