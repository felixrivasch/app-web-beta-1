import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowSaleComponent } from './show-sale.component';

describe('ShowSaleComponent', () => {
  let component: ShowSaleComponent;
  let fixture: ComponentFixture<ShowSaleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ShowSaleComponent]
    });
    fixture = TestBed.createComponent(ShowSaleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
