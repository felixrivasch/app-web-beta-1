import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Product } from 'src/app/model/product';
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
    vouchersType: VoucherType[] = [];
    supliers: Supplier[] = [];
    supplier: Supplier;
    filteredProducts: Product[];
    products: Product[];
    dialog: boolean = false;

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
            product: [null, [Validators.required]],
            purchaseDate: [null, [Validators.required]],
            supplier: [ null, [Validators.required]],
            voucherType: [ null, [Validators.required]],
            voucherNumber: [ null, [Validators.required]],
            purchaseDetails: this.fb.array([], [Validators.required]),
        });

        // this.office = getOffice(localStorage.getItem('office'));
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

    open() {
        this.dialog = true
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

}
