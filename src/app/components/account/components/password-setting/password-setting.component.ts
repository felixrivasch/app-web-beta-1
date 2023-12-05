import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { LoginResponse } from 'src/app/model/login-response';
import { LocalStorageService } from 'src/app/service/local-storage.service';
import { UserService } from 'src/app/service/user.service';
import { Constants } from 'src/app/utilities/constants';
import { MessageValidators } from 'src/app/validator/message-validators';
import { CustomValidators } from 'src/app/validator/sync/custom-validators';

@Component({
  selector: 'app-password-setting',
  templateUrl: './password-setting.component.html',
  styleUrls: ['./password-setting.component.scss']
})
export class PasswordSettingComponent {
    passwordForm: FormGroup;
    documentTypes: DocumentType[] = [];

    constructor(private readonly fb: FormBuilder,
        private readonly messageService: MessageService,
        private readonly userService: UserService,
        private readonly localStorageService: LocalStorageService,
    ) {
        
    }

    ngOnInit(): void {
        this.builderForm();
    }

    builderForm() {
        this.passwordForm = this.fb.group({
            currentPassword: ['', [Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150)]],
            newPassword: ['', [Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150)]],
            confirmPassword: ['', [Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150)]],
        }, {
            validators: [
                CustomValidators.password,
            ]
        });
    }

    get user() {
        const user = this.localStorageService.get('user') as LoginResponse;
        return user.user;
    }

    get isInvalidForm(): boolean {
        if (this.passwordForm.invalid) {
            this.passwordForm.markAllAsTouched();
            this.showMsg('warn', 'Por favor, ingrese los datos de forma correcta.')
        }
        return this.passwordForm.invalid;
    }

    get isPristineForm(): boolean {
        if (this.passwordForm.pristine) {
            this.showMsg('info', 'Por favor, edite al menos un campo.')
        }
        return this.passwordForm.pristine;
    }

    update() {
        if(this.isInvalidForm) return;
        if(this.isPristineForm) return;
        this.userService.changePassword(this.passwordForm.value).subscribe({
            next: (person) => {
                this.showMsg('success', 'Constraseña actualizada correctamente');
                this.passwordForm.reset();
            },
            error: (error: any) => {
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage);
            }
        });
    }

    cancel() {
        this.passwordForm.reset();
    }

    isValidField(field: string | number) {
        return MessageValidators.show(this.passwordForm, field);
    }

    getFieldMessageError(field: string | number): string | null {
        return MessageValidators.message(this.passwordForm, field);
    }

    showMsg(type: 'info' | 'warn' | 'error' | 'success', msg: string) {
        this.messageService.add({ key: 'tstPasswordUpdate', severity: type, summary: 'Contraseña', detail: msg });
    }

}
