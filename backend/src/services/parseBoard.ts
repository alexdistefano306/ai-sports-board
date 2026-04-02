import axios from "axios";
import { parse as parseCsv } from "csv-parse/sync";
import xlsx from "xlsx";

function rowsFromWorksheet(sheet: xlsx.WorkSheet): unknown[] {
  return xlsx.utils.sheet_to_json(sheet, { defval: "" });
}

export function parseWorkbook(buffer: Buffer, filename: string): unknown[] {
  const lower = filename.toLowerCase();
  if (lower.endsWith(".csv")) {
    return parseCsv(buffer, { columns: true, skip_empty_lines: true, bom: true });
  }

  const workbook = xlsx.read(buffer, { type: "buffer" });
  const firstSheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[firstSheetName];
  return rowsFromWorksheet(sheet);
}

function convertGoogleSheetUrlToCsv(url: string): string {
  const match = url.match(/\/d\/([^/]+)/);
  if (!match) throw new Error("Invalid Google Sheet URL.");
  const id = match[1];
  const gidMatch = url.match(/[?#&]gid=([0-9]+)/);
  const gid = gidMatch?.[1] ?? "0";
  return `https://docs.google.com/spreadsheets/d/${id}/export?format=csv&gid=${gid}`;
}

export async function parsePublicGoogleSheet(url: string): Promise<unknown[]> {
  const exportUrl = convertGoogleSheetUrlToCsv(url);
  const response = await axios.get<string>(exportUrl, { responseType: "text", timeout: 20000 });
  return parseCsv(response.data, { columns: true, skip_empty_lines: true, bom: true });
}
