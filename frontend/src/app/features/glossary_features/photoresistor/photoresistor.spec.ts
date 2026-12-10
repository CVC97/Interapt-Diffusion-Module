import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Photoresistor } from './photoresistor';

describe('Photoresistor', () => {
  let component: Photoresistor;
  let fixture: ComponentFixture<Photoresistor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Photoresistor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Photoresistor);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
