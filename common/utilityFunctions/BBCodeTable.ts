import { PaletteColor } from "../colorPalette.ts";

type Stringable = string | number | undefined | null;

type Column<T> = {
  /**
   * What goes in the top part
   * @example Fabric Name
   */
  header: string;

  /**
   * Function to get the display value from a row
   * You can do whatever you want in here!
   * Only set one of {code, getFromRow}
   * @example (row: T) => someFormattingFunction(row.foo);
   */
  getFromRow: (row: T) => Stringable;
};

export class BBCodeTable<RowObject> {
  private columns: Array<Column<RowObject>> = [];
  private rows: Array<RowObject> = [];

  public setColumns(columns: Array<Column<RowObject>>) {
    this.columns = columns;
  }
  public addColumn(column: Column<RowObject>) {
    this.columns.push(column);
  }

  public setRows(rows: Array<RowObject>) {
    this.rows = rows;
  }
  public addRow(row: RowObject) {
    this.rows.push(row);
  }

  public sortRows(comparator: (a: RowObject, b: RowObject) => number) {
    this.rows.sort(comparator);
  }

  public getFormattedRow(row: RowObject): Stringable[] {
    return this.columns.map((column) => {
      return column.getFromRow(row);
    });
  }

  public getFormattedRows() {
    return this.rows.map((row) => this.getFormattedRow(row));
  }

  public printTable() {
    const headerRow = `[tr]${this.columns.map((col) => `[th]${col.header}[/th]`).join("")}[/tr]`;
    const rows = this.getFormattedRows().map((row) => {
      return `[tr]${row.map((element) => `[td]${element}[/td]`).join("")}[/tr]`;
    });
    return `[table]${headerRow}${rows.join("")}[/table]`;
  }

  private static unlockRank = [
    "Unknown",
    "Novice",
    "Apprentice",
    "Journeyman",
    "Respected",
    "Professional",
    "Renowned",
    "Revered",
    "Illustrious",
    "Master",
  ];
  private static unlockSubRank = ["I", "II", "III", "IV", "V"];
  public static formatUnlockLevel(unlockLevel: number) {
    if (unlockLevel > 50) {
      throw new Error("Unlock level caps at 50");
    }
    if (unlockLevel == 50) {
      return "Lv 50 - Grandmaster";
    }
    const rank = Math.floor(unlockLevel / 5);
    const subRank = unlockLevel - rank * 5;

    return `Lv ${unlockLevel} - ${this.unlockRank[rank]} ${this.unlockSubRank[subRank]}`;
  }

  public static formatTag(tag: string, weight: number) {
    return `${tag} ${weight}`;
  }

  public static formatColorSwatch(colorCode: string) {
    return `[color="${colorCode}"]█[/color]`;
  }

  public static formatCoordinatingColor(paletteColor: PaletteColor) {
    return `${BBCodeTable.formatColorSwatch(paletteColor.code)}\u{00A0}${paletteColor.name}`;
  }
}
