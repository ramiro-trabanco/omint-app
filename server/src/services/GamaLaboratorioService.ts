import { PrestadorBase } from "./PrestadorBase";
import { cleanPrice, safeAccess, omitCreateLine } from "../utils/utils";

const INDEX_NAME = 1;
const INDEX_MEMBER_NUMBER = 0;
const INDEX_START_DATE = 3;
const INDEX_END_DATE = 3;
const INDEX_CODE = 4;
const INDEX_PRICE = 6;
const AMOUNT = "1";
const DESCRIPTION = "Laboratorio";
const OMIT_LINES = [
    "PRESTADOR",
    "N� DE ASOCIADO",
    "INSTITUCION",
    "PERIODO",
    ""
]


export class GamaLaboratorioService extends PrestadorBase {
    constructor() {
        const providerNumber = "66358x";
        const providerName = "Gama Laboratorios";
        super(`${providerNumber}`, `${providerName} - ${providerNumber}`, `${providerName}`);
    }


    createLines(columns: string[]): string {

        const name = safeAccess(columns, INDEX_NAME);
        const memberNumber = safeAccess(columns, INDEX_MEMBER_NUMBER);
        if (!omitCreateLine(memberNumber, OMIT_LINES)) {
            return '';
        }
        const code = safeAccess(columns, INDEX_CODE);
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
