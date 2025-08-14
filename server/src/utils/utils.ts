export function convertDate(inputDate: string): string {
    if (!inputDate) return "";
    const parts = inputDate.split("-");
    if (parts.length < 3) return inputDate;

    const [day, monAbbr, year] = parts.map(p => p.trim());
    const months: Record<string, string> = {
        Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06",
        Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12"
    };
    const mon = months[monAbbr] ?? monAbbr;
    const fullYear = parseInt(year, 10) > 50 ? `19${year}` : `20${year}`;
    return `${day}/${mon}/${fullYear}`;
}

export function safeAccess(columns: string[], index: number): string {
    return (columns[index] ?? "").trim();
}

export function applyReplacements(value: string, map: Record<string,string>): string {
    let out = value ?? "";
    Object.keys(map).forEach(k => {
        out = out.split(k).join(map[k]);
    });
    return out;
}

export function cleanPrice(value: string): string {
    return value
        .replace(/[\$ ]/g, '')
        .replace(/\./g, '')
        .replace(/,/g, '.')
}

export function omitCreateLine(lineValue: string, omitLinesValue: string[]): boolean {
    return !omitLinesValue.includes(lineValue);
}