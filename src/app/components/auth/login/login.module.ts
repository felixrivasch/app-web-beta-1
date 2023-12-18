import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginRoutingModule } from './login-routing.module';
import { LoginComponent } from './login.component';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { FormsModule } from '@angular/forms';
import { AppConfigModule } from 'src/app/layout/config/app.config.module';
import { LoginResponse } from 'src/app/model/login-response';
import { LocalStorageService } from 'src/app/service/local-storage.service';
import { ToastModule } from 'primeng/toast';
import { AuthService } from 'src/app/service/auth.service';
import { DocumentTypeService } from 'src/app/service/document-type.service';
import { AccessProfileService } from 'src/app/service/access-profile.service';

@NgModule({
    imports: [
        CommonModule,
        LoginRoutingModule,
        ButtonModule,
        InputTextModule,
        CheckboxModule,
        FormsModule,
        AppConfigModule,
        ToastModule,
    ],
    providers: [
        DocumentTypeService,
        AccessProfileService,
    ],
    declarations: [LoginComponent],
})
export class LoginModule {
}
