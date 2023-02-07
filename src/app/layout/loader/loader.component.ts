import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import {NgxSpinnerService} from "ngx-spinner";
import {LoaderState} from "../../model/loader-state";
import {LoaderRequestService} from "../../service/loader-request.service";


@Component({
    selector: 'app-loader',
    templateUrl: './loader.component.html',
    styleUrls: ['./loader.component.css']
})
export class LoaderComponent implements OnInit, OnDestroy {
    show = false;
    private subscription: Subscription | undefined;

    constructor(private readonly loaderService: LoaderRequestService, private readonly spinner: NgxSpinnerService) { }
    ngOnInit() {
        this.subscription = this.loaderService.loaderState
            .subscribe((state: LoaderState) => {
                if (state.show) {
                    this.spinner.show();
                } else {
                    this.spinner.hide();
                }
            });
    }
    ngOnDestroy() {
        if (this.subscription) {
            this.subscription.unsubscribe();
        }

    }

}
