import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { NgxSpinnerService } from "ngx-spinner";
import { LoaderRequestService } from 'src/app/service/loader-request.service';
import { LoaderState } from 'src/app/model/loader-state';


@Component({
    selector: 'app-loader',
    templateUrl: './loader.component.html',
    styleUrls: ['./loader.component.scss']
})
export class LoaderComponent implements OnInit, OnDestroy {
    show = false;
    private subscription: Subscription;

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
        this.subscription.unsubscribe();
    }

}
