import { PrestadorBase } from "./PrestadorBase";
import { cleanPrice, safeAccess } from "../utils/utils";

const INDEX_NAME = 2;
const INDEX_MEMBER_NUMBER = 3;
const INDEX_START_DATE = 1;
const INDEX_END_DATE = 1;
const INDEX_CODE = 0;
const DESCRIPTION = 'Visita en consultorio';
const INDEX_PRICE = 6;

export class SmiService extends PrestadorBase {
    constructor() {
        const providerNumber = "426787";
        const providerName = "SMI";
        super(`${providerNumber}`, `${providerName} - ${providerNumber}`, `${providerName}`);
    }
    createLines(columns: string[]): string {
        const name = safeAccess(columns, INDEX_NAME);
        const memberNumber = safeAccess(columns, INDEX_MEMBER_NUMBER);
        const code = safeAccess(columns, INDEX_CODE);
        const startDate = safeAccess(columns, INDEX_START_DATE);
        const endDate = safeAccess(columns, INDEX_END_DATE);
        const price = cleanPrice(safeAccess(columns, INDEX_PRICE));
        const amount = '1';

        return this.createLine(
            name,
            memberNumber,
            this.id,
            this.providerName,
            startDate,
            endDate,
            code,
            DESCRIPTION,
            amount,
            price
        );
    }
}
