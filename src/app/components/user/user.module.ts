import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UserRoutingModule } from './user-routing.module';
import {UserComponent} from "./user.component";
import {SharedModule} from "../utilities/shared/shared.module";
import {FieldsetModule} from "primeng/fieldset";


@NgModule({
  declarations: [UserComponent],
    imports: [
        CommonModule,
        UserRoutingModule,
        SharedModule,
        FieldsetModule
    ]
})
export class UserModule { }
