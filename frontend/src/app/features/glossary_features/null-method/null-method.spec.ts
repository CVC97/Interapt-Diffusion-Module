import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NullMethod } from './null-method';

describe('NullMethod', () => {
  let component: NullMethod;
  let fixture: ComponentFixture<NullMethod>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NullMethod]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NullMethod);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
