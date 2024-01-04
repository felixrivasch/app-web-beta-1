import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SpentComponent } from "./spent.component";
import {AuthGuard} from "../../config/auth.guard";
import { RegisterSpentComponent } from './components/register-spent/register-spent.component';
import { ShowSpentComponent } from './components/show-spent/show-spent.component';
import { ResourceComponent } from './components/resource/resource.component';

const routes: Routes = [
    { 
        path: '', component: SpentComponent,
        children: [
            { path: 'resource', component: ResourceComponent },
            { path: 'show-spent', component: ShowSpentComponent },
            { path: 'register-spent', component: RegisterSpentComponent },
        ]
    },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SpentRoutingModule { }
