import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnitCodeComponent } from './unit-code.component';

describe('UnitCodeComponent', () => {
  let component: UnitCodeComponent;
  let fixture: ComponentFixture<UnitCodeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UnitCodeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UnitCodeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
