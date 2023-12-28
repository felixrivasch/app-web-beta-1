import { HEADERS } from "../const/inventory.constant";
import { GeneralExcel } from "../interface/general-excel";
import { FormatExcel } from "./format-excel";
import { Inventory } from "./inventory";

export class InventoryExcel extends FormatExcel implements GeneralExcel<Inventory, InventoryExcel> {

    company: string;
    sucursal: string;
    product: string;
    stock: number;
    oldStock: number;

    constructor(inventory?: Inventory) {
        if(inventory == null) {
            super(null, null);
            return;
        }
        super(inventory.id, inventory.createdAt);
        this.company = inventory.company.businessName;
        this.sucursal = inventory.sucursal.name;
        this.product = `${inventory.product.name} - ${inventory.product.description}`;
        this.stock = inventory.stock;
        this.oldStock = inventory.oldStock;
    }

    toExcel(inventory: Inventory): InventoryExcel {
        return new InventoryExcel(inventory);
    }

    toExcelList(inventories: Inventory[]): InventoryExcel[] {
        return inventories.map(inventory => this.toExcel(inventory));
    }

    get columnNames(): string[] {
        return this.headerNames(HEADERS);
    }

    get columnWidths(): number[] {
        return this.headerWidths(HEADERS);
    }

}