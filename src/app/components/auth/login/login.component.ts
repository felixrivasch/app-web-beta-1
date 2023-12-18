import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { LayoutService } from 'src/app/layout/service/app.layout.service';
import { LoginResponse } from 'src/app/model/login-response';
import { AuthService } from 'src/app/service/auth.service';
import { ConfigService } from 'src/app/service/config.service';
import { DocumentTypeService } from 'src/app/service/document-type.service';
import { LocalStorageService } from 'src/app/service/local-storage.service';
import { SucursalService } from 'src/app/service/sucursal.service';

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

    constructor(private readonly layoutService: LayoutService, private readonly router: Router,
        private readonly loginService: AuthService, private readonly messageService: MessageService,
        private readonly localStorageService: LocalStorageService,
        private readonly configService: ConfigService,
        private readonly documentTypeService: DocumentTypeService,
        private readonly sucursalService: SucursalService,

    ) { }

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
            this.loginService.login(this.username.trim(), this.password.trim()).subscribe(
                (data: LoginResponse) => {
                    if (data != null) {
                        this.loginResponse = {};
                        this.loginResponse = data;
                        this.localStorageService.set('user', data);
                        this.localStorageService.set('sucursal', data.user.sucursals[0])
                        this.router.navigateByUrl(this.loginResponse.user.route);
                    }
                    this.loadConfig();
                },
                (error) => {
                    if (error.status === 401) {
                        this.showMsg('error', 'Usuario y/o contraseña incorrectos', 'Usuario');

                    } else {
                        const errorMessage = error?.error?.message !== undefined ? error.error.message : 'No se pudo procesar la petición. Error ' + error.status;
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

    loadConfig() {
        this.loadDocumentsType();
        this.loadSucursals();
    }

    loadDocumentsType() {
        this.documentTypeService.findAll().subscribe({
            next: (documentTypes) => {
                this.configService.documentsType = documentTypes;
            },
            error: (error) => {
                this.showMsg('error', 'Ocurrió un problema al cargar los tipos de documento', 'Tipo de documento');
            } 
        })
    }

    loadSucursals() {
        this.sucursalService.findByCompany().subscribe({
            next: (sucursals) => {
                this.configService.sucursalsByCompany = sucursals;
            },
            error: (error) => {
                this.showMsg('error', 'Ocurrió un problema al cargar las sucursales', 'Tipo de documento');
            } 
        })
    }

    loadSucursalsByIdCompany() {
        const loginResponse = this.localStorageService.get('user') as LoginResponse;
        const idCompany = loginResponse.user.idCompany;
        this.sucursalService.findByIdCompany(idCompany).subscribe({
            next: (sucursals) => {
                this.configService.sucursalsByIdCompany = sucursals;
            },
            error: (error) => {
                this.showMsg('error', 'Ocurrió un problema al cargar las sucursales', 'Tipo de documento');
            } 
        })
    }

    showMsg(type: 'info'|'warn'|'error'|'success', msg: string, title: string) {
        this.messageService.add({ key: 'tstLogin', severity: type, summary: title, detail: msg });
    }
}
