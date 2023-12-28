import {Company} from "./company";
import {Product} from "./product";
import {Sucursal} from "./sucursal";
import {InventoryRecord} from "./inventory-record";

export class Inventory {

    id?: number;
    createdAt?: Date;
    company?: Company;
    product?: Product;
    sucursal?: Sucursal;
    stock?: number;
    inventoryRecords?: InventoryRecord [];
    oldStock?: number;

}
