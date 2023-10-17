import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {CategoryRoutingModule} from './category-routing.module';
import {CategoryComponent} from "./category.component";

import {CategoryService} from "../../service/category.service";
import {PrimeNgModule} from "../shared/primeng.module";
import {ComponentsModule} from "../../shared/components/components.module";


@NgModule({
  declarations: [CategoryComponent],
  imports: [
    CommonModule,
    CategoryRoutingModule,
    PrimeNgModule,
    ComponentsModule
  ],
    providers: [
        CategoryService,

    ]
})
export class CategoryModule { }
