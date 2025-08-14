import { PrestadorBase } from "./PrestadorBase";
import { safeAccess } from "../utils/utils";

const INDEX_MEMBER_NUMBER = 3;
const INDEX_START_DATE = 2;
const INDEX_END_DATE = 2;
const INDEX_CODE = 4;
const INDEX_DESCRIPTION = 4;
const INDEX_AMOUNT = 5;
const INDEX_PRICE = 6;
const NAME = "Socio sin nombre";


export class BioqSaltaService extends PrestadorBase {
    constructor() {
        const providerNumber = "866164";
        const providerName = "Asociación Bioquímica de Salta";
        super(`${providerNumber}`, `${providerName} - ${providerNumber}`, `${providerName}`);
    }

    formatCode(value: string) {
        const firstPart = value.split('-')[0];

        let prefix = '66'

        const formattedCode = `${prefix}${firstPart.padStart(4, '0')}`;

        return formattedCode;
    }

    createLines(columns: string[]): string {
        const memberNumber = safeAccess(columns, INDEX_MEMBER_NUMBER);
        const code = this.formatCode(safeAccess(columns, INDEX_CODE));
        const startDate = safeAccess(columns, INDEX_START_DATE);
        const endDate = safeAccess(columns, INDEX_END_DATE);
        const price = safeAccess(columns, INDEX_PRICE);
        const description = safeAccess(columns, INDEX_DESCRIPTION);
        const amount = safeAccess(columns, INDEX_AMOUNT);

        return this.createLine(
            NAME,
            memberNumber,
            this.id,
            this.providerName,
            startDate,
            endDate,
            code,
            description,
            amount,
            price
        );
    }
}
