import { PrestadorBase } from "./PrestadorBase";
import { applyReplacements, safeAccess } from "../utils/utils";

const INDEX_NAME = 7;
const INDEX_MEMBER_NUMBER = 6;
const INDEX_START_DATE = 5;
const INDEX_END_DATE = 5;
const INDEX_CODE = 8;
const INDEX_DESCRIPTION = 9;
const INDEX_AMOUNT = 10;
const INDEX_PRICE = 11;

const replacements: Record<string, string> = {
    "AS-": "",
    "NB": "66",
    "42.11.11": "420102",
    "42.01.03": "420101"
};

export class ClinicaCuyoService extends PrestadorBase {
    constructor() {
        const providerNumber = "190036";
        const providerName = "Clínica de Cuyo";
        super(`${providerNumber}`, `${providerName} - ${providerNumber}`, `${providerName}`);
    }

    createLines(columns: string[]): string  {
        const name = safeAccess(columns, INDEX_NAME);
        const memberNumber = safeAccess(columns, INDEX_MEMBER_NUMBER);
        const rawCode = safeAccess(columns, INDEX_CODE);
        const code = applyReplacements(rawCode, replacements);
        const startDate = safeAccess(columns, INDEX_START_DATE);
        const endDate = safeAccess(columns, INDEX_END_DATE);
        const price = safeAccess(columns, INDEX_PRICE);
        const description = safeAccess(columns, INDEX_DESCRIPTION);
        const amount = safeAccess(columns, INDEX_AMOUNT);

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
            price
        );
    }
}
