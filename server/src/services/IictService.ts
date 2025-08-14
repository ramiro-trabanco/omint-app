import { PrestadorBase } from "./PrestadorBase";
import { cleanPrice, safeAccess } from "../utils/utils";

const INDEX_NAME = 7;
const INDEX_MEMBER_NUMBER = 5;
const INDEX_START_DATE = 3;
const INDEX_END_DATE = 3;
const INDEX_CODE = 14;
const INDEX_PRICE = 17;
const AMOUNT = "1";
const INDEX_DESCRIPTION = 15;


export class IictService extends PrestadorBase {
    constructor() {
        const providerNumber = "213673";
        const providerName = "IICT";
        super(`${providerNumber}`, `${providerName} - ${providerNumber}`, `${providerName}`);
    }


    createLines(columns: string[]): string {

        const name = safeAccess(columns, INDEX_NAME);
        const memberNumber = safeAccess(columns, INDEX_MEMBER_NUMBER);
        const code = safeAccess(columns, INDEX_CODE);
        const startDate = safeAccess(columns, INDEX_START_DATE);
        const endDate = safeAccess(columns, INDEX_END_DATE);
        const price = cleanPrice(safeAccess(columns, INDEX_PRICE));
        const description = safeAccess(columns, INDEX_DESCRIPTION);

        return this.createLine(
            name,
            memberNumber,
            this.id,
            this.providerName,
            startDate,
            endDate,
            code,
            description,
            AMOUNT,
            price
        );
    }
}
