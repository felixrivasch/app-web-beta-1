import {Sucursal} from "./sucursal";
import {InventoryAdjusmentDetail} from "./inventory-adjusment-detail";
import { Company } from "./company";
import { Product } from "./product";
import { InventoryMovementConcept, InventoryMovementType } from "../enum/inventory.enum";

export class InventoryAdjusment {
    id?: number;
    adjustemntDate?: Date;
    createdAt?: Date;
    company?: Company;
    sucursal?: Sucursal;
    inventoryAdjustmentDetails?: InventoryAdjusmentDetail[];
    product?: Product;
    inventoryMovementType?: InventoryMovementType;
    inventoryMovementConcept?: InventoryMovementConcept;
    quantity?: number;
    observation?: string;
}
