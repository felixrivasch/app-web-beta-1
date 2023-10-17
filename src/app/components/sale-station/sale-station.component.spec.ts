import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaleStationComponent } from './sale-station.component';

describe('SaleStationComponent', () => {
  let component: SaleStationComponent;
  let fixture: ComponentFixture<SaleStationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SaleStationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SaleStationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
