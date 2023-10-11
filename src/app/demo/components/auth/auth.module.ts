import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthRoutingModule } from './auth-routing.module';
import { AuthService } from 'src/app/service/auth.service';

@NgModule({
    declarations: [],
    imports: [
        CommonModule,
        AuthRoutingModule
    ]
})
export class AuthModule { }
