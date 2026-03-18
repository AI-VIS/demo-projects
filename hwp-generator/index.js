const express = require("express");
const ExcelJS = require("exceljs");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const app = express();
app.use(express.json({ limit: "50mb" }));
app.use(express.static("public"));

// Image upload storage
const upload = multer({ dest: "uploads/" });

// Sample data for testing
const SAMPLE_DATA = {
  review_entries: [
    {
      entry_id: 9011,
      batch_id: 4401,
      category: "물류 처리",
      attribute_type: "운영 조건",
      issue_summary: "적층 구간에서 정렬 불균형 발생 가능",
      reference_note: "내부 운영 기준서 38-A",
      current_status: "허용 범위 및 결속 상태 확인 중",
      impact_index: 4,
      priority_index: 3,
      composite_index: 12,
      status_grade: "보통",
      action_notes:
        "1) 적층 한계치 초과 감지 2) 하부 상태 및 정렬 편차 정기 확인",
      post_action_index: 6,
      scheduled_date: "2026-01-05",
      closed_date: "2026-01-05",
      owner_name: "담당자A",
      task_ref: 1771250713615,
      sort_no: 0,
    },
    {
      entry_id: 9012,
      batch_id: 4401,
      category: "배선 정리",
      attribute_type: "작업 상태",
      issue_summary: "보조 고정 절차 미준수로 인한 이탈 가능",
      reference_note: "내부 운영 기준서 38-A",
      current_status: "보조 장비 사용 여부 확인 중",
      impact_index: 4,
      priority_index: 3,
      composite_index: 12,
      status_grade: "보통",
      action_notes: "1) 고정 장치 사용 여부 점검",
      post_action_index: 6,
      scheduled_date: "2026-01-05",
      closed_date: "2026-01-05",
      owner_name: "담당자A",
      task_ref: 1771250713615,
      sort_no: 1,
    },
    {
      entry_id: 9013,
      batch_id: 4401,
      category: "보관 관리",
      attribute_type: "작업 상태",
      issue_summary: "절차 누락 시 상단 구간 이탈 가능",
      reference_note: "내부 운영 기준서 38-A",
      current_status: "점검 항목 적용 여부 확인 중",
      impact_index: 4,
      priority_index: 3,
      composite_index: 12,
      status_grade: "보통",
      action_notes: "1) 절차 준수 여부 수시 확인",
      post_action_index: 6,
      scheduled_date: "2026-01-05",
      closed_date: "2026-01-05",
      owner_name: "담당자A",
      task_ref: 1771250713615,
      sort_no: 2,
    },
    {
      entry_id: 9014,
      batch_id: 4402,
      category: "전기 설비",
      attribute_type: "안전 점검",
      issue_summary: "접지 저항값 기준 초과 가능성",
      reference_note: "내부 운영 기준서 42-B",
      current_status: "측정 장비 교정 확인 중",
      impact_index: 5,
      priority_index: 4,
      composite_index: 20,
      status_grade: "주의",
      action_notes: "1) 접지 저항 재측정 2) 교정 이력 확인",
      post_action_index: 8,
      scheduled_date: "2026-01-10",
      closed_date: "2026-01-12",
      owner_name: "담당자B",
      task_ref: 1771250713616,
      sort_no: 0,
    },
    {
      entry_id: 9015,
      batch_id: 4402,
      category: "소방 설비",
      attribute_type: "안전 점검",
      issue_summary: "감지기 작동 지연 현상 보고",
      reference_note: "내부 운영 기준서 42-B",
      current_status: "교체 필요 여부 판단 중",
      impact_index: 5,
      priority_index: 4,
      composite_index: 20,
      status_grade: "주의",
      action_notes: "1) 감지기 개별 테스트 실시",
      post_action_index: 10,
      scheduled_date: "2026-01-10",
      closed_date: "2026-01-13",
      owner_name: "담당자B",
      task_ref: 1771250713616,
      sort_no: 1,
    },
  ],
};

// Column definitions for the report
const COLUMNS = [
  { key: "batch_id", header: "배치 ID", width: 12, mergeable: true },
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

// Style constants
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

function generateExcel(data, images = []) {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "HWP Generator API";
  workbook.created = new Date();

  const sheet = workbook.addWorksheet("검토 보고서", {
    properties: { defaultRowHeight: 24 },
  });

  // ─── Title Row ───
  const titleRow = sheet.addRow(["검토 보고서"]);
  titleRow.height = 40;
  sheet.mergeCells(1, 1, 1, COLUMNS.length);
  const titleCell = titleRow.getCell(1);
  titleCell.font = { name: "맑은 고딕", size: 16, bold: true, color: { argb: "FF2B4C7E" } };
  titleCell.alignment = { horizontal: "center", vertical: "middle" };

  // ─── Group Header Row (merged "index" header) ───
  const groupRow = sheet.addRow([]);
  groupRow.height = 28;

  // Find index group columns
  const indexCols = [];
  COLUMNS.forEach((col, i) => {
    if (col.group === "index") indexCols.push(i + 1); // 1-based
  });

  // Merge index group header
  if (indexCols.length > 1) {
    const startCol = indexCols[0];
    const endCol = indexCols[indexCols.length - 1];
    sheet.mergeCells(2, startCol, 2, endCol);
    const groupCell = groupRow.getCell(startCol);
    groupCell.value = "Index";
    groupCell.font = STYLES.headerFont;
    groupCell.fill = STYLES.groupHeaderFill;
    groupCell.alignment = { horizontal: "center", vertical: "middle" };
    groupCell.border = STYLES.border;
  }

  // Fill non-grouped columns in group row — merge with header row below
  COLUMNS.forEach((col, i) => {
    if (!col.group) {
      sheet.mergeCells(2, i + 1, 3, i + 1); // merge group row + header row
      const cell = groupRow.getCell(i + 1);
      cell.value = col.header;
      cell.font = STYLES.headerFont;
      cell.fill = STYLES.headerFill;
      cell.alignment = { horizontal: "center", vertical: "middle", wrapText: true };
      cell.border = STYLES.border;
    }
  });

  // ─── Sub Header Row (for grouped columns) ───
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

  // Set column widths
  COLUMNS.forEach((col, i) => {
    sheet.getColumn(i + 1).width = col.width;
  });

  // ─── Data Rows ───
  const entries = data.review_entries || [];
  const dataStartRow = 4; // row index where data starts

  // Group entries by batch_id
  const batchGroups = new Map();
  entries.forEach((entry) => {
    if (!batchGroups.has(entry.batch_id)) {
      batchGroups.set(entry.batch_id, []);
    }
    batchGroups.get(entry.batch_id).push(entry);
  });

  let currentRow = dataStartRow;

  batchGroups.forEach((batchEntries, batchId) => {
    const startRow = currentRow;

    batchEntries.forEach((entry, entryIdx) => {
      const rowData = COLUMNS.map((col) => {
        if (col.key === "pic1") return ""; // placeholder for image
        return entry[col.key] !== undefined ? entry[col.key] : "";
      });

      const row = sheet.addRow(rowData);
      row.height = 60;

      // Style each cell
      COLUMNS.forEach((col, colIdx) => {
        const cell = row.getCell(colIdx + 1);
        cell.font = STYLES.dataFont;
        cell.alignment = { vertical: "middle", wrapText: true };
        cell.border = STYLES.border;

        // Center align for index columns and grade
        if (col.group === "index" || col.key === "status_grade" || col.key === "post_action_index") {
          cell.alignment = { horizontal: "center", vertical: "middle", wrapText: true };
        }

        // Color code status_grade
        if (col.key === "status_grade" && STYLES.gradeColors[entry.status_grade]) {
          cell.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: STYLES.gradeColors[entry.status_grade],
          };
          cell.font = { ...STYLES.dataFont, bold: true };
        }
      });

      currentRow++;
    });

    // Merge cells for batch-level columns (batch_id and columns that share same value in batch)
    if (batchEntries.length > 1) {
      const mergeKeys = ["batch_id", "reference_note", "impact_index", "priority_index", "composite_index", "status_grade", "post_action_index", "scheduled_date", "closed_date", "owner_name", "pic1"];

      mergeKeys.forEach((key) => {
        const colIdx = COLUMNS.findIndex((c) => c.key === key);
        if (colIdx === -1) return;

        // Check if all values in batch are the same for this column
        const values = batchEntries.map((e) => e[key]);
        const allSame = values.every((v) => v === values[0]);

        if (allSame || key === "batch_id" || key === "pic1") {
          sheet.mergeCells(startRow + 1, colIdx + 1, startRow + batchEntries.length, colIdx + 1);
          // Center the merged cell
          const cell = sheet.getCell(startRow + 1, colIdx + 1);
          cell.alignment = { horizontal: "center", vertical: "middle", wrapText: true };
        }
      });
    }

    // Insert images for this batch if available
    const batchImages = images.filter((img) => img.batch_id === batchId);
    if (batchImages.length > 0) {
      const picColIdx = COLUMNS.findIndex((c) => c.key === "pic1");
      batchImages.forEach((img) => {
        if (fs.existsSync(img.path)) {
          const imageId = workbook.addImage({
            filename: img.path,
            extension: path.extname(img.path).slice(1) || "png",
          });

          sheet.addImage(imageId, {
            tl: { col: picColIdx, row: startRow },
            ext: { width: 120, height: 90 },
          });
        }
      });
    }
  });

  // ─── Auto-filter ───
  sheet.autoFilter = {
    from: { row: 3, column: 1 },
    to: { row: currentRow, column: COLUMNS.length },
  };

  // ─── Freeze panes ───
  sheet.views = [{ state: "frozen", ySplit: 3, xSplit: 1 }];

  return workbook;
}

// ─── API Routes ───

// Health check (API info)
app.get("/api", (req, res) => {
  res.json({
    service: "HWP/Excel Generator API",
    version: "1.0.0",
    endpoints: {
      "POST /api/generate": "Generate Excel from JSON data",
      "GET /api/sample": "Download sample Excel with demo data",
      "POST /api/generate-with-images": "Generate Excel with images (multipart)",
    },
  });
});

// Generate Excel from JSON
app.post("/api/generate", async (req, res) => {
  try {
    const data = req.body;

    if (!data.review_entries || !Array.isArray(data.review_entries)) {
      return res.status(400).json({ error: "review_entries array is required" });
    }

    const workbook = generateExcel(data);

    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    res.setHeader("Content-Disposition", 'attachment; filename="report.xlsx"');

    await workbook.xlsx.write(res);
    res.end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Generate with images (multipart form)
app.post("/api/generate-with-images", upload.array("images", 20), async (req, res) => {
  try {
    const data = JSON.parse(req.body.data);

    if (!data.review_entries || !Array.isArray(data.review_entries)) {
      return res.status(400).json({ error: "review_entries array is required" });
    }

    // Map uploaded images to batch_ids
    const imageMappings = req.body.image_mappings
      ? JSON.parse(req.body.image_mappings)
      : [];

    const images = (req.files || []).map((file, i) => ({
      path: file.path,
      batch_id: imageMappings[i]?.batch_id || null,
    }));

    const workbook = generateExcel(data, images);

    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    res.setHeader("Content-Disposition", 'attachment; filename="report.xlsx"');

    await workbook.xlsx.write(res);

    // Cleanup uploaded files
    images.forEach((img) => {
      if (fs.existsSync(img.path)) fs.unlinkSync(img.path);
    });

    res.end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Sample download with demo data
app.get("/api/sample", async (req, res) => {
  try {
    const workbook = generateExcel(SAMPLE_DATA);

    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    res.setHeader("Content-Disposition", 'attachment; filename="sample_report.xlsx"');

    await workbook.xlsx.write(res);
    res.end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3300;
app.listen(PORT, () => {
  console.log(`HWP/Excel Generator API running on http://localhost:${PORT}`);
});
