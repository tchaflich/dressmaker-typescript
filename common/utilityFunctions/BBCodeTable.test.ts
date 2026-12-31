import { PaletteColor } from "../colorPalette.ts";
import { FabricTagVanilla } from "../referenceData/FabricTag.ts";
import { BBCodeTable } from "./BBCodeTable.ts";

type TestRowObject = {
  teapot: boolean;
  waterLevel: number;
  leafTypes: string[];
};

const TEST_TEAPOT_COLUMNS = [
  {
    header: "Is there a teapot?",
    getFromRow: (row: TestRowObject) => (row.teapot ? "Yes" : "No"),
  },
  {
    header: "% water filled",
    getFromRow: (row: TestRowObject) => row.waterLevel,
  },
  {
    header: "Leaf types",
    getFromRow: (row: TestRowObject) => {
      return row.leafTypes.length ? row.leafTypes.join(", ") : "None";
    },
  },
];

const TEST_TEAPOT_ONE: TestRowObject = {
  teapot: true,
  waterLevel: 50,
  leafTypes: ["Green", "Oolong"],
};

const TEST_TEAPOT_TWO: TestRowObject = {
  teapot: false,
  waterLevel: 0,
  leafTypes: [],
};

describe("BBCodeTable", () => {
  describe("getFormattedRow", () => {
    test("returns according to column definitions", () => {
      const table = new BBCodeTable<TestRowObject>();
      table.setColumns(TEST_TEAPOT_COLUMNS);

      expect(table.getFormattedRow(TEST_TEAPOT_ONE)).toEqual([
        "Yes",
        50,
        "Green, Oolong",
      ]);
      expect(table.getFormattedRow(TEST_TEAPOT_TWO)).toEqual(["No", 0, "None"]);
    });
  });
  describe("getFormattedRows", () => {
    test("returns all rows set on the table", () => {
      const table = new BBCodeTable<TestRowObject>();
      table.setColumns(TEST_TEAPOT_COLUMNS);
      table.setRows([TEST_TEAPOT_ONE, TEST_TEAPOT_TWO]);
      expect(table.getFormattedRows()).toEqual([
        ["Yes", 50, "Green, Oolong"],
        ["No", 0, "None"],
      ]);
    });
    test("returns formatted rows from columns & rows set one-by-one", () => {
      const table = new BBCodeTable<TestRowObject>();
      table.addColumn(TEST_TEAPOT_COLUMNS[0]);
      table.addColumn(TEST_TEAPOT_COLUMNS[1]);
      table.addColumn(TEST_TEAPOT_COLUMNS[2]);
      table.addRow(TEST_TEAPOT_ONE);
      table.addRow(TEST_TEAPOT_TWO);
      expect(table.getFormattedRows()).toEqual([
        ["Yes", 50, "Green, Oolong"],
        ["No", 0, "None"],
      ]);
    });
  });
  describe("sortRows", () => {
    test("returns all rows set on the table", () => {
      const table = new BBCodeTable<TestRowObject>();
      table.setColumns(TEST_TEAPOT_COLUMNS);
      table.setRows([TEST_TEAPOT_ONE, TEST_TEAPOT_TWO]);
      table.sortRows((a, b) => {
        return a.waterLevel - b.waterLevel;
      });
      expect(table.getFormattedRows()).toEqual([
        ["No", 0, "None"],
        ["Yes", 50, "Green, Oolong"],
      ]);
    });
  });
  describe("printTable", () => {
    const header =
      "[tr][th]Is there a teapot?[/th][th]% water filled[/th][th]Leaf types[/th][/tr]";
    const rowOne = "[tr][td]Yes[/td][td]50[/td][td]Green, Oolong[/td][/tr]";
    const rowTwo = "[tr][td]No[/td][td]0[/td][td]None[/td][/tr]";

    test("prints empty table", () => {
      const empty = new BBCodeTable();
      expect(empty.printTable()).toEqual("[table][tr][/tr][/table]");
    });
    test("prints header columns with no rows", () => {
      const empty = new BBCodeTable<TestRowObject>();
      empty.setColumns(TEST_TEAPOT_COLUMNS);
      expect(empty.printTable()).toBe("[table]" + header + "[/table]");
    });
    test("prints out the whole table", () => {
      const table = new BBCodeTable<TestRowObject>();
      table.setColumns(TEST_TEAPOT_COLUMNS);
      table.setRows([TEST_TEAPOT_ONE, TEST_TEAPOT_TWO]);
      expect(table.printTable()).toEqual(
        "[table]" + header + rowOne + rowTwo + "[/table]",
      );
    });
    test("prints out the whole table, sorted after calling sortRows", () => {
      const table = new BBCodeTable<TestRowObject>();
      table.setColumns(TEST_TEAPOT_COLUMNS);
      table.setRows([TEST_TEAPOT_ONE, TEST_TEAPOT_TWO]);
      table.sortRows((a, b) => a.waterLevel - b.waterLevel);
      expect(table.printTable()).toEqual(
        "[table]" + header + rowTwo + rowOne + "[/table]",
      );
    });
  });

  describe("static formatters", () => {
    describe("formatUnlockLevel", () => {
      test("formats Unknown ranks I-V", () => {
        expect(BBCodeTable.formatUnlockLevel(0)).toBe("Lv 0 - Unknown I");
        expect(BBCodeTable.formatUnlockLevel(1)).toBe("Lv 1 - Unknown II");
        expect(BBCodeTable.formatUnlockLevel(2)).toBe("Lv 2 - Unknown III");
        expect(BBCodeTable.formatUnlockLevel(3)).toBe("Lv 3 - Unknown IV");
        expect(BBCodeTable.formatUnlockLevel(4)).toBe("Lv 4 - Unknown V");
      });
      test("formats Novice ranks I-V", () => {
        expect(BBCodeTable.formatUnlockLevel(5)).toBe("Lv 5 - Novice I");
        expect(BBCodeTable.formatUnlockLevel(6)).toBe("Lv 6 - Novice II");
        expect(BBCodeTable.formatUnlockLevel(7)).toBe("Lv 7 - Novice III");
        expect(BBCodeTable.formatUnlockLevel(8)).toBe("Lv 8 - Novice IV");
        expect(BBCodeTable.formatUnlockLevel(9)).toBe("Lv 9 - Novice V");
      });
      test("formats Master ranks I-V", () => {
        expect(BBCodeTable.formatUnlockLevel(45)).toBe("Lv 45 - Master I");
        expect(BBCodeTable.formatUnlockLevel(46)).toBe("Lv 46 - Master II");
        expect(BBCodeTable.formatUnlockLevel(47)).toBe("Lv 47 - Master III");
        expect(BBCodeTable.formatUnlockLevel(48)).toBe("Lv 48 - Master IV");
        expect(BBCodeTable.formatUnlockLevel(49)).toBe("Lv 49 - Master V");
      });
      test("formats Grandmaster rank", () => {
        expect(BBCodeTable.formatUnlockLevel(50)).toBe("Lv 50 - Grandmaster");
      });
      test("throws error for invalid unlockLevel", () => {
        expect(() => BBCodeTable.formatUnlockLevel(51)).toThrow();
      });
    });

    describe("formatTag", () => {
      test("returns tag string", () => {
        expect(BBCodeTable.formatTag(FabricTagVanilla.Casual, 25)).toEqual(
          "Casual 25",
        );
      });
    });

    describe("formatCoordinatingColor", () => {
      test("formats color", () => {
        const color: Pick<PaletteColor, "code" | "name"> = {
          code: "#00ff00",
          name: "Electric Green",
        };
        expect(
          BBCodeTable.formatCoordinatingColor(color as PaletteColor),
          // eslint-disable-next-line no-irregular-whitespace
        ).toEqual(`[color="#00ff00"]█[/color] Electric Green`);
      });
    });
  });
});
