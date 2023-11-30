import { Component } from '@angular/core';
import { LayoutService } from './service/app.layout.service';
import { LocalStorageService } from '../service/local-storage.service';
import { Router } from '@angular/router';
import { LoginResponse } from '../model/login-response';
import { UserSummary } from '../model/userSummary';
import { FileService } from '../service/file.service';

@Component({
    selector: 'app-profilemenu',
    templateUrl: './app.profilesidebar.component.html'
})
export class AppProfileSidebarComponent {
    constructor(public layoutService: LayoutService,
                private readonly localStorageService: LocalStorageService,
                private readonly router: Router,
                protected readonly fileService: FileService,
                ) {
    }

    get user() {
        const user = this.localStorageService.get('user') as LoginResponse;
        return user.user;
    }

    goAccount() {
        this.router.navigate(['main/account']);
        this.visible = false;
    }

    get visible(): boolean {
        return this.layoutService.state.profileSidebarVisible;
    }

    set visible(_val: boolean) {
        this.layoutService.state.profileSidebarVisible = _val;
    }

    logout() {
        this.localStorageService.removeItem('sucursal');
        this.localStorageService.removeItem('saleStation');
        this.localStorageService.removeItem('user');
        this.localStorageService.removeItem('saleDetails');
        this.localStorageService.removeItem('purchaseDetails');
        this.router.navigate(['/auth']);
    }

}

