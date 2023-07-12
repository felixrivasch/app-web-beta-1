import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ValidateProducPrice } from 'src/app/components/product/product.component';
import { Product } from 'src/app/model/product';
import { ProductPrice } from 'src/app/model/product-price';
import { Supplier } from 'src/app/model/supplier';
import { VoucherType } from 'src/app/model/voucher-type';
import { ProductService } from 'src/app/service/product.service';
import { PurchaseService } from 'src/app/service/purchase.service';
import { SupplierService } from 'src/app/service/supplier.service';
import { VoucherTypeService } from 'src/app/service/voucher-type.service';

@Component({
  selector: 'app-register-item',
  templateUrl: './register-item.component.html',
  styleUrls: ['./register-item.component.scss']
})
export class RegisterItemComponent implements OnInit {

    modelForm: FormGroup;
    modelDetailForm: FormGroup;
    vouchersType: VoucherType[] = [];
    supliers: Supplier[] = [];
    supplier: Supplier;
    filteredProducts: Product[];
    products: Product[];
    dialog: boolean = false;
    productSelected: Product;

    productTypes: any[] = [];
    categories: any[] = [];
    unitCodes: any[] = [];
    equalUnits: any[] = [];
    precioCompraPorPieza: number;
    precioCompraPorPiezaNeto: number;
    productPrice: ProductPrice;

    constructor(private readonly fb: FormBuilder, private readonly productService: ProductService,
                private readonly purchaseService: PurchaseService, private readonly voucherTypeService: VoucherTypeService,
                private readonly supplierService: SupplierService) { }

    ngOnInit(): void {
        this.builderForm();
        this.loadProducts();
        this.loadVoucherTypes();
        this.loadSupplier();

    }

    builderForm() {
        this.modelForm = this.fb.group({
            product: [{value: null}],
            purchaseDate: [null, [Validators.required]],
            supplier: [ null, [Validators.required]],
            voucherType: [ null, [Validators.required]],
            voucherNumber: [ null, [Validators.required]],
            purchaseDetails: this.fb.array([], [Validators.required]),
        });

        // this.office = getOffice(localStorage.getItem('office'));
    }

    buildDetailForm() {
        this.modelDetailForm = this.fb.group({
            product: [null, [Validators.required]],
            igv: [true],
            amount: [null, [Validators.required]],
            price: [null, []],
            factor: [{value: null, disabled: true}, []],
            discount: [null, []],
            discountPercent: [null, []],
            purchasePrice: [null, []],
            salesPrice: this.fb.array([], [])
        })

        // this.factor.setValue(this.product.value.factor);
        // console.log('this.product : build: ', this.product.value);

        // this.modelDetailForm.get('product').setValue(this.product.value);
        this.modelDetailForm.patchValue({
            // ...this.modelDetailForm.value,
            factor: this.product.value.factor,
            product: this.product.value
        })
        
        this.productDetail.value.salesPrice.forEach((pv: any) => {
            this.addProductPrice(pv);
        });
    }

    addProductPrice(productPrice?:any) {
        console.log('productPrice : addProductPrice: ', productPrice);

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
            productPrice: [productPrice, [Validators.required, ValidateProducPrice]]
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

    get product() {
        return this.modelForm.get('product');
    }

    get productDetail() {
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
    open() {
        if (!this.product.value) {
            return
        }
        this.buildDetailForm();
        this.dialog = true;
    }

    hideDialog() {
        this.dialog = false;
    }

    save() {
        // this.formDetailToFormPurchase(this.supplier);
        // console.log(this.modelForm);
        // if (this.modelForm.valid) {
        //     this.formToModel();
        //     const purchaseId = this.purchase.id;
        //     this.purchaseService.save(this.purchase).subscribe(data => {
        //         if (purchaseId) {
        //             this.purchases[findIndexById(data.id, this.purchases)] = data;
        //             this.showMsg('success', 'Registro actualizado');
        //         } else {
        //             this.purchases.push(data);
        //             this.showMsg('success', 'Registro creado');
        //         }
        //     }, error => {
        //         const errorMessage =
        //             error.error.message !== undefined
        //                 ? error.error.message
        //                 : Constants.ERROR_MESSAGE;
        //         this.showMsg('error', errorMessage);
        //     });

        //     this.purchases = [...this.purchases];
        //     this.dialog = false;
        //     this.purchase = {};
        // } else {
        //     this.showMsg('info', 'Complete los datos obligatorios');
        // }

    }

    calculatePriceNotIgv() {
        const {igv, factor} = this.modelDetailForm.getRawValue();
        
        const price =  this.modelDetailForm.getRawValue().purchasePrice;
        const unitPurchasePriceNotIgv = price / 1.18;
        if (igv) {
            const unitSalePriceNotIgv = unitPurchasePriceNotIgv / factor;
            const averagePurchacePrice = price / factor;
            this.modelDetailForm.patchValue({
                unitPurchasePriceNotIgv: unitPurchasePriceNotIgv,
                unitSalePriceNotIgv: unitSalePriceNotIgv,
                averagePurchacePrice: averagePurchacePrice
            });
        } else {
            this.modelDetailForm.patchValue({
                unitPurchasePriceNotIgv: price,
                unitSalePriceNotIgv: price / factor,
                averagePurchacePrice: price / factor
            });
        }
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
}
