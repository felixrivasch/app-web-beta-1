import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { LayoutService } from 'src/app/layout/service/app.layout.service';
import { LoginResponse } from 'src/app/model/login-response';
import { AuthService } from 'src/app/service/auth.service';
import { LocalStorageService } from 'src/app/service/local-storage.service';

@Component({
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

    loginResponse!: LoginResponse;
    username: string;
    password: string;
    isSaveCredentials: boolean;
    rememberMe: boolean = false;
    loading: boolean = false;

    constructor(private readonly layoutService: LayoutService, private readonly router: Router,
        private readonly loginService: AuthService, private readonly messageService: MessageService,
        private readonly localStorageService: LocalStorageService) { }

    ngOnInit(): void {
        const username = this.localStorageService.get('username');
        const password = this.localStorageService.getDecrypt('password');
        if (username && password) {
            this.isSaveCredentials = true;
            this.username = username;
            this.password = password;
        }
    }

    get dark(): boolean {
        return this.layoutService.config.colorScheme !== 'light';
    }

    login() {
        if (!this.username || !this.password) {
            this.showMsg('info', 'Ingrese usuario y contraseña', 'Usuario');
        } else {
            this.loading = true;
            this.loginService.login(this.username.trim(), this.password.trim()).subscribe(
                (data: LoginResponse) => {
                    if (data != null) {
                        this.loginResponse = {};
                        this.loginResponse = data;
                        this.localStorageService.set('user', data);
                        this.localStorageService.set('sucursal', data.user.sucursals[0])
                        this.router.navigateByUrl(this.loginResponse.user.route);
                    }
                    this.loading = false;
                },
                (error) => {
                    if (error.status === 401) {
                        this.showMsg('error', 'Usuario y/o contraseña incorrectos', 'Usuario');

                    } else {
                        const errorMessage = error?.error?.message !== undefined ? error.error.message : 'No se pudo procesar la petición. Error ' + error.status;
                        this.showMsg('error', errorMessage, 'Usuario');
                    }
                    this.loading = false;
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
        this.messageService.add({ key: 'tstLogin', severity: type, summary: title, detail: msg });
    }
}
