import {DatePipe} from '@angular/common';
import {Component, OnInit} from '@angular/core';
import {AbstractControl, FormArray, FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {TranslateService} from '@ngx-translate/core';
import {ConfirmationService, MenuItem, MessageService, PrimeNGConfig} from 'primeng/api';
import {Customer} from 'src/app/model/customer';
import {Product} from 'src/app/model/product';
import {ProductPrice} from 'src/app/model/product-price';
import {Sale} from 'src/app/model/sale';
import {SaleDetail} from 'src/app/model/sale-detail';
import {SaleStation} from 'src/app/model/sale-station';
import {Sucursal} from 'src/app/model/sucursal';
import {VoucherType} from 'src/app/model/voucher-type';
import {CustomerService} from 'src/app/service/customer.service';
import {LocalStorageService} from 'src/app/service/local-storage.service';
import {ParameterService} from 'src/app/service/parameter.service';
import {ProductService} from 'src/app/service/product.service';
import {SaleStationService} from 'src/app/service/sale-station.service';
import {SaleService} from 'src/app/service/sale.service';
import {SucursalService} from 'src/app/service/sucursal.service';
import {VoucherTypeService} from 'src/app/service/voucher-type.service';

import {Subscription} from 'rxjs';
import {FormaPagoMovimientoCaja, TipoTarjeta} from 'src/app/enum/cash-register';
import {PuchaseType} from 'src/app/enum/purchase.emun';
import {CustomValidators} from 'src/app/validator/sync/custom-validators';

import {HttpErrorResponse} from '@angular/common/http';
import {MessageValidators} from 'src/app/validator/message-validators';
import {VoucherConfigurationService} from 'src/app/service/voucher-configuration.service';
import {VoucherConfiguration} from 'src/app/model/voucher-configuration';
import {Constants} from "../../../../utilities/constants";
import {NumerosALetras} from "../../../../utilities/numberToWords";
import {convertStringToDate} from "../../../../utilities/dateUtil";
import {findIndexById} from "../../../../utilities/function";
import { PurchaseDetail } from 'src/app/model/purchase-detail';
import { stockValidator } from 'src/app/validator/sync/function-validators';
import { ConfigService } from 'src/app/service/config.service';

@Component({
    selector: 'app-register-item',
    templateUrl: './register-item.component.html',
    styleUrls: ['./register-item.component.scss']
})
export class RegisterItemComponent implements OnInit {

    modelForm: FormGroup;
    modelDetailForm: FormGroup;
    vouchersType: VoucherType[] = [];
    purchasesType: any[] = [];
    customers: Customer[] = [];
    customer: Customer;
    filteredProducts: Product[];
    products: Product[];
    dialog: boolean = false;
    dialogType: 'edit' | 'add';
    dialogCustomer: boolean = false;
    productSelected: Product;

    productTypes: any[] = [];
    categories: any[] = [];
    unitCodes: any[] = [];
    equalUnits: any[] = [];
    precioCompraPorPiezaNeto: number;
    productPrice: ProductPrice;
    saleDetails: SaleDetail[] = [];
    igvNew: boolean = true;

    cols: any = [];
    perPage: number = 10;
    totalRecords: number = 0;

    sales: Sale[] = [];
    sucursal: Sucursal;
    saleStation: SaleStation;
    subscriptions: Subscription[] = [];
    saleDetail: SaleDetail;
    indexSaleDetail: number = 0;
    igvValue: number;

    dialogPay = false;
    formPayment: FormGroup;

    methodPayments = Object.keys(FormaPagoMovimientoCaja).map(key => ({ value: key, label: FormaPagoMovimientoCaja[key] }));
    formPays = Object.keys(PuchaseType).map(key => ({ value: key, label: PuchaseType[key] }));
    cardTypes = Object.keys(TipoTarjeta).map(key => ({ value: key, label: TipoTarjeta[key] }));
    showCardType = false;
    showOperationNumber = false;
    showInstallements = false;
    regExpDate = /^(0?[1-9]|[12][0-9]|3[01])\/(0?[1-9]|1[0-2])\/(\d{4})$/;

    voucherConfiguration: VoucherConfiguration;
    items: MenuItem[];

    constructor(private readonly fb: FormBuilder, private readonly productService: ProductService, private readonly messageService: MessageService,
        private readonly saleService: SaleService, private readonly voucherTypeService: VoucherTypeService,
        private readonly customerService: CustomerService, private readonly localStorageService: LocalStorageService,
        private readonly sucursalService: SucursalService, private readonly saleStationService: SaleStationService,
        private readonly confirmationService: ConfirmationService, private readonly parameterService: ParameterService,
        private readonly translateService: TranslateService, private readonly config: PrimeNGConfig,
        private readonly voucherConfigurationService: VoucherConfigurationService,
        private readonly datePipe: DatePipe, private router: Router,
        private readonly configService: ConfigService,
        ) {

        }

    ngOnInit(): void {
        this.builderForm();
        this.translate('es');
        this.loadProducts();
        this.loadCustomer();
        this.buildCols();
        this.getSaleDetails();
        this.changeSucursal();
        this.changeSaleStation();
        this.setPurchasesType();
        this.getIgvValue(Constants.IGV);
        this.getItems();
    }

    getItems() {
        this.items = [
            {label: 'Ventas', icon: 'pi pi-fw pi-chart-line', routerLink: '/main/sale'},
            {label: 'Registrar Venta', icon: 'pi pi-angle-right'}
        ]
    }

    getMessage(message: string) {
        return [
            { severity: 'warn', summary: 'Advertencia', detail: message },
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
            { field: 'actions', header: '', width: '20px', minWidth: '4rem' },
            { field: 'name', header: 'Producto', width: '200px', minWidth: '20rem' },
            { field: 'quantity', header: 'Cantidad', width: '150px', minWidth: '7rem' },
            { field: 'unitSale', header: 'Unidad Venta', width: '150px', minWidth: '7rem' },
            { field: 'price', header: 'Precio Unitario', width: '150px', minWidth: '7rem' },
            { field: 'igv', header: 'Precio sin igv', width: '150px', minWidth: '7rem' },
            { field: 'discount', header: 'Descuento', width: '130px', minWidth: '7rem' },
            { field: 'total', header: 'Total', width: '100px', minWidth: '7rem' },
            { field: 'actions', header: '', width: '100px', minWidth: '8rem' }
        ];
    }
    getSaleDetails() {
        let saleDetail = this.localStorageService.get('saleDetails');
        if (saleDetail) {
            this.saleDetails = saleDetail;
        }
    }

    builderForm() {
        this.modelForm = this.fb.group({
            saleDate: [new Date(), [Validators.required]],
            customer: [{value: null, disabled: false}, []],
            voucherType: [null, [Validators.required]],
            // voucherNumber: [{value: null, disabled: true}, [Validators.required, CustomValidators.number]],
            purchaseType: [null, []],
            serie: [{value: null, disabled: true}, [Validators.required, CustomValidators.alphaNumeric]],
            saleDetails: this.fb.array([], []),
        });
        this.onChangesVoucherType();
    }

    get customerSelected() {
        const customer: Customer = this.modelForm.get('customer').value;
        if(!customer) return null;
        return `${customer.fullName || customer.businessName} - ${customer.documentType.name}: ${customer.documentNumber}`
    }

    kickCustomer() {
        this.modelForm.get('customer').setValue(null);
    }

    buildDetailForm() {
        this.modelDetailForm = this.fb.group({
            product: [{ value: null, disabled: false}, [Validators.required]],
            igv: [true],
            quantity: [0, [Validators.required, CustomValidators.number]],
            price: [{value: null, disabled: true}, [Validators.required]],
            discount: [0, [CustomValidators.decimalNumber]],
            discountPercent: [{ value: null, disabled: true }, []],
            salePrice: [{ value: null, disabled: true }, []],
            salesPrice: this.fb.array([], []),
            unitPurchasePriceNotIgv: [null, []],
            unitSalePriceNotIgv: [null, []],
            averagePurchacePrice: [null, []],
        },{
            validators: [
                CustomValidators.stock,
            ]
        });

        this.onChangeProduct();
        this.onChangesDiscounts();
    }
    get voucherType() {
        return this.modelForm.get('voucherType');
    }
    get serie() {
        return this.modelForm.get('serie');
    }
    // get voucherNumber() {
    //     return this.modelForm.get('voucherNumber');
    // }
    onChangesVoucherType() {
        this.voucherType.valueChanges.subscribe({
            next: (voucherType: VoucherType) => {
                if (!voucherType) {
                    this.serie.setValue(null);
                }
            }
        })
    }

    get totalPayLetters() {
        return NumerosALetras(this.getTotals(this.saleDetails));
    }
    buildFormPayment() {
        this.formPayment = this.fb.group({
            totalPayment: [{ value: this.getTotals(this.saleDetails), disabled: true }, []],
            methodPayment: [null, [Validators.required]],
            formPays: [null, [Validators.required]],
            installementNumbers: [{ value: 0, disabled: true }, [Validators.required,
            CustomValidators.number, Validators.min(1), Validators.max(12)]],
            cardType: [null, []],
            operationNumber: [null, []],
            reference: [null, []],
            installments: this.fb.array([], [])
        }, {
            validators: [
                CustomValidators.installement,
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
        const purchasesType: { code: string, label: string }[] = [
            { code: PuchaseType[PuchaseType.CASH_PURCHASE], label: PuchaseType.CASH_PURCHASE },
            { code: PuchaseType[PuchaseType.PURCHASE_ON_CREDIT], label: PuchaseType.PURCHASE_ON_CREDIT }
        ];
        this.purchasesType = purchasesType;
    }

    formSaleDetailToModel(): SaleDetail {
        let saleDetail: SaleDetail = {};
        saleDetail.product = this.product.value;
        saleDetail.quantity = this.quantity.value;
        saleDetail.price = this.price.value;
        saleDetail.discount = this.discount.value ? this.discount.value : 0.00;
        saleDetail.igv = this.igv.value;
        saleDetail.igvValue = this.igvValue;
        return saleDetail;
    }

    onChangeProduct() {
        this.modelDetailForm.get('product')!.valueChanges.subscribe({
            next: (product: Product) => {
                this.clearSalesPrice();
                // this.price.setValue(product.purchasePrice);
                product?.salesPrice?.forEach((pv: any) => {
                    this.addProductPrice(pv);
                });
            }
        })
    }
    clearSalesPrice() {
        const itemsFormArray = this.modelDetailForm.get('salesPrice') as FormArray;
        itemsFormArray.clear();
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
    changeSucursal() {
        this.sucursal = JSON.parse(localStorage.getItem('sucursal'));
        this.configService.change.subscribe({
            next: (data) => {
                this.sucursal = data;
                this.loadVoucherTypes();
            }
        });

        this.configService.change.emit(this.sucursal);
    }

    changeSaleStation() {
        this.saleStation = JSON.parse(localStorage.getItem('saleStation'));
        this.saleStationService.change.subscribe(data => {
            this.saleStation = data;
        });
    }

    addProductPrice(productPrice?: any) {
        this.productPrice = {};
        const itemsFa = this.modelDetailForm.get('salesPrice') as FormArray;
        if (productPrice) {
            itemsFa.push(this.createItemFormProductPrice(productPrice));
        } else {
            itemsFa.push(this.createItemFormProductPrice(this.productPrice));
        }
    }
    createItemFormProductPrice(productPrice?: any): FormGroup {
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
        if(!this.sucursal) return;
        this.voucherTypeService.findBySucursal(this.sucursal.id).subscribe(data => {
            this.vouchersType = data;
        });
    }

    loadCustomer() {
        this.customerService.findAll().subscribe(data => {
            this.customers = data;
        })
    }

    // get typePurchaseSale() {
    //     return this.modelForm.get('purchaseType');
    // }
    get product() {
        return this.modelDetailForm.get('product');
    }
    get modelFormItemsProductPrices(): FormArray {
        return this.modelDetailForm.get('salesPrice') as FormArray;
    }
    get igv() {
        return this.modelDetailForm.get('igv');
    }
    get quantity() {
        return this.modelDetailForm.get('quantity');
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
    get discountPercent() {
        return this.modelDetailForm.get('discountPercent');
    }

    get purchasePriceNet(): number {
        let purchasePriceNet = this.igv.value ? 0.82 * this.price.value : this.price.value;
        purchasePriceNet = purchasePriceNet ? purchasePriceNet : 0;
        return purchasePriceNet.toFixed(3);
    }

    get purchasePriceNetPerUnit(): number {
        const purchasePriceNetPerUnit = this.purchasePriceNet / 1;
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
       
        if (this.isInvalidForm(this.modelDetailForm)) return;
        if (this.isPristineForm(this.modelDetailForm)) return;
        if (this.product?.value?.stock < this.quantity.value) {
            this.showMsg('warn', `Stock insuficiente. Ingrese una cantidad menor o igual a ${this.product?.value?.stock}`);
            return;
        }

        if (this.dialogType == 'add') {
            if (this.existProduct()) {
                this.showMsg('info', 'El producto ya se encuentra agregado');
                return;
            }
            this.saleDetails.push(this.formSaleDetailToModel());
        } else {
            this.saleDetails[this.indexSaleDetail] = this.formSaleDetailToModel();
        }

        this.localStorageService.set('saleDetails', this.saleDetails);
        this.modelDetailForm.reset();
        this.dialog = false;
    }

    removeItem(saleDetail: SaleDetail) {
        this.saleDetails = this.saleDetails.filter(item => item.id !== saleDetail.id)
        this.localStorageService.set('saleDetails', this.saleDetails);
    }

    removeItemByIndex(index: number, item: PurchaseDetail) {
        // Utiliza 'splice' para eliminar el objeto de la lista por su posición
        this.confirmationService.confirm({
            message: `¿Está seguro de quitar el producto <strong>${item.product.name}</strong>?`,
            header: 'Confirmar',
            icon: 'pi pi-trash',
            key: 'removeSaleItem',
            acceptLabel: 'Aceptar',
            acceptButtonStyleClass: 'p-button-success p-button-outlined p-button-rounded',
            rejectLabel: 'Cancelar',
            rejectButtonStyleClass: 'p-button-danger p-button-outlined p-button-rounded',
            accept: () => {
                this.saleDetails.splice(index, 1);
                this.localStorageService.set('saleDetails', this.saleDetails);
            },
        });
        
    }

    calcultePriceSale() {
        const quantity = this.modelDetailForm.get('quantity').value;
        let itemsArray = (this.modelDetailForm.get('salesPrice').value as Array<{productPrice: ProductPrice}>)
        .sort((firstValue, nextValue) => nextValue.productPrice.wholesaleUnit - firstValue.productPrice.wholesaleUnit);
        for (let index = 0; index < itemsArray.length; index++) {
            const salePrice = itemsArray[index];
            if (quantity >= salePrice.productPrice.wholesaleUnit) {
                this.modelDetailForm.get('price').setValue(salePrice.productPrice.salePrice);
                break;
            }
        };
    }

    calculatePrice() {
        const quantity = this.quantity.value;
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
    modelDetailToFormDetail(modelDetail: SaleDetail) {
        this.modelDetailForm.patchValue({
            product: modelDetail.product,
            igv: modelDetail.igv,
            quantity: modelDetail.quantity,
            price: modelDetail.price,
            factor: modelDetail.product.factor,
            discount: modelDetail.discount,
        })
    }
    edit(saleDetail: SaleDetail, index: number) {
        this.indexSaleDetail = index;
        this.buildDetailForm();
        this.product.disable();
        this.saleDetail = { ...saleDetail };
        this.clearSalesPrice();
        this.modelDetailToFormDetail(saleDetail);

        this.dialogType = 'edit';
        this.dialog = true;
    }
    get titleHeaderDetail(): string {
        return this.dialogType == 'add' ? 'Agregar Producto' : 'Editar Producto'
    }
    getPriceIgv(saleDetail: SaleDetail, index: number): number {
        if (saleDetail?.product?.igv) {
            return (saleDetail.price * saleDetail.quantity) / (1 + this.igvValue);
        }
        return saleDetail.price * saleDetail.quantity;
    }
    getTotal(saleDetail: SaleDetail): number {
        return (saleDetail.quantity * saleDetail.price) - (saleDetail.discount || 0);
    }
    getTotals(saleDetails: SaleDetail[]): number {
        let totals = 0;
        saleDetails.map(saleDetail => {
            totals = totals + this.getTotal(saleDetail);
        });
        return totals;
    }
    formSaleToModel(): Sale {
        let sale: Sale = {};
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
        sale = {
            ...(this.modelForm.value as Sale),
            saleDetails: this.saleDetails,
            sucursal: this.sucursal,
            saleStation: this.saleStation,
            // typePurchaseSale: this.typePurchaseSale.value.label,
            paymentDetail: paymentDetails
        }
        return sale;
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
                } else if (methodPayment === FormaPagoMovimientoCaja.YAPE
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
        const totals = this.getTotals(this.saleDetails);
        let installement: number;
        installement = totals / installementNumbers;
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
                        const formGroup = this.fb.group({
                            name: [{ value: `Cuota ${index}`, disabled: true }, [Validators.required]],
                            paymentFeeDate: [null, [Validators.required, CustomValidators.date]],
                            amount: [this.calculateCuotas(this.getTotals(this.saleDetails), installementNumbers, index), [Validators.required, Validators.min(0.01)]]
                        });
                        (this.formPayment.get('installments') as FormArray).push(formGroup);
                    }
                }

            }
        })
    }
    paySale() {
        if (this.isInvalidForm(this.modelForm)) return;
        if (this.invalidFormArrayNoVacio()) {
            this.showMsg('warn', 'Por favor, agregue al menos un detalle de venta.');
            return;
        }
        this.showDialogPayment();
        this.buildFormPayment();
    }
    showDialogPayment() {
        this.dialogPay = true;
    }
    saveSale() {
        if (this.isInvalidForm(this.modelForm)) return;
        if (this.isPristineForm(this.modelForm)) return;
        if (this.isInvalidForm(this.formPayment)) return;
        let sale: Sale;
        sale = this.formSaleToModel();
        const saleId = sale.id;
        this.saleService.save(sale).subscribe({
            next: data => {
                if (saleId) {
                    this.sales[findIndexById(data.id, this.sales)] = data;
                    this.showMsg('success', 'Registro actualizado');
                    this.router.navigateByUrl("/main/sale/register-sale")
                } else {
                    this.sales.push(data);
                    this.showMsg('success', 'Registro creado');
                    this.router.navigateByUrl("/main/sale/register-sale")
                }
                this.localStorageService.removeItem('saleDetails');
            },
            error: (error: HttpErrorResponse) => {
                const errorMessage =
                    error.error.message != undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage);
            }
        });

        this.sales = [...this.sales];
        this.dialog = false;
        sale = {};
    }
    cancelSale() {
        this.confirmationService.confirm({
            key: 'pv',
            icon: 'pi pi-info-circle',
            message: `Está seguro de cancelar la venta?`,
            accept: () => {
                this.modelForm.reset();
                this.localStorageService.removeItem('saleDetails');
                this.saleDetails = [];
                this.router.navigateByUrl('main/sale/register-sale');
            },
            acceptLabel: 'Si',
            rejectLabel: 'No'
        });
    }
    showMsg(type: 'success' | 'info' | 'warn' | 'error', msg: string) {
        this.messageService.add({ key: 'tst-register-item', severity: type, summary: 'Venta', detail: msg, life: 5000});
    }

    deleteProductPrice(i: number) {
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

    filterProductByName(event: any) {
        const query = event.query;
        this.productService.findName(query).subscribe(data => {
            this.products = data;
        });
    }
    filterCustomerByName(event: any) {
        const query = event.query;
        this.customerService.findByName(query).subscribe({
            next: customers => {
                this.customers = customers;
            }
        })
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
        const { factor, price } = this.modelDetailForm.getRawValue();
        if (factor && price) {
            return Number(price) / Number(factor);
        } else {
            return 0;
        }
    }

    isValidField(form: FormGroup | AbstractControl, field: string | number) {
        let formGroup = form as FormGroup;
        return MessageValidators.show(formGroup, field);
    }

    getFieldMessageError(form: FormGroup | AbstractControl, field: string | number): string | null {
        let formGroup = form as FormGroup;
        return MessageValidators.message(formGroup, field);
    }

    invalidFormArrayNoVacio() {
        return this.saleDetails.length <= 0;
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

    // loadVoucherConfiguration() {
    //     if (!this.sucursal || !this.voucherType.value) {
    //         return;
    //     }
    //     this.voucherConfigurationService.findBySucursalAndType(this.sucursal.id, this.voucherType.value.id).subscribe({
    //         next: voucherConfiguration => {
    //             this.serie.setValue(voucherConfiguration.serialNumber);
    //             // this.voucherNumber.setValue(voucherConfiguration.voucherCorrelative + 1);
    //         },
    //         error: (error: HttpErrorResponse) => {
    //             const errorMessage:string =
    //                 error.error.message != undefined
    //                     ? error.error.message
    //                     : Constants.ERROR_MESSAGE;
    //             this.showMsg('warn', errorMessage);
    //             this.serie.setValue(null);
    //         }
    //     })
    // }
    existProduct() {
        let idsProduct: number[] = this.saleDetails.map(saleDetail => saleDetail.product.id);
        return idsProduct.includes(this.product.value.id);
    }

    openCustomer() {
        this.dialogCustomer = true;
    }

    addCustomer(emit: {customer: Customer, show: boolean}) {
        this.dialogCustomer = emit.show;
        if (!emit.customer) return;

        const customerId = this.customer?.id;
        if (customerId) {
            this.customers[findIndexById(emit.customer.id, this.customers)] = emit.customer;
            this.showMsg('success', 'Registro actualizado');
        } else {
            this.customers.push(emit.customer);
            this.showMsg('success', 'Registro creado');
        }
    }

    translate(lang: string) {
        this.translateService.use(lang);
        this.translateService.get('calendar').subscribe(res => this.config.setTranslation(res));

    }

}
