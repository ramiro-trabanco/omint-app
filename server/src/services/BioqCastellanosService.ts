import { PrestadorBase } from "./PrestadorBase";
import { cleanPrice, safeAccess} from "../utils/utils";

const INDEX_NAME = 2;
const INDEX_MEMBER_NUMBER = 1;
const INDEX_START_DATE = 3;
const INDEX_END_DATE = 3;
const INDEX_CODE = 4;
const INDEX_PRICE = 11;
const AMOUNT = "1";
const DESCRIPTION = "Laboratorio";


export class BioqCastellanosService extends PrestadorBase {
    constructor() {
        const providerNumber = "420431";
        const providerName = "Asociación Bioquimica de Castellanos";
        super(`${providerNumber}`, `${providerName} - ${providerNumber}`, `${providerName}`);
    }

    formatCode(value: string) {
        if (value.length <= 4) {
            return '66' + value.padStart(4, '0');
        }
        return value;
    }

    createLines(columns: string[]): string {
        const name = safeAccess(columns, INDEX_NAME);
        const memberNumber = safeAccess(columns, INDEX_MEMBER_NUMBER);
        const code = this.formatCode(safeAccess(columns, INDEX_CODE));
        const startDate = safeAccess(columns, INDEX_START_DATE);
        const endDate = safeAccess(columns, INDEX_END_DATE);
        const price = cleanPrice(safeAccess(columns, INDEX_PRICE));

        return this.createLine(
            name,
            memberNumber,
            this.id,
            this.providerName,
            startDate,
            endDate,
            code,
            DESCRIPTION,
            AMOUNT,
            price
        );
    }
}
