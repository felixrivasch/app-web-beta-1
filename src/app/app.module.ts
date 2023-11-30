import { NgModule } from '@angular/core';
import {CommonModule, DatePipe, HashLocationStrategy, LocationStrategy} from '@angular/common';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AppLayoutModule } from './layout/app.layout.module';
import { ConfirmationService, MessageService } from 'primeng/api';
import { LocalStorageService } from './service/local-storage.service';
import {HTTP_INTERCEPTORS, HttpClient} from '@angular/common/http';
import { LoaderInterceptor } from './config/loader-interceptor';
import { AuthService } from './service/auth.service';
import {TranslateHttpLoader} from "@ngx-translate/http-loader";
import {TranslateLoader, TranslateModule} from '@ngx-translate/core';
import { LoaderComponent } from './layout/loader/loader.component';
import { NgxSpinnerModule } from 'ngx-spinner';

@NgModule({
    declarations: [
        AppComponent,
        LoaderComponent,
    ],
    imports: [
        CommonModule,
        AppRoutingModule,
        AppLayoutModule,
        NgxSpinnerModule,
        TranslateModule.forRoot({
            loader: {
                provide: TranslateLoader,
                useFactory: httpTranslateLoader,
                deps: [HttpClient]
            }
        }),
    ],
    providers: [
        { provide: LocationStrategy, useClass: HashLocationStrategy },
        {
            provide: HTTP_INTERCEPTORS,
            useClass: LoaderInterceptor,
            multi: true
        },
        MessageService,
        ConfirmationService,
        LocalStorageService,
        AuthService,
        DatePipe
    ],
    bootstrap: [AppComponent]
})
export class AppModule { }
export function httpTranslateLoader(http: HttpClient): any {
    return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}
