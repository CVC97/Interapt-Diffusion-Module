import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WheatstoneBridge } from './wheatstone-bridge';

describe('WheatstoneBridge', () => {
  let component: WheatstoneBridge;
  let fixture: ComponentFixture<WheatstoneBridge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WheatstoneBridge]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WheatstoneBridge);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
