import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PasswordSettingComponent } from './password-setting.component';

describe('PasswordSettingComponent', () => {
  let component: PasswordSettingComponent;
  let fixture: ComponentFixture<PasswordSettingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PasswordSettingComponent]
    });
    fixture = TestBed.createComponent(PasswordSettingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
