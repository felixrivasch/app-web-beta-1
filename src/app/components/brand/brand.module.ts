import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BrandRoutingModule } from './brand-routing.module';
import { BrandComponent } from './brand.component';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ReactiveFormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { TableModule } from 'primeng/table';
import { TabMenuModule } from 'primeng/tabmenu';
import { MessageModule } from 'primeng/message';
import { ToastModule } from 'primeng/toast';
import { PrimeNgModule } from '../shared/primeng.module';
import { BrandService } from 'src/app/service/brand.service';
import { ComponentsModule } from 'src/app/shared/components/components.module';


@NgModule({
    declarations: [BrandComponent],
    imports: [
        CommonModule,
        ReactiveFormsModule,
        BrandRoutingModule,
        ConfirmDialogModule,
        DialogModule,
        TableModule,
        TabMenuModule,
        MessageModule,
        ToastModule,
        PrimeNgModule,
        ComponentsModule
    ],
    providers: [
        BrandService,
    ]
})
export class BrandModule { }
