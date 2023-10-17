import {Sucursal} from "./sucursal";
import {InventoryAdjusmentDetail} from "./inventory-adjusment-detail";

export class InventoryAdjusment {
    id?: number;
    sucursal?: Sucursal;
    inventoryAdjustmentDetails?: InventoryAdjusmentDetail[];
}
