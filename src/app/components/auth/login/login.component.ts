import { Component, OnInit } from '@angular/core';
import { LayoutService } from 'src/app/layout/service/app.layout.service';
import {LoginResponse} from "../../../model/login-response";
import {Router} from "@angular/router";
import {LocalStorageService} from "../../../service/local-storage.service";
import {MessageService} from "primeng/api";
import {AuthService} from "../../../service/auth.service";
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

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
export class LoginComponent implements OnInit{

    loginResponse!: LoginResponse;
    username: string;
    password: string;
    isSaveCredentials: boolean;

    constructor(public layoutService: LayoutService, private router: Router, private readonly loginService: AuthService,
                private messageService: MessageService, private localStorageService: LocalStorageService ) {
                }

    ngOnInit(): void {
        const username = this.localStorageService.get('username');
        const password = this.localStorageService.getDecrypt('password');
        if (username && password) {
            this.isSaveCredentials = true;
            this.username = username;
            this.password = password;
        }
    }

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
                        this.router.navigateByUrl(data.user.route)
                    }
                },
                (error) => {
                    if (error.status === 401) {
                        this.showMsg('error', 'Usuario y/o contraseña incorrectos', 'Usuario');

                    } else {
                        const errorMessage = error.error.message !== undefined ? error.error.message : 'No se pudo procesar la petición. Error ' + error.status;
                        this.showMsg('error', errorMessage, 'Usuario');
                    }
                });
        }

    }

    onChangeIsSaveCredentials(isSaveCredentials: boolean) {
        if (isSaveCredentials && this.username && this.password) {
            this.localStorageService.set('username', this.username.trim());
            this.localStorageService.setEncrypt('password', this.password.trim());
        }
        if (!isSaveCredentials) {
            this.localStorageService.removeItem('username');
            this.localStorageService.removeItem('password');
        }
    }

    showMsg(type: string, msg: string, title: string) {
        this.messageService.add({ key: 'tst', severity: type, summary: title, detail: msg });
    }
}
