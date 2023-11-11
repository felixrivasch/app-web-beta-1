import { Component, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { SubscriptionStatus } from 'src/app/enum/subscription-status';
import { LoginResponse } from 'src/app/model/login-response';
import { UserSummary } from 'src/app/model/userSummary';
import { LocalStorageService } from 'src/app/service/local-storage.service';

@Component({
  selector: 'app-account',
  templateUrl: './account.component.html',
  styleUrls: ['./account.component.scss']
})
export class AccountComponent implements OnDestroy{

    constructor(private readonly router: Router,
        private readonly localStorageService: LocalStorageService,
        ) {
    }

    items: MenuItem[];
    
    ngOnInit() {
        this.items = [
            {label: 'Perfil', icon: 'pi pi-user', routerLink: 'main/account/person-setting'},
            {label: 'Constraseña', icon: 'pi pi-lock', routerLink: 'main/account/password-setting'},
            // {label: 'Otros Datos', icon: 'pi pi-user', routerLink: 'others'},
        ];
    }
    
    get user() {
        const user = this.localStorageService.get('user') as LoginResponse;
        return user.user;
    }

    go(routerLink: string) {
        console.log('routerLink', routerLink);
        this.router.navigate([routerLink]);        
    }
    ngOnDestroy() {
    }
}
