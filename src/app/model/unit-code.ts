export class UnitCode {
    id?: number;
    code?: string;
    description?: string;
    nameComplete?: string;

    static initialize() {
        return {
            id: undefined,
            code: undefined,
            description: undefined,
            nameComplete: undefined,
        } as UnitCode;
    }
}
