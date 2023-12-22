import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {AbstractControl, FormArray, FormBuilder, FormGroup, Validators} from '@angular/forms';
import {ConfirmationService, MenuItem, MessageService, PrimeNGConfig} from 'primeng/api';
import {PuchaseType} from 'src/app/enum/purchase.emun';
import {Product} from 'src/app/model/product';
import {ProductPrice} from 'src/app/model/product-price';
import {Purchase} from 'src/app/model/purchase';
import {PurchaseDetail} from 'src/app/model/purchase-detail';
import {SaleStation} from 'src/app/model/sale-station';
import {Sucursal} from 'src/app/model/sucursal';
import {Supplier} from 'src/app/model/supplier';
import {VoucherType} from 'src/app/model/voucher-type';
import {LocalStorageService} from 'src/app/service/local-storage.service';
import {ProductService} from 'src/app/service/product.service';
import {PurchaseService} from 'src/app/service/purchase.service';
import {SucursalService} from 'src/app/service/sucursal.service';
import {SupplierService} from 'src/app/service/supplier.service';
import {VoucherTypeService} from 'src/app/service/voucher-type.service';
import {SaleStationService} from "../../../../service/sale-station.service";
import {Subscription} from 'rxjs';
import {Router} from "@angular/router";
import {ParameterService} from 'src/app/service/parameter.service';
import {MessageValidators} from 'src/app/validator/message-validators';
import {CustomValidators} from 'src/app/validator/sync/custom-validators';
import {FormaPagoMovimientoCaja, TipoTarjeta} from 'src/app/enum/cash-register';
import {HttpErrorResponse} from '@angular/common/http';
import {DatePipe} from '@angular/common';
import {TranslateService} from '@ngx-translate/core';
import {NumerosALetras} from "../../../../utilities/numberToWords";
import {convertStringToDate} from "../../../../utilities/dateUtil";
import {Constants} from "../../../../utilities/constants";
import {findIndexById} from "../../../../utilities/function";
import { FileService } from 'src/app/service/file.service';
import { CONTAINER } from 'src/app/enum/storage.enum';
import { FileUpload } from 'primeng/fileupload';

@Component({
  selector: 'app-register-item',
  templateUrl: './register-item.component.html',
  styleUrls: ['./register-item.component.scss'],
  providers: [MessageService]
})
export class RegisterItemComponent implements OnInit, OnDestroy {

    modelForm: FormGroup;
    modelDetailForm: FormGroup;
    vouchersType: VoucherType[] = [];
    purchasesType: any[] = [];
    supliers: Supplier[] = [];
    supplier: Supplier;
    filteredProducts: Product[];
    products: Product[];
    dialog: boolean = false;
    dialogType: 'edit' | 'add';
    productSelected: Product;

    productTypes: any[] = [];
    categories: any[] = [];
    unitCodes: any[] = [];
    equalUnits: any[] = [];
    precioCompraPorPiezaNeto: number;
    productPrice: ProductPrice;
    purchaseDetails: PurchaseDetail[] = [];
    igvNew: boolean = true;

    cols: any = [];
    perPage: number = 10;
    totalRecords: number = 0;

    purchases: Purchase[] = [];
    sucursal: Sucursal;
    saleStation: SaleStation;
    subscriptions: Subscription[] = [];
    purchaseDetail: PurchaseDetail;
    indexPurchaseDetail: number = 0;
    igvValue: number;

    dialogPay = false;
    formPayment: FormGroup;

    methodPayments = Object.keys(FormaPagoMovimientoCaja).map(key => ({ value: key, label: FormaPagoMovimientoCaja[key] }));
    formPays = Object.keys(PuchaseType).map(key => ({ value: key, label: PuchaseType[key]}));
    cardTypes = Object.keys(TipoTarjeta).map(key => ({ value: key, label: TipoTarjeta[key]}));
    showCardType = false;
    showOperationNumber = false;
    showInstallements = false;
    regExpDate = /^(0?[1-9]|[12][0-9]|3[01])\/(0?[1-9]|1[0-2])\/(\d{4})$/;
    items: MenuItem[];
    @ViewChild('fileUploadVoucher') fileUploadImage: FileUpload;
    uploadedFiles: any[] = [];
    dialogUpload: boolean = false;
    suppliers: Supplier[];

    constructor(private readonly fb: FormBuilder, private readonly productService: ProductService, private readonly messageService: MessageService,
                private readonly purchaseService: PurchaseService, private readonly voucherTypeService: VoucherTypeService,
                private readonly supplierService: SupplierService, private readonly localStorageService: LocalStorageService,
                private readonly sucursalService: SucursalService, private readonly saleStationService: SaleStationService,
                private readonly confirmationService: ConfirmationService, private readonly parameterService: ParameterService,
                private readonly translateService: TranslateService, private readonly config: PrimeNGConfig,
                private readonly datePipe: DatePipe, private readonly fileService: FileService,
                private router: Router) { }

    ngOnInit(): void {
        this.builderForm();
        this.translate('es');
        this.loadProducts();
        this.loadVoucherTypes();
        this.loadSupplier();
        this.buildCols();
        this.getPurchaseDetails();
        this.changeSucursal();
        this.changeSaleStation();
        this.setPurchasesType();
        this.getIgvValue(Constants.IGV);
        this.getItems();
    }

    getItems() {
        this.items = [
            {label: 'Compras', icon: 'pi pi-fw pi-shopping-cart', routerLink: '/main/purchase'},
            {label: 'Registrar Compra', icon: 'pi pi-angle-right'}
        ]
    }

    getMessage(message: string) {
        return [
            {severity:'warn', summary:'Advertencia', detail: message},
        ];
    }
    getIgvValue(code: string) {
        this.parameterService.findByCode(code).subscribe({
            next: (parameter) => {
                this.igvValue = Number(parameter.value);
            }
        })
    }
    buildCols() {
        this.cols = [
            { field: 'actions', header: '#', width: '20px', minWidth: '4rem' },
            { field: 'name', header: 'Producto', width: '200px', minWidth: '20rem' },
            // { field: 'name', header: 'Nombre', width: '200px', minWidth: '12rem' },
            // { field: 'description', header: 'Descripcion', width: '300px', minWidth: '18rem' },
            { field: 'quantity', header: 'Cantidad', width: '150px', minWidth: '7rem' },
            { field: 'unitPurchase', header: 'Unidad Compra', width: '150px', minWidth: '7rem' },
            { field: 'price', header: 'Precio', width: '150px', minWidth: '7rem' },
            { field: 'igv', header: 'Precio sin igv', width: '150px', minWidth: '7rem' },
            { field: 'discount', header: 'Descuento', width: '130px', minWidth: '7rem' },
            { field: 'total', header: 'Total', width: '100px', minWidth: '7rem' },
            { field: 'actions', header: '', width: '100px', minWidth: '8rem' }
        ];
    }
    getPurchaseDetails() {
        let purchaseDetail = this.localStorageService.get('purchaseDetails');
        if (purchaseDetail) {
            this.purchaseDetails = purchaseDetail;
        }
    }

    builderForm() {
        this.modelForm = this.fb.group({
            purchaseDate: [new Date(), [Validators.required]],
            supplier: [ null, [Validators.required]],
            voucherType: [ null, [Validators.required]],
            voucherNumber: [ null, [Validators.required, CustomValidators.number]],
            purchaseType: [null, []],
            serie: [null, [Validators.required, CustomValidators.alphaNumeric]],
            purchaseDetails: this.fb.array([], []),
            urlVoucher: [{value: null, disabled: true}, []],
        });
    }

    get supplierSelected() {
        const supplier: Supplier = this.modelForm.get('supplier').value;
        if(!supplier) return null;
        return `${supplier.fullName || supplier.businessName} - ${supplier.documentType?.name}: ${supplier.documentNumber}`
    }

    filterSuppliersByName(event: any) {
        const query = event.query;
        this.supplierService.findByName(query).subscribe({
            next: customers => {
                this.suppliers = customers;
            }
        })
    }

    kickSupplier() {
        this.modelForm.get('supplier').setValue(null);
    }

    buildDetailForm() {
        this.modelDetailForm = this.fb.group({
            product: [null, [Validators.required]],
            igv: [true],
            amount: [null, [Validators.required, CustomValidators.number]],
            price: [null, [Validators.required]],
            factor: [{value: null, disabled: true}, []],
            discount: [0, [CustomValidators.decimalNumber]],
            discountPercent: [{value: null, disabled: true}, []],
            purchasePrice: [{value: null, disabled: true}, []],
            salesPrice: this.fb.array([], []),
            unitPurchasePriceNotIgv: [null, []],
            unitSalePriceNotIgv: [null, []],
            averagePurchacePrice: [null, []],
        });

        this.onChangeProduct();
        this.onChangeIgv();
        this.onChangesPurchasePrice();
        this.onChangesDiscounts();
    }
    get totalPayLetters () {
        return NumerosALetras(this.getTotals(this.purchaseDetails));
    }
    buildFormPayment() {
        this.formPayment = this.fb.group({
            totalPayment: [{value: this.getTotals(this.purchaseDetails), disabled: true}, []],
            methodPayment: [null, [Validators.required]],
            formPays: [null, [Validators.required]],
            installementNumbers: [{value: 0, disabled: true}, [Validators.required,
                CustomValidators.number, Validators.min(1), Validators.max(12)]],
            cardType: [null, []],
            operationNumber: [null, []],
            reference: [null, []],
            installments: this.fb.array([], [])
        }, {
            validators: [
                CustomValidators.installement
            ]
        });
        this.onChangeCardType();
        this.onChangeformPays();
        this.onChangesInstallementNumbers();
    }
    get installements() {
        return this.formPayment.get('installments') as FormArray;
    }
    isValidGroupInArray(formArray: FormArray, index: number) {
        return formArray.controls[index].errors
            && this.formPayment.controls[index].touched
    }
    setPurchasesType() {
        const purchasesType: {code: string, label: string}[] = [
            { code: PuchaseType[PuchaseType.CASH_PURCHASE], label: PuchaseType.CASH_PURCHASE },
            { code: PuchaseType[PuchaseType.PURCHASE_ON_CREDIT], label: PuchaseType.PURCHASE_ON_CREDIT }
        ];
        this.purchasesType = purchasesType;
    }

    formPurchaseDetailToModel(): PurchaseDetail {
        let purchaseDetail: PurchaseDetail = {};
        purchaseDetail.product = this.product.value;
        purchaseDetail.quantity = this.amount.value;
        purchaseDetail.price = this.price.value;
        purchaseDetail.discount = this.discount.value ? this.discount.value : 0.00;
        purchaseDetail.igv = this.igv.value;
        purchaseDetail.factor = this.product.value.factor;
        purchaseDetail.igvValue = this.igvValue;
        return purchaseDetail;
    }

    onChangeProduct() {
        this.modelDetailForm.get('product')!.valueChanges.subscribe({
            next: (product: Product) => {
                if (!product) return;
                this.clearSalesPrice();
                this.factor.setValue(product.factor);
                this.price.setValue(product.purchasePrice);
                product.salesPrice?.forEach((pv: any) => {
                    this.addProductPrice(pv);
                });
            }
        })
    }
    clearSalesPrice() {
        const itemsFormArray = this.modelDetailForm.get('salesPrice') as FormArray;
        itemsFormArray.clear();
    }

    onChangesPurchasePrice() {
        let subscription = this.price!.valueChanges.subscribe({
            next: (purchasePrice) => {
                if (purchasePrice === null || purchasePrice === undefined || purchasePrice === '') {
                    return;
                }
                this.calculatePriceNotIgv();
                const pricePerSaleUnit = Number((purchasePrice / this.factor.value).toFixed(2))
                this.pricePerSaleUnit.setValue(pricePerSaleUnit);
                this.discountPercent.setValue(this.discountPercentString);

            }
        });
        this.subscriptions.push(subscription);
    }
    onChangesDiscounts() {
        let subsDiscount = this.discount!.valueChanges.subscribe({
            next: (discount) => {
                this.discountPercent.setValue(this.discountPercentString);
            }
        });
        this.subscriptions.push(subsDiscount);
    }
    get discountPercentString(): string {
        const discountPercent = (this.discount.value / this.price.value) * 100;
        const discountPercentString = discountPercent.toFixed(2).toString().concat('%');
        return discountPercentString;
    }
    changeSucursal(){
        this.sucursal = JSON.parse(localStorage.getItem('sucursal'));
        this.sucursalService.change.subscribe(data => {
            this.sucursal = data;
        });
    }

    changeSaleStation(){
        this.saleStation = JSON.parse(localStorage.getItem('saleStation'));
        this.saleStationService.change.subscribe(data => {
            this.saleStation = data;
        });
    }

    onChangeIgv() {
        this.modelDetailForm.get('igv')!.valueChanges.subscribe({
            next: (igv: number) => {
                this.calculatePriceNotIgv();
            }
        })
    }

    addProductPrice(productPrice?:any) {
        this.productPrice = {};
        const itemsFa = this.modelDetailForm.get('salesPrice') as FormArray;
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

    loadProducts() {
        this.productService.findAll('').subscribe({
            next: (products) => {
                this.products = products;
            }
        })
    }

    loadVoucherTypes() {
        this.voucherTypeService.findAll().subscribe(data => {
            this.vouchersType = data;
        });
    }

    loadSupplier(){
        this.supplierService.findAll().subscribe(data => {
            this.supliers = data;
        })
    }

    // get typePurchaseSale() {
    //     return this.modelForm.get('purchaseType');
    // }

    get product() {
        return this.modelDetailForm.get('product');
    }

    get factor() {
        return this.modelDetailForm.get('factor');
    }

    get modelFormItemsProductPrices(): FormArray {
        return this.modelDetailForm.get('salesPrice') as FormArray;
    }
    get igv() {
        return this.modelDetailForm.get('igv');
    }
    get amount() {
        return this.modelDetailForm.get('amount');
    }
    get price() {
        return this.modelDetailForm.get('price');
    }
    get pricePerSaleUnit() {
        return this.modelDetailForm.get('purchasePrice');
    }
    get discount() {
        return this.modelDetailForm.get('discount');
    }
    get discountPercent () {
        return this.modelDetailForm.get('discountPercent');
    }

    get purchasePriceNet(): number {
        let purchasePriceNet = this.igv.value ? 0.82 * this.price.value : this.price.value;
        purchasePriceNet = purchasePriceNet ? purchasePriceNet : 0;
        return purchasePriceNet.toFixed(3);
    }

    get purchasePriceNetPerUnit(): number {
        const purchasePriceNetPerUnit = this.purchasePriceNet/ this.factor.value;
        return Number(purchasePriceNetPerUnit.toFixed(3));
    }


    open() {
        this.buildDetailForm();
        this.dialogType = 'add';
        this.dialog = true;
    }

    exportExcel() {

    }

    hideDialog() {
        this.destroySubscriptions();
        this.dialog = false;
    }

    hideDialogPayment() {
        this.formPayment.get('cardType').clearValidators();
        this.formPayment.get('cardType').reset();
        this.formPayment.get('cardType').updateValueAndValidity();
        this.formPayment.get('operationNumber').clearValidators();
        this.formPayment.get('operationNumber').reset();
        this.formPayment.get('operationNumber').updateValueAndValidity();
        this.showCardType = false;
        this.showOperationNumber = false;

        this.dialogPay = false;
    }

    addItem() {

        if(this.isInvalidForm(this.modelDetailForm)) return;
        if(this.isPristineForm(this.modelDetailForm)) return;
        if (this.dialogType == 'add') {
            if (this.existProduct()) {
                this.showMsg('info', 'El producto ya se encuentra agregado');
                return;
            }
            this.purchaseDetails.push(this.formPurchaseDetailToModel());
        } else {
            this.purchaseDetails[this.indexPurchaseDetail] = this.formPurchaseDetailToModel();
        }
        this.localStorageService.set('purchaseDetails', this.purchaseDetails);
        this.dialog = false;
    }

    removeItem (purchaseDetail: PurchaseDetail) {
        this.purchaseDetails = this.purchaseDetails.filter(item => item.id !== purchaseDetail.id)
        this.localStorageService.set('purchaseDetails', this.purchaseDetails);
    }

    removeItemByIndex (index: number, item: PurchaseDetail) {
        this.confirmationService.confirm({
            message: `¿Está seguro de quitar el producto <strong>${item.product.name}</strong>?`,
            header: 'Confirmar',
            icon: 'pi pi-trash',
            key: 'removePurchaseItem',
            acceptLabel: 'Aceptar',
            acceptButtonStyleClass: 'p-button-success p-button-outlined p-button-rounded',
            rejectLabel: 'Cancelar',
            rejectButtonStyleClass: 'p-button-danger p-button-outlined p-button-rounded',
            accept: () => {
                this.purchaseDetails.splice(index, 1);
                this.localStorageService.set('purchaseDetails', this.purchaseDetails);
            },
        });
    }

    calculatePriceNotIgv() {
        const {igv, factor} = this.modelDetailForm.getRawValue();
        const price =  this.modelDetailForm.getRawValue().price;
        const unitPurchasePriceNotIgv = price / (1 + this.igvValue);
        if (igv) {
            const unitSalePriceNotIgv = unitPurchasePriceNotIgv / factor;
            const averagePurchacePrice = price / factor;
            this.modelDetailForm.get('unitPurchasePriceNotIgv').setValue(unitPurchasePriceNotIgv.toFixed(2));
            this.modelDetailForm.get('unitSalePriceNotIgv').setValue(unitSalePriceNotIgv.toFixed(2));
            this.modelDetailForm.get('averagePurchacePrice').setValue(averagePurchacePrice.toFixed(2));

        } else {
            this.modelDetailForm.get('unitPurchasePriceNotIgv').setValue(price.toFixed(2));
            this.modelDetailForm.get('unitSalePriceNotIgv').setValue((price / factor).toFixed(2));
            this.modelDetailForm.get('averagePurchacePrice').setValue((price / factor).toFixed(2));
        }
    }

    calculatePrice() {
        const quantity = this.amount.value;
        const price = this.price.value;
    }

    getUnitLabelPurchase() {
        const unitPurshase = this.modelForm.getRawValue().unitPurchase;

        if (unitPurshase) {
            const unit = this.unitCodes.find(u => u.code === this.modelForm.getRawValue().unitPurchase.code);
            if (this.modelForm.getRawValue().unitPurchase && unit) {
                return unit.code;
            }
        }
        return null;
    }

    getUnitLabelSale() {
        const unitSale = this.modelForm.getRawValue().unitSale;
        if (unitSale) {
            const unit = this.unitCodes.find(u => u.code === this.modelForm.getRawValue().unitSale.code);
            if (this.modelForm.getRawValue().unitSale && unit) {
                return unit.code;
            }
        }
        return null;
    }
    modelDetailToFormDetail(modelDetail: PurchaseDetail) {
        this.modelDetailForm.patchValue({
            product: modelDetail.product,
            igv: modelDetail.igv,
            amount: modelDetail.quantity,
            price: modelDetail.price,
            factor: modelDetail.product.factor,
            discount: modelDetail.discount,
        })
    }
    edit(purchaseDetail: PurchaseDetail) {
        this.buildDetailForm();
        this.purchaseDetail = {...purchaseDetail};
        this.clearSalesPrice();
        this.modelDetailToFormDetail(purchaseDetail);
        this.calculatePriceNotIgv();

        this.dialogType = 'edit';
        this.dialog = true;
    }
    get titleHeaderDetail(): string {
        return this.dialogType == 'add' ? 'Agregar Producto' : 'Editar Producto'
    }
    delete(purchaseDetail: PurchaseDetail) {

    }
    getPriceIgv(purchaseDetail: PurchaseDetail, index: number): number {
        this.indexPurchaseDetail = index;
        if (purchaseDetail?.product?.igv) {
            return (purchaseDetail.price * purchaseDetail.quantity) / (1 + this.igvValue);
        }
        return (purchaseDetail.price * purchaseDetail.quantity);
    }
    getTotal(purchaseDetail: PurchaseDetail): number {
        return (purchaseDetail.quantity * purchaseDetail.price) - (purchaseDetail.discount || 0);
    }

    getTotals(purchaseDetails: PurchaseDetail[]): number {
        let totals = 0;
        purchaseDetails.map(purchaseDetail => {
            totals = totals + this.getTotal(purchaseDetail);
        });
        return totals;
    }

    formPurchaseToModel(): Purchase {
        let purchase: Purchase = {};
        let paymentDetails = {
            methodPayment: this.formPayment.value.methodPayment,
            typePurchaseSale: this.formPayment.value.formPays,
            cardType: TipoTarjeta.VISA,
            operationNumber: this.formPayment.value.operationNumber,
            feePayments: this.formPayment.get('installments').getRawValue()
        }
        paymentDetails = {
            ...paymentDetails,
            feePayments: [
                ...paymentDetails.feePayments
            ].map(feePay => {
                return {
                    ...feePay,
                    paymentFeeDate: convertStringToDate(feePay.paymentFeeDate)
                }
            })
        }
        purchase = {
            ...(this.modelForm.value as Purchase),
            purchaseDetails: this.purchaseDetails,
            sucursal: this.sucursal,
            saleStation: this.saleStation,
            // typePurchaseSale: this.typePurchaseSale.value.label,
            paymentDetail: paymentDetails,
        }
        return purchase
    }

    onChangeCardType() {
        this.formPayment.get('methodPayment').valueChanges.subscribe({
            next: methodPayment => {
                if (methodPayment === FormaPagoMovimientoCaja.TARJETA) {
                    this.formPayment.get('cardType').addValidators([Validators.required]);
                    this.formPayment.get('operationNumber').clearValidators();
                    this.formPayment.get('operationNumber').reset();
                    this.showOperationNumber = false;
                    this.showCardType = true;
                } else if(methodPayment === FormaPagoMovimientoCaja.YAPE
                        || methodPayment === FormaPagoMovimientoCaja.PLIN
                        || methodPayment === FormaPagoMovimientoCaja.TRANSFERENCIA) {
                    this.formPayment.get('operationNumber').addValidators([Validators.required, CustomValidators.alphaNumeric]);
                    this.formPayment.get('cardType').clearValidators();
                    this.formPayment.get('cardType').reset();
                    this.showCardType = false;
                    this.showOperationNumber = true;
                } else {
                    this.formPayment.get('cardType').clearValidators();
                    this.formPayment.get('cardType').reset();
                    this.formPayment.get('operationNumber').clearValidators();
                    this.formPayment.get('operationNumber').reset();

                    this.showCardType = false;
                    this.showOperationNumber = false;
                }
                this.formPayment.updateValueAndValidity()

            }
        })
    }
    onChangeformPays() {
        this.formPayment.get('formPays').valueChanges.subscribe({
            next: (formPay: PuchaseType) => {
                if (formPay === PuchaseType.PURCHASE_ON_CREDIT) {
                    this.formPayment.get('installments').addValidators([Validators.required]);
                    this.formPayment.get('installementNumbers').setValue(1);
                    this.formPayment.get('installementNumbers').enable();
                    this.showInstallements = true;
                } else {
                    this.formPayment.clearValidators();
                    this.formPayment.updateValueAndValidity();
                    this.formPayment.get('installments').clearValidators();
                    this.formPayment.get('installementNumbers').setValue(0);
                    this.formPayment.get('installementNumbers').disable();
                    this.showInstallements = false;
                }
            }
        })
    }
    getInstallementFixed(indexInstallement: number, installementNumbers: number) {
        const totals = this.getTotals(this.purchaseDetails);
        let installement: number;
        installement = totals/installementNumbers;
        if (indexInstallement == installementNumbers) {
            const installementFixed = Number(installement.toFixed(2));
            const totalsFixed = installementFixed * installementNumbers;
            const remainder = totals - totalsFixed;
            if (remainder != 0) {
                installement = installement + remainder;
            }
        }
        return installement.toFixed(2);
    }
    calculateCuotas(montoTotal: number, numeroCuotas: number, index: number) {
        const montoCuota = Math.floor(montoTotal / numeroCuotas);
        const montoRestante = montoTotal - (montoCuota * numeroCuotas);
        let cuota = montoCuota;

        if (montoRestante > 0 && index == numeroCuotas) {
            cuota = montoCuota + montoRestante;
        }
        return cuota.toFixed(2);
    }
    onChangesInstallementNumbers() {
        this.formPayment.get('installementNumbers').valueChanges.subscribe({
            next: (installementNumbers: number) => {
                (this.formPayment.get('installments') as FormArray).clear();
                if (installementNumbers >= 1 && installementNumbers <= 12) {
                    for (let index = 1; index <= installementNumbers; index++) {
                        const formGroup =  this.fb.group({
                            name: [{value: `Cuota ${index}`, disabled: true}, [Validators.required]],
                            paymentFeeDate: [null, [Validators.required, CustomValidators.date]],
                            amount: [this.calculateCuotas(this.getTotals(this.purchaseDetails),installementNumbers, index), [Validators.required, Validators.min(0.01)]]
                        });
                        (this.formPayment.get('installments') as FormArray).push(formGroup);
                    }
                }

            }
        })
    }
    payPurchase() {
        if (this.isInvalidForm(this.modelForm)) return;
        if(this.invalidFormArrayNoVacio()) {
            this.showMsg('warn', 'Por favor, agregue al menos un detalle de compra.');
            return;
        }
        this.showDialogPayment();
        this.buildFormPayment();
    }
    showDialogPayment() {
        this.dialogPay = true;
    }
    savePurchase() {
        if (this.isInvalidForm(this.modelForm)) return;
        if (this.isPristineForm(this.modelForm)) return;
        if (this.isInvalidForm(this.formPayment)) return;
        let purchase: Purchase;
        purchase = this.formPurchaseToModel();
        const purchaseId = purchase.id;
        this.purchaseService.save(purchase).subscribe({
            next: data => {
                if (purchaseId) {
                    this.purchases[findIndexById(data.id, this.purchases)] = data;
                    this.showMsg('success', 'Registro actualizado');
                    this.router.navigateByUrl("/main/purchase/register-purchase")
                } else {
                    this.purchases.unshift(data);
                    this.showMsg('success', 'Registro creado');
                    this.router.navigateByUrl("/main/purchase/register-purchase")
                }
                this.localStorageService.removeItem('purchaseDetails');
            },
            error: (error: HttpErrorResponse) => {
                const errorMessage =
                    error.error.message != undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage);
            }
        });

        this.purchases = [...this.purchases];
        this.dialog = false;
        purchase = {};
    }
    cancelPurchase() {
        this.confirmationService.confirm({
            key: 'pv',
            icon: 'pi pi-info-circle',
            message: `Está seguro de cancelar la compra?`,
            accept: () => {
                this.modelForm.reset();
                this.localStorageService.removeItem('purchaseDetails');
                this.purchaseDetails = [];
                this.router.navigateByUrl('main/purchase/register-purchase');
            },
            acceptLabel: 'Si',
            rejectLabel: 'No'
        });
    }
    showMsg(type: 'success' | 'info' | 'warn' | 'error', msg: string) {
        this.messageService.add({ key: 'tst-register-item', severity: type, summary: 'Compra', detail: msg });
    }

    deleteProductPrice(i:number) {
        const itemsFa = this.modelDetailForm.get('salesPrice') as FormArray;
        this.confirmationService.confirm({
            key: 'pv',
            icon: 'pi pi-info-circle',
            message: `Está seguro de eliminar el precio ${(i + 1)}?`,
            accept: () => {
                itemsFa.removeAt(i);
            },
            acceptLabel: 'Si',
            rejectLabel: 'No'
        });
    }

    filterProductByName(event: any){
        const query = event.query;
        this.productService.findName(query).subscribe(data => {
            this.products = data;
        });
    }

    destroySubscriptions(): void {
        this.subscriptions.forEach(subscription => {
            subscription.unsubscribe();
        });
    }

    ngOnDestroy(): void {
        this.destroySubscriptions();
    }

    get precioCompraPorPieza() {
        const {factor, price} = this.modelDetailForm.getRawValue();
        if (factor && price) {
            return Number(price) / Number(factor);
        } else {
            return 0;
        }
    }

    isValidField(form: FormGroup | AbstractControl, field: string | number) {
        let formGroup = form as FormGroup;
        return  MessageValidators.show(formGroup, field);
    }

    getFieldMessageError(form: FormGroup | AbstractControl, field: string | number): string | null {
        let formGroup = form as FormGroup;
        return MessageValidators.message(formGroup, field);
    }

    invalidFormArrayNoVacio() {
        return this.purchaseDetails.length <= 0;
    }

    isInvalidForm(form: FormGroup): boolean {
        if (form.invalid) {
            form.markAllAsTouched();
            this.showMsg('warn', 'Por favor, ingrese los datos de forma correcta.');
        }
        return form.invalid;
    }

    isPristineForm(form: FormGroup): boolean {
        if (form.pristine) {
            this.showMsg('info', 'Por favor, edite al menos un campo.')
        }
        return form.pristine;
    }

    existProduct() {
        let idsProduct: number[] = this.purchaseDetails.map(purchaseDetail => purchaseDetail.product.id);
        return idsProduct.includes(this.product.value.id);
    }

    openUpload() {
        this.dialogUpload = true;
    }

    onUpload(event: any) {
        for(let file of event.files) {
            const formData = new FormData();
            formData.append('file', file, file.name);
            this.fileService.getUrlImage(formData, CONTAINER.VOUCHERS).subscribe({
                next: (urlVoucher) => {
                    this.modelForm.get('urlVoucher').setValue(urlVoucher);
                    this.showMsg('info', 'Comprobante cargado correctamente'); 
                    this.hideDialogUpload();
                },
                error: (error) => {
                    const errorMessage =
                        error.error.message !== undefined
                            ? error.error.message
                            : Constants.ERROR_MESSAGE;
                    this.showMsg('error', errorMessage);
                }
            })
        }  
    }

    hideDialogUpload() {
        this.uploadedFiles = [];
        this.fileUploadImage.clear();
        this.dialogUpload = false;
    }
    clearVoucherSelected() {
        this.fileUploadImage.clear();
    }

    translate(lang: string) {
        this.translateService.use(lang);
        this.translateService.get('calendar').subscribe(res => this.config.setTranslation(res));

    }
}
