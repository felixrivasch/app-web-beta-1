import {Component, EventEmitter, forwardRef, Input, OnInit, Output} from '@angular/core';
import {ControlValueAccessor, NG_VALUE_ACCESSOR} from '@angular/forms';
import {ConfirmationService} from 'primeng/api';
import {ProductPrice} from "../../../model/product-price";


@Component({
  selector: '`app-form-price',
  templateUrl: './product-price.component.html',
  styleUrls: ['./product-price.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ProductPriceComponent),
      multi: true
    }
  ]
})
export class ProductPriceComponent implements OnInit, ControlValueAccessor {
  productPrice: ProductPrice = {};
  _precioCompraPorPieza: number;
  _igv: boolean;


  onChange = (_: any) => {};
  onTouched = (_: any) => {};

  @Input() index: number;

  @Input() get precioCompraPorPieza(): number {
    return this._precioCompraPorPieza;
  }
  @Input() typeForm: 'product' | 'purchase' = 'product';

  set precioCompraPorPieza(val: number) {
    this._precioCompraPorPieza = val;
    this.calculePrice('C');
  }

  @Input() get igv(): boolean {
    return this._igv;
  }

  set igv(val: boolean) {
    this._igv = val;
    this.calculePrice('C');
  }

  @Input() valorIgv: number;

  @Output()
  deletePrice = new EventEmitter<any>();



  constructor(private readonly confirmationService: ConfirmationService) {
  }

  ngOnInit(): void {

  }



  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  writeValue(obj: any): void {
    if (obj !== undefined) {
      this.productPrice = obj;
      this.onChange(obj);
    }
  }

  delete() {
   this.deletePrice.emit(this.index);
  }

  calculePrice(input: string) {
    const salePrice = this.productPrice.salePrice ? this.productPrice.salePrice : 0;
    const montoPrecioUtilidad = salePrice - this.precioCompraPorPieza;
    let margenUtilidadCalculada: number;
    if (this.precioCompraPorPieza) {
      margenUtilidadCalculada = (montoPrecioUtilidad * 100) / this.precioCompraPorPieza;
    }

    if (input === 'P') {
      this.productPrice.utility = Number(margenUtilidadCalculada.toFixed(2));
    } else if (input === 'U') {
      const productSalePrice = (this.productPrice.utility / 100 * this.precioCompraPorPieza) + this.precioCompraPorPieza;
      this.productPrice.salePrice = Number(productSalePrice.toFixed(2));
    } else {
      if (this.productPrice.salePrice) {
        this.productPrice.utility = Number(margenUtilidadCalculada.toFixed(2));
      }
    }
    this.productPrice.netSalePrice = undefined;
    if (this.productPrice.salePrice) {
      if (this.igv) {
        this.productPrice.netSalePrice = this.productPrice.salePrice / (1 + this.valorIgv);
      } else {
        this.productPrice.netSalePrice = this.productPrice.salePrice;
      }
      this.productPrice.netSalePrice = Number(this.productPrice.netSalePrice.toFixed(2));
    }
    this.propagateChange();
  }

  propagateChange() {
    this.onChange(this.productPrice);
  }
}
