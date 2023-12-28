import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowSpentComponent } from './show-spent.component';

describe('RegisterPurchaseComponent', () => {
  let component: ShowSpentComponent;
  let fixture: ComponentFixture<ShowSpentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ShowSpentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowSpentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
