import { PrestadorBase } from "./PrestadorBase";
import { cleanPrice, safeAccess, omitCreateLine } from "../utils/utils";

const NAME = "Socio sin nombre";
const INDEX_MEMBER_NUMBER = 0;
const INDEX_START_DATE = 2;
const INDEX_END_DATE = 2;
const INDEX_CODE = 1;
const INDEX_PRICE = 3;
const AMOUNT = "1";
const DESCRIPTION = "Laboratorio";

export class BioqPergaminoService extends PrestadorBase {
    constructor() {
        const providerNumber = "580026";
        const providerName = "Circulo Bioquimico de Pergamino";
        super(`${providerNumber}`, `${providerName} - ${providerNumber}`, `${providerName}`);
    }


    createLines(columns: string[]): string {

        const memberNumber = safeAccess(columns, INDEX_MEMBER_NUMBER);
        const code = safeAccess(columns, INDEX_CODE);
        const startDate = safeAccess(columns, INDEX_START_DATE);
        const endDate = safeAccess(columns, INDEX_END_DATE);
        const price = cleanPrice(safeAccess(columns, INDEX_PRICE));

        return this.createLine(
            NAME,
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
