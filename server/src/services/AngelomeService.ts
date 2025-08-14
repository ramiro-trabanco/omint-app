import { PrestadorBase } from "./PrestadorBase";
import { applyReplacements, cleanPrice, safeAccess } from "../utils/utils";
import { DOCTOR_SPECIALTIES_ANGELOME, DOCTOR_SPECIALTY_DEFAULT, DoctorSpecialty } from "../utils/constants";

const INDEX_NAME = 6;
const INDEX_MEMBER_NUMBER = 7;
const INDEX_START_DATE = 5;
const INDEX_END_DATE = 5;
const INDEX_CODE = 2;
const INDEX_DESCRIPTION = 3;
const INDEX_PRICE = 4;
const INDEX_SPECIALTY_NAME = 0;
const INDEX_AMOUNT = 1;

const replacements: Record<string, string> = {
    "420111": "421901",
    "185019": "180202",
    "180133": "180124"
};

export class AngelomeService extends PrestadorBase {
    constructor() {
        const providerNumber = "287380";
        const providerName = "Centro Integral de Salud Angelome";
        super(`${providerNumber}`, `${providerName} - ${providerNumber}`, `${providerName}`);
    }

    getSpecialtyValue(specialtyName: string): string {
        const specialty = DOCTOR_SPECIALTIES_ANGELOME.find(
            (s: DoctorSpecialty) => s.name.toLowerCase() === specialtyName.toLowerCase()
        );
        return specialty ? specialty.specialtyValue : DOCTOR_SPECIALTY_DEFAULT;
    }

    createLines(columns: string[]): string {
        const name = safeAccess(columns, INDEX_NAME);
        const memberNumber = safeAccess(columns, INDEX_MEMBER_NUMBER);
        const rawCode = safeAccess(columns, INDEX_CODE);
        const code = applyReplacements(rawCode, replacements);
        const startDate = safeAccess(columns, INDEX_START_DATE);
        const endDate = safeAccess(columns, INDEX_END_DATE);
        const price = cleanPrice(safeAccess(columns, INDEX_PRICE));
        const description = safeAccess(columns, INDEX_DESCRIPTION);
        const amount = safeAccess(columns, INDEX_AMOUNT);
        const specialtyName = safeAccess(columns, INDEX_SPECIALTY_NAME);
        const specialty = this.getSpecialtyValue(specialtyName);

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
            price,
            specialty
        );
    }
}
