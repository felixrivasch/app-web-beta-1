import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {UserRegisterComponent} from './user-register/user-register.component';
import {SharedModule} from '../../utilities/shared/shared.module';
import {ProductPriceComponent} from "./product-price/product-price.component";
import { ModalDialogExcelGenerationComponent } from './modal-dialog-excel-generation/modal-dialog-excel-generation.component';

const COMPONENTS = [
    UserRegisterComponent,
    ProductPriceComponent,
    ModalDialogExcelGenerationComponent
]

@NgModule({
  declarations: [
    ...COMPONENTS
  ],
  imports: [
    CommonModule,
    SharedModule
  ],
  exports: [
    ...COMPONENTS
  ]
})
export class ComponentsModule { }
