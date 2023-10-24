import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {UserRoutingModule} from './user-routing.module';
import {UserComponent} from "./user.component";

import {UserService} from "../../service/user.service";
import {PrimeNgModule} from "../shared/primeng.module";
import {ComponentsModule} from "../../shared/components/components.module";
import {AccessProfileService} from "../../service/access-profile.service";
import {DocumentTypeService} from "../../service/document-type.service";
import { UbigeeService } from 'src/app/service/ubigee.service';


@NgModule({
  declarations: [UserComponent],
    imports: [
        CommonModule,
        UserRoutingModule,
        PrimeNgModule,
        ComponentsModule
    ],
    providers: [
        UserService,
        AccessProfileService,
        DocumentTypeService,
        UbigeeService,
    ]
})
export class UserModule { }
