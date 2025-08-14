import { PrestadorBase } from "./PrestadorBase";
import { cleanPrice, safeAccess, omitCreateLine } from "../utils/utils";

const INDEX_NAME = 4;
const INDEX_MEMBER_NUMBER = 3;
const INDEX_START_DATE = 0;
const INDEX_END_DATE = 0;
const INDEX_CODE = 5;
const INDEX_PRICE = 7;
const AMOUNT = "1";
const INDEX_DESCRIPTION = 6;
const OMIT_LINES = [
    '0',
    '',
    'Obra social:',
    'Periodo:',
    'Fecha de cierre:',
    'FECHA O.S',
    'Sub-total',
    'RESUMEN',
    'Cantidad de O.S:',
    'Cantidad de pr�cticas:',
    'Total:',
    'LAC ABRAHAM SRL LABORATORIO DE ANALISIS CLINICOS'
];


export class LabAbrahamService extends PrestadorBase {
    constructor() {
        const providerNumber = "425164";
        const providerName = "Laboratorio Abraham";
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
