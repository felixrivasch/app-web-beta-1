import {Component, OnInit} from '@angular/core';
import { Purchase } from 'src/app/model/purchase';
import { PurchaseExcel } from 'src/app/model/purchase-excel';
import { ExcelExportService } from 'src/app/service/excel-export.service';

@Component({
  selector: 'app-purchase',
  templateUrl: './purchase.component.html',
  styleUrls: ['./purchase.component.scss']
})
export class PurchaseComponent implements OnInit {

    constructor(readonly excelExportService: ExcelExportService<Purchase, PurchaseExcel>,) { }


    ngOnInit(): void {
    }


}
