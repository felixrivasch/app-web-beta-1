import {Injectable} from '@angular/core';
import {HttpEvent, HttpInterceptor, HttpRequest, HttpResponse} from '@angular/common/http';
import {Observable, throwError} from 'rxjs';
import {catchError, map} from 'rxjs/operators';
import {MessageService} from 'primeng/api';
import {Router} from '@angular/router';
import {AuthService} from "../service/auth.service";
import {LoaderRequestService} from "../service/loader-request.service";



@Injectable()
export class LoaderInterceptor implements HttpInterceptor {

    constructor(public auth: AuthService, private readonly messageService: MessageService,
        private readonly loaderService: LoaderRequestService, private readonly router: Router) { }

    intercept(request: HttpRequest<any>, next: any): Observable<any> {
        let hideLoader;
        if (this.auth.getToken()) {
            request = request.clone({
                setHeaders: {
                    Authorization: `${this.auth.getToken()}`
                }
            });
        }

        if (!hideLoader) {
            this.showLoader();
        }

        return next.handle(request).pipe(
            map((event: HttpEvent<any>) => {
                if (event instanceof HttpResponse) {
                    this.onEnd();
                }
                return event;
            }),
            catchError((errorResponse: any) => {
                this.onEnd();
                this.validateError(errorResponse);
                return throwError(errorResponse);

            }));

    }

    validateError(errorResponse: any) {

        if (errorResponse && errorResponse.error && errorResponse.error['message']) {
            this.messageService.add({ severity: 'error', summary: 'Error', detail: errorResponse.error['message'] });
        } else {
            if (errorResponse) {
                if (errorResponse.error !==null) {
                    this.messageService.add({ severity: 'error', summary: 'Error', detail: errorResponse.error.message });
                }

                if (errorResponse.status === 401) {
                    this.router.navigateByUrl('/auth');
                }
            } else {
                this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Ocurrió un error' });
            }
        }

    }


    private onEnd(): void {
        this.hideLoader();
    }

    private showLoader(): void {
        this.loaderService.show();
    }

    private hideLoader(): void {
        this.loaderService.hide();
    }
}
