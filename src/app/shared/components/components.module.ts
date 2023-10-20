import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalDialogExcelGenerationComponent } from './modal-dialog-excel-generation/modal-dialog-excel-generation.component';
import { PrimeNgModule } from 'src/app/components/shared/primeng.module';
import {UserRegisterComponent} from "./user-register/user-register.component";
import {ProductPriceComponent} from "./product-price/product-price.component";
import { AccessProfileService } from 'src/app/service/access-profile.service';
import { DocumentTypeService } from 'src/app/service/document-type.service';

const COMPONENTS = [
    ModalDialogExcelGenerationComponent,
    UserRegisterComponent,
    ProductPriceComponent
]

@NgModule({
    declarations: [
        ...COMPONENTS
    ],
    providers: [
        AccessProfileService,
        DocumentTypeService,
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
