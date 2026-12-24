const ExcelJS = require("exceljs");
const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");

const excelBaseDir = "E:/react_routing_tailwind/src/components/study/excel";
const moduleDir = path.join(excelBaseDir, "topics/001_005_custom-number-formatting-and-styling");
const excelFilesDir = path.join(moduleDir, "excel_files");
if (!fs.existsSync(excelFilesDir)) fs.mkdirSync(excelFilesDir, { recursive: true });

function styleHeaderCell(cell, bgArgb = "FF0F172A") {
  cell.font = { name: "Segoe UI", size: 10, bold: true, color: { argb: "FFFFFFFF" } };
  cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: bgArgb } };
  cell.alignment = { vertical: "middle", horizontal: "center", wrapText: true };
  cell.border = {
    top: { style: "medium", color: { argb: "FF1E293B" } },
    bottom: { style: "medium", color: { argb: "FF1E293B" } },
    left: { style: "thin", color: { argb: "FF334155" } },
    right: { style: "thin", color: { argb: "FF334155" } },
  };
}

function styleDataCell(cell, rowIdx, align = "left", bgOverride = null) {
  cell.font = { name: "Segoe UI", size: 10, color: { argb: "FF0F172A" } };
  cell.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: bgOverride || (rowIdx % 2 === 0 ? "FFF8FAFC" : "FFFFFFFF") },
  };
  cell.alignment = { vertical: "middle", horizontal: align, wrapText: true };
  cell.border = {
    top: { style: "thin", color: { argb: "FFE2E8F0" } },
    bottom: { style: "thin", color: { argb: "FFE2E8F0" } },
    left: { style: "thin", color: { argb: "FFE2E8F0" } },
    right: { style: "thin", color: { argb: "FFE2E8F0" } },
  };
}

function populateSolvedExamplesSheet(ws, topicTitle, items, includeHomeLink = false) {
  ws.views = [{ state: "frozen", ySplit: 3, showGridLines: true }];
  ws.mergeCells("A1:H1");
  const titleCell = ws.getCell("A1");
  if (includeHomeLink) {
    titleCell.value = { text: `🏠 Back to Overview | ${topicTitle}`, hyperlink: "#'Overview'!A1" };
    titleCell.font = { name: "Segoe UI", size: 11, bold: true, color: { argb: "FF0284C7" }, underline: true };
  } else {
    titleCell.value = `${topicTitle} — Solved Examples (Inspect Column E via Ctrl + 1)`;
    titleCell.font = { name: "Segoe UI", size: 11, bold: true, color: { argb: "FF0F172A" } };
  }
  titleCell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFE0F2FE" } };
  titleCell.alignment = { vertical: "middle", horizontal: "left", indent: 1 };
  ws.getRow(1).height = 26;

  const headers = [
    "Code",
    "Scenario / Business Case",
    "Raw Input (General)",
    "Custom Format Mask",
    "Live Excel Cell (Ctrl+1 Applied)",
    "Expected Display Preview",
    "Formula Bar / Math Check",
    "Business Logic & Audit Rule",
  ];
  const hRow = ws.getRow(3);
  hRow.height = 28;
  headers.forEach((h, idx) => {
    const c = hRow.getCell(idx + 1);
    c.value = h;
    styleHeaderCell(c, "FF0F172A");
  });

  items.forEach((ex, idx) => {
    const rNum = 4 + idx;
    const r = ws.getRow(rNum);
    r.height = 24;

    const c1 = r.getCell(1);
    c1.value = ex.code;
    styleDataCell(c1, idx, "center");
    c1.font = { name: "Consolas", size: 9.5, bold: true, color: { argb: "FF0369A1" } };

    const c2 = r.getCell(2);
    c2.value = ex.category;
    styleDataCell(c2, idx, "left");

    const c3 = r.getCell(3);
    c3.value = ex.raw;
    styleDataCell(c3, idx, typeof ex.raw === "number" ? "right" : "left");
    if (typeof ex.raw === "number") c3.numFmt = "General";

    const c4 = r.getCell(4);
    c4.value = ex.mask;
    styleDataCell(c4, idx, "left");
    c4.font = { name: "Consolas", size: 9.5, bold: true, color: { argb: "FF0E7490" } };

    // Live formatted cell with real Excel numFmt!
    const c5 = r.getCell(5);
    c5.value = ex.raw;
    styleDataCell(c5, idx, typeof ex.raw === "number" ? "right" : "left", "FFECFDF5");
    if (ex.mask && !ex.mask.includes("(and")) {
      c5.numFmt = ex.mask;
    }

    const c6 = r.getCell(6);
    c6.value = ex.formatted;
    styleDataCell(c6, idx, "left");
    c6.font = { name: "Consolas", size: 9.5, bold: true, color: { argb: "FF065F46" } };

    const c7 = r.getCell(7);
    const checkResult = typeof ex.raw === "number" ? "Numeric Math Ready" : "Text Payload";
    c7.value = { formula: `IF(ISNUMBER(E${rNum}),"Numeric Math Ready","Text Payload")`, result: checkResult };
    styleDataCell(c7, idx, "center");
    c7.font = { name: "Segoe UI", size: 9, italic: true, color: { argb: "FF334155" } };

    const c8 = r.getCell(8);
    c8.value = ex.logic;
    styleDataCell(c8, idx, "left");
  });

  // Verification footer row
  const fNum = 4 + items.length + 1;
  const fRow = ws.getRow(fNum);
  fRow.height = 24;
  ws.getCell(`B${fNum}`).value = "Numeric Cells Audit Count:";
  ws.getCell(`B${fNum}`).font = { name: "Segoe UI", size: 10, bold: true };
  const numCount = items.filter((ex) => typeof ex.raw === "number").length;
  ws.getCell(`E${fNum}`).value = { formula: `COUNT(E4:E${3 + items.length})`, result: numCount };
  ws.getCell(`E${fNum}`).font = { name: "Segoe UI", size: 10, bold: true, color: { argb: "FF047857" } };

  ws.columns = [
    { width: 12 },
    { width: 32 },
    { width: 18 },
    { width: 36 },
    { width: 24 },
    { width: 24 },
    { width: 20 },
    { width: 52 },
  ];
}

function populatePracticeSheet(ws, topicTitle, tasks, solved = false) {
  ws.views = [{ state: "frozen", ySplit: 3, showGridLines: true }];
  ws.mergeCells("A1:F1");
  const titleCell = ws.getCell("A1");
  titleCell.value = solved
    ? `${topicTitle} — Answer Key (Compare Against Your Practice Sheet)`
    : `${topicTitle} — Student Practice Lab (Select Yellow Cells in Col D → Press Ctrl+1 → Custom)`;
  titleCell.font = { name: "Segoe UI", size: 11, bold: true, color: { argb: solved ? "FF065F46" : "FF92400E" } };
  titleCell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: solved ? "FFD1FAE5" : "FFFEF3C7" } };
  titleCell.alignment = { vertical: "middle", horizontal: "left", indent: 1 };
  ws.getRow(1).height = 26;

  const headers = [
    "Task #",
    "Practice Task Brief",
    "Raw Input Value",
    solved ? "Solved Formatted Cell (numFmt Applied)" : "Practice Here (Press Ctrl+1)",
    "Target Mask Reference",
    "Expected Output Display",
  ];
  const hRow = ws.getRow(3);
  hRow.height = 28;
  headers.forEach((h, idx) => styleHeaderCell(hRow.getCell(idx + 1), solved ? "FF065F46" : "FF1E293B"));
  headers.forEach((h, idx) => { hRow.getCell(idx + 1).value = h; });

  tasks.forEach((t, idx) => {
    const rNum = 4 + idx;
    const r = ws.getRow(rNum);
    r.height = 24;

    const c1 = r.getCell(1);
    c1.value = `Task ${idx + 1}`;
    styleDataCell(c1, idx, "center");
    c1.font = { name: "Consolas", size: 9.5, bold: true };

    const c2 = r.getCell(2);
    c2.value = t.task;
    styleDataCell(c2, idx, "left");

    const c3 = r.getCell(3);
    c3.value = t.raw;
    styleDataCell(c3, idx, typeof t.raw === "number" ? "right" : "left");

    const c4 = r.getCell(4);
    c4.value = t.raw;
    styleDataCell(c4, idx, typeof t.raw === "number" ? "right" : "left", solved ? "FFECFDF5" : "FFFEF9C3");
    if (solved) {
      c4.numFmt = t.targetMask;
    } else {
      c4.numFmt = "General";
    }

    const c5 = r.getCell(5);
    c5.value = t.targetMask;
    styleDataCell(c5, idx, "left");
    c5.font = { name: "Consolas", size: 9.5, color: { argb: "FF0369A1" } };

    const c6 = r.getCell(6);
    c6.value = t.expected;
    styleDataCell(c6, idx, "left");
    c6.font = { name: "Consolas", size: 9.5, bold: true, color: { argb: "FF065F46" } };
  });

  const fNum = 4 + tasks.length + 1;
  ws.getCell(`B${fNum}`).value = "Formula Verification Check =COUNT(D4:D...)";
  ws.getCell(`B${fNum}`).font = { name: "Segoe UI", size: 10, bold: true };
  const taskNumCount = tasks.filter((t) => typeof t.raw === "number").length;
  ws.getCell(`D${fNum}`).value = { formula: `COUNT(D4:D${3 + tasks.length})`, result: taskNumCount };
  ws.getCell(`D${fNum}`).font = { name: "Segoe UI", size: 10, bold: true };

  ws.columns = [
    { width: 11 },
    { width: 52 },
    { width: 18 },
    { width: 28 },
    { width: 42 },
    { width: 24 },
  ];
}

function populateTopic13ChallengesSheet(ws, challenges, includeHomeLink = false) {
  ws.views = [{ state: "frozen", ySplit: 3, showGridLines: true }];
  ws.mergeCells("A1:G1");
  const titleCell = ws.getCell("A1");
  titleCell.value = includeHomeLink
    ? { text: "🏠 Back to Overview | Topic 13: 10 Practical Custom Formatting Challenges", hyperlink: "#'Overview'!A1" }
    : "Topic 13: 10 Custom Formatting Practical Workbook Challenges";
  titleCell.font = { name: "Segoe UI", size: 11, bold: true, color: { argb: "FF0284C7" }, underline: includeHomeLink };
  titleCell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFE0F2FE" } };
  ws.getRow(1).height = 26;

  const headers = ["Challenge", "Tier", "Challenge Title", "Business Brief", "Sample Inputs", "Target Display", "Verified Solution Mask"];
  const hRow = ws.getRow(3);
  hRow.height = 28;
  headers.forEach((h, idx) => {
    const c = hRow.getCell(idx + 1);
    c.value = h;
    styleHeaderCell(c, "FF0F172A");
  });

  challenges.forEach((ch, idx) => {
    const r = ws.getRow(4 + idx);
    r.height = 36;
    [ch.id, ch.difficulty, ch.title, ch.brief, ch.sampleRaw, ch.expectedDisplay, ch.solutionMask].forEach((val, cIdx) => {
      const cell = r.getCell(cIdx + 1);
      cell.value = val;
      styleDataCell(cell, idx, cIdx < 2 ? "center" : "left", cIdx === 6 ? "FFECFDF5" : null);
      if (cIdx === 6) cell.font = { name: "Consolas", size: 9.5, bold: true, color: { argb: "FF047857" } };
    });
  });

  ws.columns = [{ width: 12 }, { width: 14 }, { width: 32 }, { width: 54 }, { width: 28 }, { width: 28 }, { width: 46 }];
}

async function run() {
  const { TOPIC_EXAMPLES_BANK } = await import(
    pathToFileURL(path.join(moduleDir, "shared/topicExamplesBank.js")).href
  );
  const { excelDataEntryProjectsData } = await import(
    pathToFileURL(path.join(moduleDir, "topic14_files/excel_module_001_005_projects.js")).href
  );

  // 1. Build 14 standalone chapter .xlsx workbooks (Topic0..Topic13)
  for (let i = 0; i <= 13; i++) {
    const key = `Topic${i}`;
    const entry = TOPIC_EXAMPLES_BANK[key];
    const wb = new ExcelJS.Workbook();
    wb.creator = "Coder & AccoTax";
    wb.created = new Date();

    if (i === 13) {
      const wsCh = wb.addWorksheet("Practical_Challenges");
      populateTopic13ChallengesSheet(wsCh, entry.challenges, false);
      const wsPrac = wb.addWorksheet("Practice_Here");
      populatePracticeSheet(wsPrac, entry.title, entry.practiceTasks, false);
      const wsKey = wb.addWorksheet("Answer_Key");
      populatePracticeSheet(wsKey, entry.title, entry.practiceTasks, true);
    } else {
      const wsEx = wb.addWorksheet("Solved_Examples");
      populateSolvedExamplesSheet(wsEx, entry.title, entry.examples, false);
      const wsPrac = wb.addWorksheet("Practice_Here");
      populatePracticeSheet(wsPrac, entry.title, entry.practiceTasks, false);
      const wsKey = wb.addWorksheet("Answer_Key");
      populatePracticeSheet(wsKey, entry.title, entry.practiceTasks, true);
    }

    const outFile = path.join(excelFilesDir, entry.fileName);
    await wb.xlsx.writeFile(outFile);
  }
  console.log("✓ Built 14 dedicated per-chapter practice workbooks (Topic0..Topic13)");

  // 2. Rebuild Master Workbook (Overview + Topic0..Topic14) with real formatting & topic datasets
  const masterWb = new ExcelJS.Workbook();
  masterWb.creator = "Coder & AccoTax";
  masterWb.lastModifiedBy = "Sukanta Hui";
  masterWb.created = new Date();

  const wsOverview = masterWb.addWorksheet("Overview", { views: [{ showGridLines: true }] });
  const logoPath = path.join(excelBaseDir, "assets/cnat.png");
  if (fs.existsSync(logoPath)) {
    const logoId = masterWb.addImage({ filename: logoPath, extension: "png" });
    wsOverview.addImage(logoId, { tl: { col: 0.08, row: 0.15 }, ext: { width: 100, height: 100 }, editAs: "oneCell" });
  }
  wsOverview.mergeCells("B1:F2");
  wsOverview.getCell("B1").value = "CODER & ACCOTAX — EXCEL PRO 901 (MODULE 1.5 MASTER WORKBOOK)";
  wsOverview.getCell("B1").font = { name: "Segoe UI", size: 16, bold: true, color: { argb: "FFFFFFFF" } };
  wsOverview.getCell("B1").fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF0F172A" } };
  wsOverview.getCell("B1").alignment = { vertical: "middle", horizontal: "left", indent: 1 };

  wsOverview.mergeCells("B3:F4");
  wsOverview.getCell("B3").value = "Custom Number Formatting & Financial Data Presentation | Real Styled Cells + Interactive Ctrl+1 Exercises | www.codernaccotax.co.in";
  wsOverview.getCell("B3").font = { name: "Segoe UI", size: 10, bold: true, color: { argb: "FF38BDF8" } };
  wsOverview.getCell("B3").fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF1E293B" } };
  wsOverview.getCell("B3").alignment = { vertical: "middle", horizontal: "left", indent: 1, wrapText: true };

  const dirHeaders = ["Sheet Tab", "Chapter Topic Title", "Sample Target Mask", "Rows / Challenges"];
  const dHeadRow = wsOverview.getRow(6);
  dHeadRow.height = 26;
  dirHeaders.forEach((h, idx) => {
    const c = dHeadRow.getCell(idx + 1);
    c.value = h;
    styleHeaderCell(c, "FF0284C7");
  });

  for (let i = 0; i <= 14; i++) {
    const sheetName = `Topic${i}`;
    const r = wsOverview.getRow(7 + i);
    r.height = 22;
    const linkCell = r.getCell(1);
    linkCell.value = { text: `🔗 Open ${sheetName}`, hyperlink: `#'${sheetName}'!A1` };
    linkCell.font = { name: "Segoe UI", size: 10, bold: true, color: { argb: "FF0284C7" }, underline: true };

    if (i <= 12) {
      const entry = TOPIC_EXAMPLES_BANK[sheetName];
      r.getCell(2).value = entry.title;
      r.getCell(3).value = entry.examples[0].mask;
      r.getCell(4).value = `${entry.examples.length} Real Examples`;
    } else if (i === 13) {
      const entry = TOPIC_EXAMPLES_BANK[sheetName];
      r.getCell(2).value = entry.title;
      r.getCell(3).value = "10 Comprehensive Format Challenges";
      r.getCell(4).value = `${entry.challenges.length} Hands-On Challenges`;
    } else {
      r.getCell(2).value = "Project Work: 25 Workplace Modeling Capstone Tasks (EX301-EX325)";
      r.getCell(3).value = "Full Financial + Dynamic Mask Suites";
      r.getCell(4).value = `${excelDataEntryProjectsData.projects.length} Capstone Projects`;
    }
    for (let col = 1; col <= 4; col++) styleDataCell(r.getCell(col), i, col === 1 || col === 4 ? "center" : "left");
    linkCell.font = { name: "Segoe UI", size: 10, bold: true, color: { argb: "FF0284C7" }, underline: true };
  }
  wsOverview.columns = [{ width: 20 }, { width: 66 }, { width: 42 }, { width: 24 }, { width: 16 }, { width: 16 }];

  // Topic0..Topic12 tabs
  for (let i = 0; i <= 12; i++) {
    const key = `Topic${i}`;
    const entry = TOPIC_EXAMPLES_BANK[key];
    const ws = masterWb.addWorksheet(key);
    populateSolvedExamplesSheet(ws, entry.title, entry.examples, true);
  }

  // Topic13 tab
  const ws13 = masterWb.addWorksheet("Topic13");
  populateTopic13ChallengesSheet(ws13, TOPIC_EXAMPLES_BANK.Topic13.challenges, true);

  // Topic14 tab (25 Capstone Projects EX301-EX325)
  const ws14 = masterWb.addWorksheet("Topic14");
  ws14.views = [{ state: "frozen", ySplit: 3, showGridLines: true }];
  ws14.mergeCells("A1:F1");
  ws14.getCell("A1").value = { text: "🏠 Back to Overview | Topic 14: 25 Workplace Capstone Projects (EX301–EX325)", hyperlink: "#'Overview'!A1" };
  ws14.getCell("A1").font = { name: "Segoe UI", size: 11, bold: true, color: { argb: "FF0284C7" }, underline: true };
  ws14.getCell("A1").fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFE0F2FE" } };
  ws14.getRow(1).height = 26;

  const pHeaders = ["Project ID", "Difficulty", "Capstone Title", "Target Formula", "Raw Sample Input", "Target Custom Mask"];
  const pRow = ws14.getRow(3);
  pRow.height = 28;
  pHeaders.forEach((h, idx) => {
    pRow.getCell(idx + 1).value = h;
    styleHeaderCell(pRow.getCell(idx + 1), "FF0F172A");
  });

  excelDataEntryProjectsData.projects.forEach((p, idx) => {
    const r = ws14.getRow(4 + idx);
    r.height = 26;
    [
      p.projectId,
      p.difficulty,
      p.title,
      p.formula,
      p.rawMemoryVsRendered?.raw || "",
      p.rawMemoryVsRendered?.mask || "",
    ].forEach((val, cIdx) => {
      const c = r.getCell(cIdx + 1);
      c.value = val;
      styleDataCell(c, idx, cIdx < 2 ? "center" : "left");
    });
  });
  ws14.columns = [{ width: 12 }, { width: 14 }, { width: 42 }, { width: 22 }, { width: 18 }, { width: 44 }];

  const masterOut = path.join(excelFilesDir, "001_005_custom_number_formatting_and_styling_master.xlsx");
  await masterWb.xlsx.writeFile(masterOut);
  fs.copyFileSync(masterOut, path.join(excelFilesDir, "custom_number_formatting_and_styling_master.xlsx"));
  console.log("✓ Rebuilt Master Workbook (Overview + Topic0..Topic14) with real Excel numFmt & formulas.");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
