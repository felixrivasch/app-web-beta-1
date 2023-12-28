import {Component, OnInit} from '@angular/core';
import { Purchase } from 'src/app/model/purchase';
import { PurchaseExcel } from 'src/app/model/purchase-excel';
import { ExcelExportService } from 'src/app/service/excel-export.service';

@Component({
  selector: 'app-spent',
  templateUrl: './spent.component.html',
  styleUrls: ['./spent.component.scss']
})
export class SpentComponent implements OnInit {

    constructor(readonly excelExportService: ExcelExportService<Purchase, PurchaseExcel>,) { }


    ngOnInit(): void {
    }


}
