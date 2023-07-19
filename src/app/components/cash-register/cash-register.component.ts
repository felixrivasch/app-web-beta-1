import { Component, OnInit } from '@angular/core';
import { SaleStation } from 'src/app/model/sale-station';
import { Sucursal } from 'src/app/model/sucursal';
import { CashRegisterService } from 'src/app/service/cash-register.service';
import { LocalStorageService } from 'src/app/service/local-storage.service';

@Component({
    selector: 'app-cash-register',
    templateUrl: './cash-register.component.html',
    styleUrls: ['./cash-register.component.scss']
})
export class CashRegisterComponent implements OnInit {

    saleStation: SaleStation;
    sucursal: Sucursal;
    startDate: Date;

    constructor(private readonly localStorageService: LocalStorageService,
                private readonly cashRegisterService: CashRegisterService) { }

    ngOnInit(): void {
        this.saleStation = this.localStorageService.get('saleStation');
        this.sucursal = this.localStorageService.get('sucursal');
    }

    apertura() {
        const bodyCashRegister = {
            sucursal: this.sucursal,
            saleStation: this.saleStation,
            starDate: this.startDate
        }

        this.cashRegisterService.regiter(bodyCashRegister).subscribe({
            next: (resp: any) => {
                console.log('resp: ', resp);
                
            },
            error: (error: any) => {
                console.log('error: ', error);
                
            }
        })
    }
}
