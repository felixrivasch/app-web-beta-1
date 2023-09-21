import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalDialogExcelGenerationComponent } from './modal-dialog-excel-generation.component';

describe('ModalDialogExcelGenerationComponent', () => {
  let component: ModalDialogExcelGenerationComponent;
  let fixture: ComponentFixture<ModalDialogExcelGenerationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalDialogExcelGenerationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalDialogExcelGenerationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
