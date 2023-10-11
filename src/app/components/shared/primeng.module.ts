import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InputTextModule } from 'primeng/inputtext';
import {ButtonModule} from "primeng/button";
import {CheckboxModule} from "primeng/checkbox";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {PasswordModule} from "primeng/password";
import {ToastModule} from "primeng/toast";
import {ConfirmDialogModule} from "primeng/confirmdialog";
import {InputNumberModule} from 'primeng/inputnumber';
import {TableModule} from 'primeng/table';
import {ToolbarModule} from 'primeng/toolbar';
import {DialogModule} from "primeng/dialog";
import {InputSwitchModule} from "primeng/inputswitch";
import {DropdownModule} from "primeng/dropdown";
import {MultiSelectModule} from "primeng/multiselect";
import {AutoCompleteModule} from 'primeng/autocomplete';
import {FieldsetModule} from "primeng/fieldset";
import {InputMaskModule} from "primeng/inputmask";
import { CalendarModule } from 'primeng/calendar';
import {DividerModule} from "primeng/divider";
import {PanelModule} from "primeng/panel";
import {TabMenuModule} from 'primeng/tabmenu';
import { SelectButtonModule } from 'primeng/selectbutton';
import { MessagesModule } from 'primeng/messages';
import { MessageModule } from 'primeng/message';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { ProgressBarModule } from 'primeng/progressbar';
import { TabViewModule } from 'primeng/tabview';
import {FileUploadModule} from "primeng/fileupload";
import {OverlayPanelModule} from 'primeng/overlaypanel';
import { ImageModule } from 'primeng/image';

const MODULES = [
    CommonModule,
    ButtonModule,
    CheckboxModule,
    InputTextModule,
    FormsModule,
    PasswordModule,
    ToastModule,
    ConfirmDialogModule,
    InputNumberModule,
    TableModule,
    ToolbarModule,
    DialogModule,
    ReactiveFormsModule,
    InputSwitchModule,
    MultiSelectModule,
    DropdownModule,
    AutoCompleteModule,
    FieldsetModule,
    InputMaskModule,
    CalendarModule,
    TabMenuModule,
    PanelModule,
    DividerModule,
    SelectButtonModule,
    MessagesModule,
    MessageModule,
    BreadcrumbModule,
    ProgressBarModule,
    TabViewModule,
    FileUploadModule,
    OverlayPanelModule,
    ImageModule
]
@NgModule({
    imports: [
        ...MODULES
    ], exports: [
        ...MODULES
    ]
})
export class PrimeNgModule { }
