import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MenuItem } from 'primeng/api';

interface City {
    name: string,
    code: string
}

@Component({
  selector: 'app-account-profile',
  templateUrl: './account-profile.component.html',
  styleUrls: ['./account-profile.component.scss']
})
export class AccountProfileComponent implements OnInit{

    constructor(private readonly router: Router) {

    }

    items: MenuItem[];

    selectedCity!: City;
    
    ngOnInit() {
        this.items = [
            {label: 'Perfil', icon: 'pi pi-user', routerLink: 'profile'},
            {label: 'Constraseña', icon: 'pi pi-lock', routerLink: 'password'},
            {label: 'Otros Datos', icon: 'pi pi-user', routerLink: 'others'},
        ];
    }
    
    go(routerLink: string[]) {
        console.log('routerLink', routerLink);
        
        
    }
}
