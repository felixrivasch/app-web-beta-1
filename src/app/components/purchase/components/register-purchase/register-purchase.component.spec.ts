import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterPurchaseComponent } from './register-purchase.component';

describe('RegisterPurchaseComponent', () => {
  let component: RegisterPurchaseComponent;
  let fixture: ComponentFixture<RegisterPurchaseComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RegisterPurchaseComponent]
    });
    fixture = TestBed.createComponent(RegisterPurchaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
