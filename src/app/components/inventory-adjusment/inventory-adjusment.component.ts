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
import { ConfigService } from 'src/app/service/config.service';
import { InventoryAdjusmentDetail } from 'src/app/model/inventory-adjusment-detail';
import { MessageValidatorService } from 'src/app/validator/message-validator.service';
import { CustomValidators } from 'src/app/validator/sync/custom-validators';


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
    inventorieAdjusment: InventoryAdjusment = {};
    protected m: MessageValidatorService;

  constructor(private readonly inventoryAdjusmentService: InventoryAdjusmentService, private readonly productService: ProductService,
              public fb: FormBuilder, private readonly messageService: MessageService,
              public readonly configService: ConfigService,
              
              ) { }

  ngOnInit(): void {
      this.sucursal = JSON.parse(localStorage.getItem('sucursal'));
      this.getItemTitle();
      this.buildColsTable();
      this.loadProducts();
      this.changeSucursal();
  }

    builderForm() {
        this.modelForm = this.fb.group({
            product: [null, [ Validators.required]],
            amount: [ null, [Validators.required, CustomValidators.number]],
            movement: [null, [Validators.required]],
            observation: [null, [CustomValidators.whiteSpaces]]
        });
        this.m = new MessageValidatorService(this.modelForm);
    }

    get product() {
        return this.modelForm.get('product');
    }
    get amount() {
        return this.modelForm.get('amount');
    }
    get movement() {
        return this.modelForm.get('movement');
    }
    get observation() {
        return this.modelForm.get('observation');
    }

    buildColsTable() {
        this.cols = [
            { field: 'actions', header: '#', width: '3rem', minWidth: '3rem' },
            { field: 'createdAt', header: 'Fecha registro', width: '11.5rem', minWidth: '11.5rem' },
            { field: 'product', header: 'Producto', width: '28rem', minWidth: '13rem' },
            { field: 'inventoryMovementType', header: 'Tipo Movimiento', width: '11.5rem', minWidth: '11.5rem' },
            { field: 'inventoryMovementConcept', header: 'Concepto', width: '8rem', minWidth: '8rem' },
            { field: 'quantity', header: 'Cantidad', width: '8rem', minWidth: '8rem' },
            // { field: 'stock', header: 'Stock', width: '7rem', minWidth: '7rem' },
            // { field: 'oldStock', header: 'Stock anterior', width: '11rem', minWidth: '11rem' },
            { field: 'observation', header: 'Observacíon', width: '28rem', minWidth: '13rem' },
            // { field: 'actions', header: '', width: '10rem', minWidth: '9rem' }
        ];
    }

    changeSucursal(){
        this.configService.change.subscribe(data => {
            this.sucursal = data;
            this.refreshTable();
        });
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

    formToModel() {
        this.inventorieAdjusment.sucursal = this.sucursal;
        this.inventorieAdjusment.product = this.product.value;
        this.inventorieAdjusment.inventoryMovementType = this.movement?.value?.value;
        this.inventorieAdjusment.quantity = this.amount.value;
        this.inventorieAdjusment.observation = this.observation.value;
    }

    get isInvalidForm(): boolean {
        if (this.modelForm.invalid) {
            this.modelForm.markAllAsTouched();
            this.showMsg('warn', 'Por favor, ingrese los datos de forma correcta.');
        }
        return this.modelForm.invalid;
    }

    get isPristineForm(): boolean {
        if (this.modelForm.pristine) {
            this.showMsg('info', 'Por favor, edite al menos un campo.');
        }
        return this.modelForm.pristine;
    }

    save() {
        if(this.isInvalidForm) return;
        if(this.isPristineForm) return;
        this.formToModel();
        this.inventoryAdjusmentService.save(this.inventorieAdjusment).subscribe({
            next: (inventorieAdjusment) => {
                this.inventoriesAdjusment.unshift(inventorieAdjusment);
                this.hideDialog();
            },
            error: () => {
                this.showMsg('error', 'Ha ocurrido un error al realizar');
            }
        })
    }

    exportExcel() {

    }

    showMsg(type: 'info'|'warn'|'success'|'error', msg: string) {
        this.messageService.add({ key: 'tst', severity: type, summary: 'Ajuste de Inventario', detail: msg });
    }
}
