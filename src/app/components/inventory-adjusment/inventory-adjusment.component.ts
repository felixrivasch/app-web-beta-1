import {Component, OnInit, ViewChild} from '@angular/core';
import {LazyLoadEvent, MenuItem, MessageService} from "primeng/api";
import {InventoryAdjusment} from "../../model/inventory-adjusment";
import {InventoryAdjusmentService} from "../../service/inventory-adjusment.service";
import {Sucursal} from "../../model/sucursal";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {ProductService} from "../../service/product.service";
import {Product} from "../../model/product";
import {Table, TableLazyLoadEvent} from "primeng/table";
import {InventoryMovementType} from "../../enum/inventory.enum";
import {Constants} from "../../utilities/constants";


@Component({
  selector: 'app-inventory-adjusment',
  templateUrl: './inventory-adjusment.component.html',
  styleUrls: ['./inventory-adjusment.component.scss']
})
export class InventoryAdjusmentComponent implements OnInit {
    totalRecords: number;
    perPage = 10;
    lazyLoadEvent: TableLazyLoadEvent;
    cols: any[];
    dialog: boolean;
    items: MenuItem[];
    inventoriesAdjusment: InventoryAdjusment[] = [];
    sucursal: Sucursal;
    modelForm: FormGroup;
    products: Product[] =[];
    movements = Object.keys(InventoryMovementType).map(key => ({ value: key, label: InventoryMovementType[key] }));
    @ViewChild('dt1') pTable: Table;
  constructor(private readonly inventoryAdjusmentService: InventoryAdjusmentService, private readonly productService: ProductService,
              public fb: FormBuilder, private readonly messageService: MessageService) { }

  ngOnInit(): void {
      this.sucursal = JSON.parse(localStorage.getItem('sucursal'));
      this.getItemTitle();
      this.buildColsTable();
      this.loadProducts();
  }

    builderForm() {
        this.modelForm = this.fb.group({
            product: [null, [ Validators.required ]],
            amount: [ null, [Validators.required]],
            movement: [null, [Validators.required]],
            observation: [null]
        });
    }

    get product() {
        return this.modelForm.get('product');
    }

    buildColsTable() {
        this.cols = [
            { field: 'actions', header: '#', width: '5rem', minWidth: '5rem' },
            { field: 'createdAt', header: 'Fecha registro', width: '20rem', minWidth: '10rem' },
            { field: 'product', header: 'Producto', width: '28rem', minWidth: '13rem' },
            { field: 'inventoryMovementType', header: 'Tipo Movimiento', width: '28rem', minWidth: '13rem' },
            { field: 'inventoryMovementConcept', header: 'Concepto', width: '28rem', minWidth: '13rem' },
            { field: 'quantity', header: 'Cantidad', width: '28rem', minWidth: '13rem' },
            { field: 'stock', header: 'Stock', width: '28rem', minWidth: '13rem' },
            { field: 'oldStock', header: 'Stock anterior', width: '28rem', minWidth: '13rem' },
            { field: 'observation', header: 'Observacíon', width: '28rem', minWidth: '13rem' },
            { field: 'actions', header: '', width: '10rem', minWidth: '9rem' }
        ];
    }

    loadProducts() {
        this.productService.findAll('').subscribe({
            next: (products) => {
                this.products = products;
            }
        })
    }

    getItemTitle(){
        this.items = [
            {label: 'Ajuste de Inventario', icon: 'pi pi-fw pi-cog'},
        ];
    }

    open(){
      this.builderForm();
      this.dialog = true;
    }

    refreshTable(){
        if (this.lazyLoadEvent) {
            this.loadLazy(this.lazyLoadEvent);
        }
    }

    hideDialog() {
        this.dialog = false;
    }


    loadLazy(event: TableLazyLoadEvent) {
        let params = [];
        this.lazyLoadEvent = event;
        this.perPage = event.rows;
        const pageNumber = event.first / this.perPage;

        params.push(`pageNumber=${pageNumber}`);
        params.push(`perPage=${this.perPage}`);

        if (event.sortField) {
            params.push(`sortField=${event.sortField}`);
            params.push(`sortOrder=${event.sortOrder}`);
        } else{
            params.push(`sortOrder=${-1}`);
            params.push(`sortField=createdAt`);
        }
        if (this.sucursal !== undefined) {
            params.push(`sucursal_id=${this.sucursal.id}`);
        }

       // params = params.concat(this.filterParams);

        this.inventoryAdjusmentService.findAllPage(params.join('&')).subscribe(data => {
                this.inventoriesAdjusment = data['content'];
                this.totalRecords = data['totalElements'];
            },
            error => {
                this.inventoriesAdjusment = [];
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage);
            });
    }

    save() {

    }

    exportExcel() {

    }

    showMsg(type: string, msg: string) {
        this.messageService.add({ key: 'tst', severity: type, summary: 'Ajuste de Inventario', detail: msg });
    }
}
