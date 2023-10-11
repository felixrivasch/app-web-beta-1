import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalDialogExcelGenerationComponent } from './modal-dialog-excel-generation/modal-dialog-excel-generation.component';
import { PrimeNgModule } from 'src/app/components/shared/primeng.module';

const COMPONENTS = [
    ModalDialogExcelGenerationComponent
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
