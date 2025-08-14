import { PrestadorBase } from "./PrestadorBase";
import { cleanPrice, safeAccess } from "../utils/utils";

const INDEX_NAME = 12;
const INDEX_MEMBER_NUMBER = 11;
const INDEX_START_DATE = 13;
const INDEX_END_DATE = 13;
const INDEX_CODE = 16;
const INDEX_PRICE = 18;
const AMOUNT = "1";
const DESCRIPTION = "Laboratorio";


export class BioqSanLorenzoService extends PrestadorBase {
    constructor() {
        const providerNumber = "213659";
        const providerName = "Asociación Bioquímica de San Lorenzo";
        super(`${providerNumber}`, `${providerName} - ${providerNumber}`, `${providerName}`);
    }

    convertDate(inputDate: string): string {
        const months: Record<string, string> = {
            Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06',
            Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12'
        };

        const [dayStr, monthAbbr, yearStr] = inputDate.split('-');
        if (!dayStr || !monthAbbr || !yearStr || !months[monthAbbr]) {
            throw new Error(`Invalid date format: ${inputDate}`);
        }

        const day = dayStr.padStart(2, '0');
        const fullYear = parseInt(yearStr, 10) > 50 ? '19' + yearStr : '20' + yearStr;
        const month = months[monthAbbr];

        return `${day}/${month}/${fullYear}`;
    }

    createLines(columns: string[]): string  {
        const name = safeAccess(columns, INDEX_NAME);
        const memberNumber = safeAccess(columns, INDEX_MEMBER_NUMBER);
        const code = safeAccess(columns, INDEX_CODE);
        const startDate = this.convertDate(safeAccess(columns, INDEX_START_DATE));
        const endDate = this.convertDate(safeAccess(columns, INDEX_END_DATE));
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
