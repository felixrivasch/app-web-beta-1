import {InventoryMovementConcept, InventoryMovementType} from "../enum/inventory.enum";

export class InventoryRecord {
    id?: number;
    quantity?: number;
    inventoryMovementType: InventoryMovementType;
    inventoryMovementConcept: InventoryMovementConcept ;
    observation: string;
}
