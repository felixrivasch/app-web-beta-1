import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterSpentComponent } from './register-spent.component';

describe('RegisterSpentComponent', () => {
  let component: RegisterSpentComponent;
  let fixture: ComponentFixture<RegisterSpentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RegisterSpentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegisterSpentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
