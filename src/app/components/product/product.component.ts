import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import {AbstractControl, FormArray, FormBuilder, FormGroup, Validators} from "@angular/forms";
import {ConfirmationService, LazyLoadEvent, MenuItem, MessageService, PrimeNGConfig, SelectItem} from "primeng/api";
import {Product} from "../../model/product";
import {Category} from "../../model/category";
import {UnitCode} from "../../model/unit-code";
import {ProductPrice} from "../../model/product-price";
import {CategoryService} from "../../service/category.service";
import {UnitCodeService} from "../../service/unit-code.service";

import {ProductService} from "../../service/product.service";
import { CustomValidators } from 'src/app/validator/sync/custom-validators';
import { MessageValidators } from 'src/app/validator/message-validators';
import { BrandService } from 'src/app/service/brand.service';
import { Brand } from 'src/app/model/brand';
import { DatePipe } from '@angular/common';
import {Table, TableLazyLoadEvent} from 'primeng/table';

import { ParameterService } from 'src/app/service/parameter.service';
import { TranslateService } from '@ngx-translate/core';
import { OverlayPanel } from 'primeng/overlaypanel';
import { ProductExcel } from 'src/app/model/product-excel';
import { ExcelExportService, LoadDataRequest } from 'src/app/service/excel-export.service';
import {Constants} from "../../utilities/constants";
import {findIndexById} from "../../utilities/function";
import { FileService } from 'src/app/service/file.service';
import { CONTAINER } from 'src/app/enum/storage.enum';
import { FileUpload } from 'primeng/fileupload';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit, OnDestroy {

    totalRecords: number;
    perPage = 10;
    lazyLoadEvent: TableLazyLoadEvent;
    // cols: any[];
    dialog: boolean;
    submitted: boolean;
    products: Product[] = [];
    product: Product;
    productTypes: SelectItem[];
    categories: Category[] = [];
    unitCodes: UnitCode[] = [];
    unitCodeUnit: UnitCode;
    productTypeSelected: SelectItem;
    modelForm: FormGroup;
    productPrice: ProductPrice = {};
    items: MenuItem[];
    brands: Brand[];
    formSearch: FormGroup;
    igvValue: number;
    uploadedFiles: any[] = [];
    @ViewChild('dt1') pTable: Table;
    @ViewChild('op') oPanel: OverlayPanel;
    @ViewChild('fileUploadImage') fileUploadImage: FileUpload;
    productSelected: Product;
    showFilters: boolean = false;
    subscriptions: Subscription[] = [];
    serviceTypes: SelectItem[];
    productServiceTypes: SelectItem[];

    constructor(private readonly productService: ProductService, private readonly messageService: MessageService,
                private readonly confirmationService: ConfirmationService, private readonly  categoryService: CategoryService,
                private readonly brandService: BrandService, private readonly datepipe: DatePipe,
                private readonly translateService: TranslateService, private readonly config: PrimeNGConfig,
                private readonly parameterService: ParameterService,
                readonly excelExportService: ExcelExportService<Product, ProductExcel>,
                private readonly fileService: FileService,
                private readonly unitCodeService: UnitCodeService, private fb: FormBuilder) { }

    ngOnInit(): void {
        this.productTypes = [
            {label: 'ARTICULO', value: 'ARTICULO'},
            {label: 'PAQUETE', value: 'PAQUETE'},
            {label: 'PLATILLO', value: 'PLATILLO'},
            {label: 'INSUMO', value: 'INSUMO'},
            {label: 'COMBO', value: 'COMBO'},
        ];
        this.serviceTypes = [
            {label: 'SERVICIOS_PROFESIONALES', value: 'SERVICIOS_PROFESIONALES'},
            {label: 'SERVICIO_INTERNET', value: 'SERVICIO_INTERNET'},
            {label: 'SERVICIO_GAS', value: 'SERVICIO_GAS'},
            {label: 'SERVICIO_TELEFONIA', value: 'SERVICIO_TELEFONIA'},
            {label: 'SERVICIO_TRANSPORTE_PUBLICO', value: 'SERVICIO_TRANSPORTE_PUBLICO'},
        ]
        this.getItemTitle();
        this.translate('es');
        this.buildFormSearch();
        this.loadCategories();
        this.loadUnicodes();
        this.loadBrands();
        this.getIgvValue(Constants.IGV);
    }

    get cols() {
        return [
            { field: 'index', header: '#', width: '5rem', minWidth: '3rem' },
            { field: 'createdAt', header: 'Fecha creación', width: '11rem', minWidth: '11rem' },
            { field: 'barcode', header: 'Código', width: '9rem', minWidth: '7rem' },
            { field: 'name', header: 'Nombre', width: '14rem', minWidth: '14rem' },
            { field: 'description', header: 'Descripcion', width: '18rem', minWidth: '18rem' },
            { field: 'productType', header: 'Tipo', width: '8rem', minWidth: '6rem' },
            // { field: 'category', header: 'Categoría', width: '150px', minWidth: '10rem' },
            // { field: 'unitPurchase', header: 'Unidad compra', width: '150px', minWidth: '7rem' },
            // { field: 'unitSale', header: 'Unidad venta', width: '150px', minWidth: '7rem' },
            { field: 'purchasePrice', header: 'Precio compra', width: '130px', minWidth: '7rem' },
            { field: 'factor', header: 'Factor', width: '7rem', minWidth: '7rem' },
            // { field: 'isService', header: 'Servicio', width: '100px', minWidth: '7rem' },
            { field: 'actions', header: '', width: '11rem', minWidth: '11rem' }
        ];
    }
    getItemTitle(){
        this.items = [
            {label: 'Productos', icon: 'pi pi-fw pi-apple'},
        ];
    }
    getIgvValue(code: string) {
        this.parameterService.findByCode(code).subscribe({
            next: (parameter) => {
                this.igvValue = Number(parameter.value);
            }
        })
    }
    loadCategories() {
        this.categoryService.findAll().subscribe((data: Category[]) => {
            this.categories = data;
        }, error => {
            this.categories = [];
            const errorMessage =
                error.error.message !== undefined
                    ? error.error.message
                    : Constants.ERROR_MESSAGE;
            this.showMsg('error', errorMessage);
        });
    }

    loadBrands() {
        this.brandService.findAll().subscribe({
            next: brands => {
                this.brands = brands;
            },
            error: error => {
                this.brands = [];
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
            this.showMsg('error', errorMessage);
            }
        })
    }

    builderForm() {
        this.modelForm = this.fb.group({
            code: [null, [Validators.required, CustomValidators.whiteSpaces, CustomValidators.alphaNumeric]],
            barcode: [null, [CustomValidators.whiteSpaces]],
            name: [ null, [Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(255)]],
            description: ['', [CustomValidators.whiteSpaces]],
            productType: [null, [Validators.required]],
            category: [null, []],
            brand: [null, []],
            unitPurchase: [ null, [Validators.required]],
            unitSale: [ null, [Validators.required]],
            factor: [{value: null, disabled: false}, [Validators.required, CustomValidators.number]],
            isService: [false],
            igv: [true],
            salesPrice: this.fb.array([], [Validators.required]),
            purchasePrice: [null, [Validators.required]],
            averagePurchacePrice: [0, [Validators.required]],
            net: [true, [Validators.required]],
            unitPurchasePriceNotIgv: [null, [Validators.required]],
            unitSalePriceNotIgv: [null, [Validators.required]],
            averageUnitPurchacePriceNotIgv: [0, [Validators.required]],
            averageUnitSalePriceNotIgv: [0, [Validators.required]],
            photo:[{value: null, disabled: true}, []]
        }, {
            validators: [CustomValidators.factor]
        });

        this.productServiceTypes = this.productTypes;

        const isServiceSubs = this.isService.valueChanges.subscribe({
            next: (isService) => {
                const unidPurchaseSale = isService ? this.unitCodeUnit : null;
                this.unitPurchase.setValue(unidPurchaseSale);
                this.unitSale.setValue(unidPurchaseSale);
                if (isService) {
                    this.unitPurchase.disable()
                    this.unitSale.disable()
                    this.productServiceTypes = this.serviceTypes;
                } else {
                    this.unitPurchase.enable()
                    this.unitSale.enable()
                    this.productServiceTypes = this.productTypes;
                }
            }
        });

        const unitPurshaseSubs = this.unitPurchase.valueChanges.subscribe({
            next: (unitPurchase: UnitCode) => {
                if (unitPurchase?.code == this.unitSale.getRawValue()?.code) {
                    this.factor.setValue(1);
                    this.factor.disable();
                } else {
                    unitPurchase && this.unitSale.getRawValue() ? this.factor.enable() : this.factor.disable();
                }
            }
        });

        const unitSaleSubs = this.unitSale.valueChanges.subscribe({
            next: (unitSale: UnitCode) => {
                if (unitSale?.code == this.unitPurchase.getRawValue()?.code) {
                    this.factor.setValue(1);
                    this.factor.disable()
                } else {
                    unitSale && this.unitPurchase.getRawValue() ? this.factor.enable() : this.factor.disable();
                }
            }
        });

        this.subscriptions.push(isServiceSubs, unitPurshaseSubs, unitSaleSubs);
    }

    formToModel(): void {
        this.product.code = this.modelForm.value.code;
        this.product.barcode = this.modelForm.value.barcode;
        this.product.name = this.modelForm.value.name;
        this.product.description = this.modelForm.value.description;
        this.product.unitPurchase = this.modelForm.getRawValue().unitPurchase;
        this.product.unitSale = this.modelForm.getRawValue().unitSale;
        this.product.isService = this.modelForm.value.isService;
        this.product.factor = this.modelForm.getRawValue().factor;
        this.product.productType = this.modelForm.value.productType.value;
        this.product.category = this.modelForm.value.category;
        this.product.brand = this.modelForm.value.brand;
        this.product.igv = this.modelForm.value.igv;
        this.product.purchasePrice = this.modelForm.value.purchasePrice;
        this.product.salesPrice = [];
        this.product.photo = this.modelForm.getRawValue().photo;
        this.modelFormItemsProductPrices.getRawValue().forEach(pv => this.product.salesPrice.push(pv.productPrice));

    }

    buildFormSearch() {
        this.formSearch = this.fb.group({
            code: [null, []],
            name: [null, []],
            category: [null, []],
            dateFrom: [null, []]
        })
    }


    modelToForm(model: Product): void {
        this.modelForm.patchValue({
            code: model.code,
            barcode: model.barcode,
            name: model.name,
            description: model.description,
            isService: model.isService,
            igv: model.igv,
            factor: model.factor,
            productType: {label: model.productType, value: model.productType},
            category: model.category,
            purchasePrice: model.purchasePrice,
            brand: model.brand,
            photo: model.photo
        });
        this.unitPurchase.setValue(model.unitPurchase);
        this.unitSale.setValue(model.unitSale);
    }

    get barcode() {
        return this.modelForm.get('barcode');
    }
    get name() {
        return this.modelForm.get('name');
    }
    get isService() {
        return this.modelForm.get('isService');
    }
    get unitPurchase() {
        return this.modelForm.get('unitPurchase');
    }
    get unitSale() {
        return this.modelForm.get('unitSale');
    }
    get factor() {
        return this.modelForm.get('factor');
    }
    get productType() {
        return this.modelForm.get('productType');
    }
    get category() {
        return this.modelForm.get('category');
    }

    get igv() {
        return this.modelForm.get('igv');
    }

    get purchasePrice() {
        return this.modelForm.get('purchasePrice');
    }

    get averagePurchacePrice() {
        return this.modelForm.get('averagePurchacePrice');
    }

    get net() {
        return this.modelForm.get('net');
    }
    get unitPurchasePriceNotIgv() {
        return this.modelForm.get('unitPurchasePriceNotIgv');
    }

    get unitSalePriceNotIgv() {
        return this.modelForm.get('unitSalePriceNotIgv');
    }

    get averageUnitPurchacePriceNotIgv() {
        return this.modelForm.get('averageUnitPurchacePriceNotIgv');
    }
    get averageUnitSalePriceNotIgv() {
        return this.modelForm.get('averageUnitSalePriceNotIgv');
    }

    get modelFormItemsProductPrices(): FormArray {
        return this.modelForm.get('salesPrice') as FormArray;
    }

    get precioCompraPorPieza() {
        const {factor, purchasePrice} = this.modelForm.getRawValue();
        if (factor && purchasePrice) {
            const fixedString = (Number(purchasePrice) / Number(factor)).toFixed(2);
            return Number(fixedString);
        } else {
            return 0;
        }
    }


    get precioCompraPorPiezaNeto() {
        const {factor, unitPurchasePriceNotIgv} = this.modelForm.getRawValue();
        if (factor && unitPurchasePriceNotIgv) {
            const fixedString = (Number(unitPurchasePriceNotIgv) / Number(factor)).toFixed(2);
            return Number(fixedString);
        } else {
            return 0;
        }
    }

    get codeSearch() {
        return this.formSearch.get('code');
    }

    get nameSearch() {
        return this.formSearch.get('name');
    }

    get dateSearch() {
        return this.formSearch.get('dateFrom');
    }

    getUnitLabelPurchase() {
        const unitPurshase = this.modelForm.getRawValue().unitPurchase;

        if (unitPurshase) {
            const unit = this.unitCodes.find(u => u.code === this.modelForm.getRawValue().unitPurchase.code);
            if (this.modelForm.getRawValue().unitPurchase && unit) {
                return unit.description;
            }
        }
        return null;

    }



    getUnitLabelSale() {
        const unitSale = this.modelForm.getRawValue().unitSale;
        if (unitSale) {
            const unit = this.unitCodes.find(u => u.code === this.modelForm.getRawValue().unitSale.code);
            if (this.modelForm.getRawValue().unitSale && unit) {
                return unit.description;
            }
        }
        return null;

    }

    calculatePriceNotIgv() {
        const {igv, factor} = this.modelForm.getRawValue();
        const price =  this.modelForm.getRawValue().purchasePrice;
        const unitPurchasePriceNotIgv = price / (1 + this.igvValue);
        if (igv) {
            const unitSalePriceNotIgv = unitPurchasePriceNotIgv / factor;
            const averagePurchacePrice = price / factor;
            this.modelForm.patchValue({
                unitPurchasePriceNotIgv: unitPurchasePriceNotIgv.toFixed(2),
                unitSalePriceNotIgv: unitSalePriceNotIgv.toFixed(2),
                averagePurchacePrice: averagePurchacePrice.toFixed(2),
            });
        } else {
            if (price) {
                this.modelForm.patchValue({
                    unitPurchasePriceNotIgv: Number(price).toFixed(2),
                    unitSalePriceNotIgv: (price / factor).toFixed(2),
                    averagePurchacePrice: (price / factor).toFixed(2)
                });
            }
        }


    }


    addProductPrice(productPrice?:any) {
        this.productPrice = {};
        const itemsFa = this.modelForm.get('salesPrice') as FormArray;
        if (productPrice) {
            itemsFa.push(this.createItemFormProductPrice(productPrice));
        } else {
            itemsFa.push(this.createItemFormProductPrice(this.productPrice));
        }
    }

    createItemFormProductPrice(productPrice?:any): FormGroup {
        return this.fb.group({
            productPrice: [productPrice, [Validators.required, CustomValidators.validateProducPrice]]
        });
    }


    deleteProductPrice(i:number) {
        const itemsFa = this.modelForm.get('salesPrice') as FormArray;
        this.confirmationService.confirm({
            header: 'Eliminar precio de venta',
            icon: 'pi pi-trash',
            key: 'deletePv',
            acceptLabel: 'Aceptar',
            acceptButtonStyleClass: 'p-button-success p-button-outlined p-button-rounded',
            rejectLabel: 'Cancelar',
            rejectButtonStyleClass: 'p-button-danger p-button-outlined p-button-rounded',
            message: `Está seguro que desea eliminar el precio ${(i + 1)}?`,
            accept: () => {
                itemsFa.removeAt(i);
            },
        });
    }

    isValidFieldInArray(formArray: FormArray, index: number) {
        return (formArray.controls[index] as any).controls.productPrice.errors &&
                (formArray.controls[index] as any).controls.productPrice.touched
    }

    loadUnicodes() {
        this.unitCodeService.findAll().subscribe((data: UnitCode[]) => {
            this.unitCodes = data;
            this.unitCodeUnit = this.unitCodes.find(unitCode => unitCode.code == 'NIU');
        }, error => {
            this.unitCodes = [];
            const errorMessage =
                error.error.message !== undefined
                    ? error.error.message
                    : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage);
        });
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
        params = params.concat(this.filterParams);
        this.productService.findAllPage(params.join('&')).subscribe(data => {
            this.products = data['content'];
            this.totalRecords = data['totalElements'];
        }, error => {
            this.products = [];
            const errorMessage =
                error.error.message !== undefined
                    ? error.error.message
                    : Constants.ERROR_MESSAGE;
            this.showMsg('error', errorMessage);
        });
    }

    get filterParams(): string[] {
        const params = [];
        if (this.dateSearch.value != null && this.dateSearch.value.length > 0) {
            let dateFrom = this.datepipe.transform(this.dateSearch.value[0], 'dd-MM-yyyy');
            params.push(`date_from=${dateFrom}`);
            let dateTo = this.dateSearch.value[1] != null
                            ? this.datepipe.transform(this.dateSearch.value[1], 'dd-MM-yyyy')
                            : null;
            if (dateTo){
                params.push(`date_to=${dateTo}`);
            }
        }
        if (this.nameSearch.value){
            params.push(`name=${this.nameSearch.value}`);
        }
        if (this.codeSearch.value){
            params.push(`code=${this.codeSearch.value}`);
        }
        return params;
    }

    delete(product: Product) {
        this.confirmationService.confirm({
            message: `¿Está seguro de eliminar el producto <strong>${product.name}</strong>?`,
            header: 'Confirmar',
            icon: 'pi pi-trash',
            key: 'delete',
            acceptLabel: 'Aceptar',
            acceptButtonStyleClass: 'p-button-success p-button-outlined p-button-rounded',
            rejectLabel: 'Cancelar',
            rejectButtonStyleClass: 'p-button-danger p-button-outlined p-button-rounded',
            accept: () => {
                this.product = {};
                this.productService.delete(product.id).subscribe(() => {
                    this.products = this.products.filter(val => val.id !== product.id);
                    this.showMsg('success', 'Se eliminó correctamente');
                }, error => {
                    const errorMessage =
                        error.error.message !== undefined
                            ? error.error.message
                            : Constants.ERROR_MESSAGE;
                    this.showMsg('error', errorMessage);

                });
            }
        });
    }

    hideDialog() {
        this.clearProductPrice();
        this.dialog = false;
        this.submitted = false;
        this.fileUploadImage.clear();
    }


    clearProductPrice() {
        const itemsFa = this.modelForm.get('salesPrice') as FormArray;
        itemsFa.clear();
    }

    generateCode() {
        this.productService.generateCode().subscribe(data => {
            this.modelForm.patchValue({
                code: data
            });

        }, error => {
            const json = JSON.parse(error.error);
            const errorMessage =
                json !== undefined
                    ? json.message
                    : Constants.ERROR_MESSAGE;
            this.showMsg('error', errorMessage);

        });
    }

    getDepartment() {
        this.modelForm.patchValue({
            categoryDepartment: this.category.value.categoryDepartment.name
        });
    }

    isValidField(field: string | number) {
        return  MessageValidators.show(this.modelForm, field);
    }

    getFieldMessageError(field: string | number): string | null {
        return MessageValidators.message(this.modelForm, field);
    }

    open() {
        this.product = {};
        this.builderForm();
        this.addProductPrice();
        this.dialog = true;
        this.productPrice.wholesaleUnit = 1
        this.productTypeSelected = undefined;
    }

    edit(product: Product) {
        this.product = {...product};
        console.log('this.product: ', this.product);
        
        this.builderForm();
        this.modelToForm(product);
        this.calculatePriceNotIgv();
        this.product.salesPrice.forEach(pv => {
            this.addProductPrice(pv);
        });
        this.dialog = true;
    }

    clickFactor() {
        console.log('this.unitPurchase.value: ', this.unitPurchase.value);
        console.log('this.unitSale.value: ', this.unitSale.value);
        
        if (!this.unitPurchase.value) {
            this.showMsg('info', 'Por favor, seleccione la unidad de compra.');
            return;
        }
        if (!this.unitSale.value) {
            this.showMsg('info', 'Por favor, seleccione la unidad de venta.');
            return;
        }
    }

    get isInvalidForm(): boolean {
        if (this.modelForm.invalid) {
            this.modelForm.markAllAsTouched();
            this.showMsg('warn', 'Por favor, ingrese los datos de forma correcta.')
        }
        return this.modelForm.invalid;
    }

    get isPristineForm(): boolean {
        if (this.modelForm.pristine) {
            this.showMsg('info', 'Por favor, edite al menos un campo.')
        }
        return this.modelForm.pristine;
    }

    save() {
        if(this.isInvalidForm) return;
        // if(this.isPristineForm) return;
        this.formToModel();
        const productId = this.product.id;
        this.productService.save(this.product).subscribe({
            next: (data: Product) => {
                if (productId) {
                    this.products[findIndexById(data.id, this.products)] = data;
                    this.showMsg('success', 'Registro actualizado');
                } else {
                    this.products.unshift(data);
                    this.showMsg('success', 'Registro creado');
                }
                this.dialog = false;
            },
            error: (error) => {
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage);
            },
            complete: () => {
                this.products = [...this.products];
                this.product = {};
            }
        });
    }

    refreshTable() {
        if (this.lazyLoadEvent) {
            this.loadLazy(this.lazyLoadEvent);
        }
    }

    exportExcel() {
        const LoadDataRequest: LoadDataRequest<Product, ProductExcel> = {
            service: this.productService,
            generalExcel: new ProductExcel(),
            filterParams: [],
            rowsPerPage: 500,
            filename: 'Product',
            headerHeight: 21,
            // rowHeight: 100,
            tableColor: '4444a3',
            headerColor: 'FFFFFF',
            horizontalRowAlign: 'center',
            verticalRowAlign: 'middle'
        }
        this.excelExportService.exportExcel(LoadDataRequest);
    }

    search() {
        this.pTable.reset();
    }

    clearFilter(){
        this.buildFormSearch();
    }

    viewProduct(event: any, product: Product) {
        this.productSelected = product;
        this.oPanel.toggle(event);
    }

    onUpload(event: any) {
        for(let file of event.files) {
            const formData = new FormData();
            formData.append('file', file, file.name);
           this.fileService.getUrlImage(formData, CONTAINER.PRODUCTS).subscribe({
               next: resp => {
                   this.modelForm.get('photo').setValue(resp);
                   this.showMsg('info', 'Imagen cargada correctamente');
                   event = null;
                   this.uploadedFiles = [];
                   this.fileUploadImage.clear();
               }, error: error => {
                   const errorMessage =
                       error.error.message !== undefined
                           ? error.error.message
                           : Constants.ERROR_MESSAGE;
                   this.showMsg('error', errorMessage);
               }
           })
        }
    }

    showMsg(type: 'error' | 'warn' | 'info' | 'success', msg: string) {
        this.messageService.add({ key: 'tst', severity: type, summary: 'Producto', detail: msg });
    }

    translate(lang: string) {
        this.translateService.use(lang);
        this.translateService.get('calendar').subscribe(res => this.config.setTranslation(res));
    }

    ngOnDestroy(): void {
        this.subscriptions.forEach(subscription => subscription.unsubscribe());
    }
}
