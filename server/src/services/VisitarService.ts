import { PrestadorBase } from "./PrestadorBase";
import { applyReplacements, safeAccess } from "../utils/utils";

const INDEX_NAME = 3;
const INDEX_MEMBER_NUMBER = 4;
const INDEX_START_DATE = 13;
const INDEX_END_DATE = 13;
const INDEX_CODE = 6;
const INDEX_DESCRIPTION = 7;
const INDEX_AMOUNT = 11;
const INDEX_PRICE = 9;

const replacements: Record<string, string> = {
    ";1-": ";",
    ";420104": ";420102",
    ";420401": ";420101",
    ";420417": ";420101",
    ";420421": ";420101",
    ";420105": ";420101",
    ";420107": ";420101",
    ";420416": ";420101",
    ";420409": ";420101",
    ";420305": ";420101",
    ";420422": ";420101",
    ";260604": ";904607",
    ";260607": ";342001",
    ";420304": ";420101",
    ";420406": ";420101",
    ";420433": ";420101",
    ";420106": ";420101",
    ";180305": ";180301",
    ";180218": ";180601",
    ";180216": ";180124",
    ";180207": ";180103",
    ";170217": ";901727",
    ";18-": ";660",
    ";2-": ";660",
    ";6601;": ";660001;",
    ";66022;": ";660022;",
    ";660200;": ";661035;",
    ";6609127;": ";669127;",
    ";6601040;": ";661040;",
    ";6601035;": ";661035;",
    ";6601060;": ";661060;",
    ";6601157;": ";661157;",
    ";6601135;": ";661136;",
    ";6601130;": ";661130;",
    ";6601180;": ";661180;",
    ";66063;": ";660063;",
    ";250110": ";250104",
    ";420427": ";420101",
    ";420109": ";420101",
    ";420425": ";420101",
    ";180347": ";180301",
    ";420419": ";420101",
    ";500101": ";420101",
    ";990003;": ";904606;",
    ";990181;": ";904807;",
    ";6606452;": ";661130;",
    ";34-941076": ";420102",
    ";260701": ";341201",
    "�": ""
};

export class VisitarService extends PrestadorBase {

    constructor() {
        const providerNumber = "585544";
        const providerName = "Visitar";
        super(`${providerNumber}`, `${providerName} - ${providerNumber}`, `${providerName}`);
    }

    formatDate(date: string): string {
        if (!date) {
            return '';
        }

        const cleanDate = date.replace(/[\r\n]/g, '');

        const dateParts = cleanDate.split('/');
        if (dateParts.length !== 3) {
            return date;
        }

        const [day, month, year] = dateParts.map(Number);

        const formattedDay = day.toString().padStart(2, '0');
        const formattedMonth = month.toString().padStart(2, '0');

        return `${formattedDay}/${formattedMonth}/${year}`;
    }

    createLines(columns: string[]): string {
        const name = safeAccess(columns, INDEX_NAME);
        const memberNumber = safeAccess(columns, INDEX_MEMBER_NUMBER);
        const rawCode = safeAccess(columns, INDEX_CODE);
        const code = applyReplacements(rawCode, replacements);
        const startDate = this.formatDate(safeAccess(columns, INDEX_START_DATE));
        const rawEndDate = this.formatDate(safeAccess(columns, INDEX_END_DATE));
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
