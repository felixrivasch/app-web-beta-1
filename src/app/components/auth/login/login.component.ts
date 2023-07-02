import { Component } from '@angular/core';
import { LayoutService } from 'src/app/layout/service/app.layout.service';
import {LoginResponse} from "../../../model/login-response";
import {Router} from "@angular/router";
import {LocalStorageService} from "../../../service/local-storage.service";
import {MessageService} from "primeng/api";
import {AuthService} from "../../../service/auth.service";

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styles: [`
        :host ::ng-deep .p-password input {
            width: 100%;
            padding:1rem;
        }

        :host ::ng-deep .pi-eye{
            transform:scale(1.6);
            margin-right: 1rem;
            color: var(--primary-color) !important;
        }

        :host ::ng-deep .pi-eye-slash{
            transform:scale(1.6);
            margin-right: 1rem;
            color: var(--primary-color) !important;
        }
    `]
})
export class LoginComponent {

    valCheck: string[] = ['remember'];

    password!: string;
    username!: string;
    loginResponse!: LoginResponse;

    constructor(public layoutService: LayoutService, private router: Router, private readonly loginService: AuthService,
                private messageService: MessageService, private localStorageService: LocalStorageService ) { }

    login() {
        if (!this.username || !this.password) {
            this.showMsg('info', 'Ingrese usuario y contraseña', 'Usuario');
        } else {
            this.loginService.login(this.username.trim(), this.password.trim()).subscribe(
                (data: LoginResponse) => {
                    if (data != null) {
                        this.loginResponse = new LoginResponse();
                        this.loginResponse = data;
                        this.localStorageService.set('user', data);
                        this.localStorageService.set('sucursal', data.user.sucursals[0])
                        // @ts-ignore
                        this.router.navigateByUrl("/main")
                    }
                },
                (error) => {
                    if (error.status === 401) {
                        this.showMsg('error', 'Usuario y/o contraseña incorrectos', 'Usuario');

                    } else {
                        const errorMessage = error.error.message !== undefined ? error.error.message : 'No se pudo procesar la petición. Error ' + error.status;
                        this.showMsg('error', errorMessage, 'Usuario');
                    }
                    console.log(error)
                });
        }

    }

    showMsg(type: string, msg: string, title: string) {
        this.messageService.add({ key: 'tst', severity: type, summary: title, detail: msg });
    }
}
