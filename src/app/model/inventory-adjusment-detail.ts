import {Product} from "./product";
import {InventoryMovementConcept, InventoryMovementType} from "../enum/inventory.enum";

export class InventoryAdjusmentDetail {
    id?: number;
    product?: Product;
    quantity?: number;
    stock?: number;
    oldStock?: number;
    inventoryMovementType?: InventoryMovementType;
    inventoryMovementConcept?: InventoryMovementConcept;
    observation?: string;
}
