import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalDialogExcelGenerationComponent } from './modal-dialog-excel-generation/modal-dialog-excel-generation.component';
import { PrimeNgModule } from 'src/app/components/shared/primeng.module';
import {UserRegisterComponent} from "./user-register/user-register.component";
import {ProductPriceComponent} from "./product-price/product-price.component";

const COMPONENTS = [
    ModalDialogExcelGenerationComponent,
    UserRegisterComponent,
    ProductPriceComponent
]

@NgModule({
    declarations: [
        ...COMPONENTS
    ],
    imports: [
        CommonModule,
        PrimeNgModule
    ],
    exports: [
        ...COMPONENTS
    ]
})
export class ComponentsModule { }
