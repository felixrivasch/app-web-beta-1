import {Sucursal} from "./sucursal";
import {InventoryAdjusmentDetail} from "./inventory-adjusment-detail";
import { Company } from "./company";

export class InventoryAdjusment {
    id?: number;
    adjustemntDate?: Date;
    createdAt?: Date;
    company?: Company;
    sucursal?: Sucursal;
    inventoryAdjustmentDetails?: InventoryAdjusmentDetail[];
}
