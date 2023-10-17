export class UnitCode {
    id?: number;
    createdAt?: Date;
    code?: string;
    description?: string;
    nameComplete?: string;

    static initialize() {
        return {
            id: undefined,
            createdAt: undefined,
            code: undefined,
            description: undefined,
            nameComplete: undefined,
        } as UnitCode;
    }
}
