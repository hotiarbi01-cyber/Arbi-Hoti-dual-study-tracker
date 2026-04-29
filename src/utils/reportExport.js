import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';

export function exportCoordinatorPdf(reportRows) {
  const doc = new jsPDF();
  doc.setFontSize(14);
  doc.text('Dual Study Tracker - Coordinator Report', 14, 16);

  const headers = [[
    'Student Name',
    'Class',
    'Company',
    'Date',
    'Submitted Hours',
    'Approved Hours',
    'Rejected Hours',
    'Instructor Comments',
    'Total Hours',
  ]];

  const data = reportRows.map((row) => [
    row.studentName,
    row.className,
    row.companyName,
    row.date,
    row.submittedHours,
    row.approvedHours,
    row.rejectedHours,
    row.instructorComment,
    row.totalHours,
  ]);

  autoTable(doc, {
    head: headers,
    body: data,
    startY: 24,
    styles: { fontSize: 8 },
  });

  doc.save('coordinator-report.pdf');
}

export function exportCoordinatorExcel(reportRows) {
  const worksheetData = reportRows.map((row) => ({
    'Student Name': row.studentName,
    Class: row.className,
    Company: row.companyName,
    Date: row.date,
    Hours: row.submittedHours,
    Status: row.status,
    'Instructor Comment': row.instructorComment,
  }));

  const worksheet = XLSX.utils.json_to_sheet(worksheetData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Coordinator Report');
  XLSX.writeFile(workbook, 'coordinator-report.xlsx');
}
