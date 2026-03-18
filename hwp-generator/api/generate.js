const ExcelJS = require("exceljs");

const COLUMNS = [
  { key: "batch_id", header: "배치 ID", width: 12 },
  { key: "category", header: "분류", width: 15 },
  { key: "attribute_type", header: "속성 유형", width: 15 },
  { key: "issue_summary", header: "이슈 요약", width: 35 },
  { key: "reference_note", header: "참조 문서", width: 22 },
  { key: "current_status", header: "현재 상태", width: 28 },
  { key: "impact_index", header: "영향도", width: 10, group: "index" },
  { key: "priority_index", header: "우선순위", width: 10, group: "index" },
  { key: "composite_index", header: "종합지수", width: 10, group: "index" },
  { key: "status_grade", header: "등급", width: 10 },
  { key: "action_notes", header: "조치 사항", width: 40 },
  { key: "post_action_index", header: "조치후 지수", width: 12 },
  { key: "scheduled_date", header: "예정일", width: 14 },
  { key: "closed_date", header: "완료일", width: 14 },
  { key: "owner_name", header: "담당자", width: 12 },
  { key: "pic1", header: "사진", width: 20 },
];

const STYLES = {
  headerFont: { name: "맑은 고딕", size: 10, bold: true, color: { argb: "FFFFFFFF" } },
  headerFill: { type: "pattern", pattern: "solid", fgColor: { argb: "FF2B4C7E" } },
  groupHeaderFill: { type: "pattern", pattern: "solid", fgColor: { argb: "FF3A6BA5" } },
  dataFont: { name: "맑은 고딕", size: 9 },
  gradeColors: {
    "주의": { argb: "FFFDE8E8" },
    "보통": { argb: "FFFFF8E1" },
    "양호": { argb: "FFE8F5E9" },
  },
  border: {
    top: { style: "thin", color: { argb: "FFB0B0B0" } },
    left: { style: "thin", color: { argb: "FFB0B0B0" } },
    bottom: { style: "thin", color: { argb: "FFB0B0B0" } },
    right: { style: "thin", color: { argb: "FFB0B0B0" } },
  },
};

function generateExcel(data) {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "HWP Generator API";
  workbook.created = new Date();

  const sheet = workbook.addWorksheet("검토 보고서", {
    properties: { defaultRowHeight: 24 },
  });

  // Title
  const titleRow = sheet.addRow(["검토 보고서"]);
  titleRow.height = 40;
  sheet.mergeCells(1, 1, 1, COLUMNS.length);
  const titleCell = titleRow.getCell(1);
  titleCell.font = { name: "맑은 고딕", size: 16, bold: true, color: { argb: "FF2B4C7E" } };
  titleCell.alignment = { horizontal: "center", vertical: "middle" };

  // Group header row
  const groupRow = sheet.addRow([]);
  groupRow.height = 28;

  const indexCols = [];
  COLUMNS.forEach((col, i) => {
    if (col.group === "index") indexCols.push(i + 1);
  });

  if (indexCols.length > 1) {
    sheet.mergeCells(2, indexCols[0], 2, indexCols[indexCols.length - 1]);
    const groupCell = groupRow.getCell(indexCols[0]);
    groupCell.value = "Index";
    groupCell.font = STYLES.headerFont;
    groupCell.fill = STYLES.groupHeaderFill;
    groupCell.alignment = { horizontal: "center", vertical: "middle" };
    groupCell.border = STYLES.border;
  }

  COLUMNS.forEach((col, i) => {
    if (!col.group) {
      sheet.mergeCells(2, i + 1, 3, i + 1);
      const cell = groupRow.getCell(i + 1);
      cell.value = col.header;
      cell.font = STYLES.headerFont;
      cell.fill = STYLES.headerFill;
      cell.alignment = { horizontal: "center", vertical: "middle", wrapText: true };
      cell.border = STYLES.border;
    }
  });

  // Sub header row
  const subHeaderRow = sheet.addRow([]);
  subHeaderRow.height = 28;

  COLUMNS.forEach((col, i) => {
    if (col.group) {
      const cell = subHeaderRow.getCell(i + 1);
      cell.value = col.header;
      cell.font = STYLES.headerFont;
      cell.fill = STYLES.headerFill;
      cell.alignment = { horizontal: "center", vertical: "middle", wrapText: true };
      cell.border = STYLES.border;
    }
  });

  COLUMNS.forEach((col, i) => {
    sheet.getColumn(i + 1).width = col.width;
  });

  // Data rows
  const entries = data.review_entries || [];
  const batchGroups = new Map();
  entries.forEach((entry) => {
    if (!batchGroups.has(entry.batch_id)) batchGroups.set(entry.batch_id, []);
    batchGroups.get(entry.batch_id).push(entry);
  });

  let currentRow = 4;

  batchGroups.forEach((batchEntries, batchId) => {
    const startRow = currentRow;

    batchEntries.forEach((entry) => {
      const rowData = COLUMNS.map((col) => {
        if (col.key === "pic1") return "";
        return entry[col.key] !== undefined ? entry[col.key] : "";
      });

      const row = sheet.addRow(rowData);
      row.height = 60;

      COLUMNS.forEach((col, colIdx) => {
        const cell = row.getCell(colIdx + 1);
        cell.font = STYLES.dataFont;
        cell.alignment = { vertical: "middle", wrapText: true };
        cell.border = STYLES.border;

        if (col.group === "index" || col.key === "status_grade" || col.key === "post_action_index") {
          cell.alignment = { horizontal: "center", vertical: "middle", wrapText: true };
        }

        if (col.key === "status_grade" && STYLES.gradeColors[entry.status_grade]) {
          cell.fill = { type: "pattern", pattern: "solid", fgColor: STYLES.gradeColors[entry.status_grade] };
          cell.font = { ...STYLES.dataFont, bold: true };
        }
      });

      currentRow++;
    });

    if (batchEntries.length > 1) {
      const mergeKeys = ["batch_id", "reference_note", "impact_index", "priority_index", "composite_index", "status_grade", "post_action_index", "scheduled_date", "closed_date", "owner_name", "pic1"];

      mergeKeys.forEach((key) => {
        const colIdx = COLUMNS.findIndex((c) => c.key === key);
        if (colIdx === -1) return;

        const values = batchEntries.map((e) => e[key]);
        const allSame = values.every((v) => v === values[0]);

        if (allSame || key === "batch_id" || key === "pic1") {
          sheet.mergeCells(startRow + 1, colIdx + 1, startRow + batchEntries.length, colIdx + 1);
          const cell = sheet.getCell(startRow + 1, colIdx + 1);
          cell.alignment = { horizontal: "center", vertical: "middle", wrapText: true };
        }
      });
    }
  });

  sheet.autoFilter = {
    from: { row: 3, column: 1 },
    to: { row: currentRow, column: COLUMNS.length },
  };

  sheet.views = [{ state: "frozen", ySplit: 3, xSplit: 1 }];

  return workbook;
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "POST only" });
  }

  try {
    const data = req.body;

    if (!data.review_entries || !Array.isArray(data.review_entries)) {
      return res.status(400).json({ error: "review_entries array is required" });
    }

    const workbook = generateExcel(data);
    const buffer = await workbook.xlsx.writeBuffer();

    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    res.setHeader("Content-Disposition", 'attachment; filename="report.xlsx"');
    res.send(Buffer.from(buffer));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
