import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { LayoutService } from 'src/app/layout/service/app.layout.service';
import { PasswordRequest } from 'src/app/model/password-request';
import { AuthService } from 'src/app/service/auth.service';
import { Constants } from 'src/app/utilities/constants';
import { CustomValidators } from 'src/app/validator/sync/custom-validators';

@Component({
    templateUrl: './newpassword.component.html'
})
export class NewPasswordComponent implements OnInit {

    newPassword: string;
    confirmPassword: string;
    activationCode: string;
    createPasswordForm: FormGroup;

    constructor(private layoutService: LayoutService,
        private readonly activatedRoute: ActivatedRoute,
        private readonly authService: AuthService,
        private readonly messageService: MessageService,
        private readonly fb: FormBuilder,
        private readonly router: Router,
    ) { }

    ngOnInit(): void {
        this.activatedRoute.params.subscribe({
            next: (params: Params) => {
                this.activationCode = params['activationCode'];
                this.validateCode(this.activationCode);
            }
        });
    }

    builderForm() {
        this.createPasswordForm = this.fb.group({
            activationCode: ['', [Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150)]],
            newPassword: ['', [Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150)]],
            confirmPassword: ['', [Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150)]],
        }, {
            validators: [
                CustomValidators.password,
            ]
        });
    }

    rememberMe: boolean = false;

    get dark(): boolean {
        return this.layoutService.config.colorScheme !== 'light';
    }

    validateCode(activationCode: string) {
        this.authService.validateCode(activationCode).subscribe({
            next: (response) => {
                
            },
            error: (error: HttpErrorResponse) => {
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage);
            }
        })
    }

    activateAccount() {
        if (!this.newPassword || !this.confirmPassword) {
            this.showMsg('warn', 'Por favor, digite su nueva contraseña y confírmela');
            return;
        }
        if (this.newPassword != this.confirmPassword) {
            this.showMsg('warn', 'Las constraseñas no coinciden.');
            return;
        }
        const passwordRequest = {
            newPassword: this.newPassword,
            confirmPassword: this.confirmPassword,
            activeCode: this.activationCode,
        } as PasswordRequest
        this.authService.activateAccount(passwordRequest).subscribe({
            next: (response) => {
                this.showMsg('info', 'Su cuenta ha sido activada correctamente');
                setTimeout(() => {
                    this.router.navigate(['/auth/login']);
                }, 3000);
            },
            error: (error: HttpErrorResponse) => {
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage);
            }
        })
    }

    showMsg(type: 'info'|'warn'|'error'|'success', msg: string) {
        this.messageService.add({ key: 'tstActivateAccount', severity: type, summary: 'Activación de cuenta', detail: msg });
    }
}
