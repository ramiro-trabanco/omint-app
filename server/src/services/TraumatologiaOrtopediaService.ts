import { PrestadorBase } from "./PrestadorBase";
import { safeAccess } from "../utils/utils";

const INDEX_NAME = 1;
const INDEX_MEMBER_NUMBER = 12;
const INDEX_START_DATE = 2;
const INDEX_END_DATE = 2;
const INDEX_CODE = 3;
const INDEX_DESCRIPTION = 4;
const INDEX_AMOUNT = 5;
const INDEX_PRICE = 6;

export class TraumatologiaOrtopediaService extends PrestadorBase {
    constructor() {
        const providerNumber = "034025";
        const providerName = "Traumatologia y Ortopedia";
        super(`${providerNumber}`, `${providerName} - ${providerNumber}`, `${providerName}`);
    }
    createLines(columns: string[]): string {
        const name = safeAccess(columns, INDEX_NAME);
        const memberNumber = safeAccess(columns, INDEX_MEMBER_NUMBER);
        const code = safeAccess(columns, INDEX_CODE);
        const startDate = safeAccess(columns, INDEX_START_DATE);
        const endDate = safeAccess(columns, INDEX_END_DATE);
        const price = safeAccess(columns, INDEX_PRICE);
        const description = safeAccess(columns, INDEX_DESCRIPTION);
        const amount = safeAccess(columns, INDEX_AMOUNT);
        const specialty = code === '420101' ? '40.00' : '53.00'

        return this.createLine(
            name,
            memberNumber,
            this.id,
            this.providerName,
            startDate,
            endDate,
            code,
            description,
            amount,
            price,
            specialty
        );
    }
}
