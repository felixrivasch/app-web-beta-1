import { Component, OnInit } from '@angular/core';
import { MenuItem, SelectItem } from 'primeng/api';
import { DataView } from 'primeng/dataview';
import { map } from 'rxjs';
import { Sucursal } from 'src/app/model/sucursal';
import { SucursalService } from 'src/app/service/sucursal.service';

@Component({
  selector: 'app-setting',
  templateUrl: './setting.component.html',
  styleUrls: ['./setting.component.scss']
})
export class SettingComponent implements OnInit {
    items: MenuItem[];

    sucursals: Sucursal[] = [];

    sortOptions: SelectItem[] = [];

    sortOrder: number = 0;

    sortField: string = '';

    sourceCities: any[] = [];

    targetCities: any[] = [];

    orderCities: any[] = [];

    constructor(private sucursalService: SucursalService) { }

    ngOnInit() {
        this.getItemTitle();

        this.sucursalService.findAll()
        .pipe(map(sucursals => {
            return sucursals.map(sucursal => {
                sucursal.image = 'temp.jpg';
                return sucursal;
            })
        }))
        .subscribe(data => this.sucursals = data);

        this.sortOptions = [
            { label: 'Price High to Low', value: '!price' },
            { label: 'Price Low to High', value: 'price' }
        ];
    }

    getItemTitle(){
        this.items = [
            {label: 'Configuración Inicial', icon: 'pi pi-fw pi-cog'},
        ];
    }

    onSortChange(event: any) {
        const value = event.value;

        if (value.indexOf('!') === 0) {
            this.sortOrder = -1;
            this.sortField = value.substring(1, value.length);
        } else {
            this.sortOrder = 1;
            this.sortField = value;
        }
    }

    onFilter(dv: DataView, event: Event) {
        dv.filter((event.target as HTMLInputElement).value);
    }
}
