import fs from "fs/promises";
import path from "path";
import { DOCTOR_SPECIALTY_DEFAULT } from "../utils/constants";

export type ProcessResult = { outputPath: string };

export abstract class PrestadorBase {
    constructor(
        public id: string,
        public displayName: string,
        public providerName: string
    ) {}


    async readFile(filePath: string): Promise<string> {
        return await fs.readFile(filePath, { encoding: "utf8" });
    }

    async saveFile(outputDir: string, fileName: string, data: string): Promise<string> {
        await fs.mkdir(outputDir, { recursive: true });
        const outputPath = path.join(outputDir, fileName);
        await fs.writeFile(outputPath, data, "utf8");
        return outputPath;
    }

    // Obligatorio para cada subclase. Edita la data y crea cada una de las líneas según la lógica del prestador
    abstract createLines(columns: string[]): string;

    // Crear línea con el formato soportado para luego procesar por EDI
    createLine(name: string, memberNumber: string, providerNumber: string, providerName: string, startDate: string, endDate: string, code: string, description: string, amount: string, price: string, specialty: string = DOCTOR_SPECIALTY_DEFAULT): string {
        return `CENT;AM;${name};${memberNumber};II;${providerNumber};${startDate};${endDate};${code};${description};;${amount};${price};${specialty};;;;;;II;${providerNumber};${providerName};;;;;;;99999999;MN;C;;;;;0`
    }

    async createFile(inputPath: string, outputDir: string, originalName: string): Promise<ProcessResult> {
        const data = await this.readFile(inputPath);

        const lines = data.split(/\r?\n/);
        const editedLines: string[] = [];

        for (let i = 0; i < lines.length; i++) {
            const raw = lines[i];
            if (raw.trim() === "") continue;

            const columns = raw.split(";");
            const newLine = this.createLines(columns);

            if (newLine !== null && typeof newLine !== "undefined") {
                editedLines.push(newLine);
            }
        }

        const { name } = path.parse(originalName);
        const outputName = `${name}_procesado_${Date.now()}.txt`;
        const outputPath = await this.saveFile(outputDir, outputName, editedLines.join("\r\n"));
        return { outputPath };
    }
}
