import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CategoryRoutingModule } from './category-routing.module';
import {CategoryComponent} from "./category.component";
import {SharedModule} from "../utilities/shared/shared.module";
import { ComponentsModule } from '../shared/components/components.module';


@NgModule({
  declarations: [CategoryComponent],
  imports: [
    CommonModule,
    CategoryRoutingModule,
    SharedModule,
    ComponentsModule
  ]
})
export class CategoryModule { }
