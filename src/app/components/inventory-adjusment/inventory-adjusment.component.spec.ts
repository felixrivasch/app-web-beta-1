import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InventoryAdjusmentComponent } from './inventory-adjusment.component';

describe('InventoryAdjusmentComponent', () => {
  let component: InventoryAdjusmentComponent;
  let fixture: ComponentFixture<InventoryAdjusmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InventoryAdjusmentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InventoryAdjusmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
