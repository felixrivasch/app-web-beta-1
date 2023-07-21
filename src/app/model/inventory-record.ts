import {InventoryMovementConcept, InventoryMovementType} from "../enum/inventory.enum";

export class InventoryRecord {
    id?: number;
    amount?: number;
    inventoryMovementType: InventoryMovementType;
    inventoryMovementConcept: InventoryMovementConcept ;
    observation: string;
}
