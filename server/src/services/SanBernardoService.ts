import { PrestadorBase } from "./PrestadorBase";
import { applyReplacements, cleanPrice, safeAccess } from "../utils/utils";
import {
    DOCTOR_SPECIALTIES_SAN_BERNARDO,
    DOCTOR_SPECIALTY_DEFAULT,
    DoctorSpecialty
} from "../utils/constants";

const INDEX_NAME = 1;
const INDEX_MEMBER_NUMBER = 2;
const INDEX_START_DATE = 0;
const INDEX_END_DATE = 0;
const INDEX_CODE = 4;
const INDEX_DESCRIPTION = 5;
const INDEX_PRICE = 7;
const INDEX_SPECIALTY_NAME = 3;
const INDEX_AMOUNT = 6;

const replacements: Record<string, string> = {
    "GUARDIA CSB .": "420102",
    "CONSULTA DE ESPECIALISTA": "420101",
    "881807": "180124",
    "180190": "180301"
};

export class SanBernardoService extends PrestadorBase {
    constructor() {
        const providerNumber = "426589";
        const providerName = "Clínica San Bernardo";
        super(`${providerNumber}`, `${providerName} - ${providerNumber}`, `${providerName}`);
    }

    getSpecialtyValue(specialtyName: string): string {
        const specialty = DOCTOR_SPECIALTIES_SAN_BERNARDO.find(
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
