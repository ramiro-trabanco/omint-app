import { PrestadorBase } from "./PrestadorBase";
import { applyReplacements, safeAccess } from "../utils/utils";

const INDEX_NAME = 2;
const INDEX_MEMBER_NUMBER = 3;
const INDEX_START_DATE = 6;
const INDEX_END_DATE = 7;
const INDEX_CODE = 8;
const INDEX_DESCRIPTION = 9;
const INDEX_AMOUNT = 11;
const INDEX_PRICE = 12;

const replacements: Record<string, string> = {
    "180204": "180301",
    "170111": "901727",
    "341103": "342013",
    "341101": "342001",
    "341113": "342014",
    "341112": "342014",
    "180127": "180124",
    "340226": "340225",
    "180125": "180601",
    "341109": "342013",
    "170118": "170119",
};

export class CdcService extends PrestadorBase {
    constructor() {
        const providerNumber = "0A6IP0";
        const providerName = "Clínica de Cuyo";
        super(`${providerNumber}`, `${providerName} - ${providerNumber}`, `${providerName}`);
    }
    createLines(columns: string[]): string {
        const name = safeAccess(columns, INDEX_NAME);
        const memberNumber = safeAccess(columns, INDEX_MEMBER_NUMBER);
        const rawCode = safeAccess(columns, INDEX_CODE);
        const code = applyReplacements(rawCode, replacements);
        const startDate = safeAccess(columns, INDEX_START_DATE);
        const rawEndDate = safeAccess(columns, INDEX_END_DATE);
        const endDate = rawEndDate === "0" ? startDate : rawEndDate;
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
