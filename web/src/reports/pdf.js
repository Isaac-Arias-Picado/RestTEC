import { jsPDF } from 'jspdf'
import { autoTable } from 'jspdf-autotable'

export function buildPdf({ title, columns, rows }, date = new Date()) {
  const doc = new jsPDF()
  doc.setFontSize(16)
  doc.text(`RestTEC - ${title}`, 14, 18)
  doc.setFontSize(10)
  doc.text(`Datos de prueba. Generado: ${date.toLocaleString('es-CR')}`, 14, 25)
  autoTable(doc, {
    startY: 30,
    head: [['#', ...columns]],
    body: rows.map((row, index) => [index + 1, ...row]),
    headStyles: { fillColor: [31, 77, 58] },
  })
  return doc
}

export const downloadPdf = (report) => buildPdf(report).save(`${report.id}.pdf`)
