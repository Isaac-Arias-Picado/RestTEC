import { Button, Col, Row, Table } from 'react-bootstrap'
import { reports } from '../../reports/definitions.js'

// La libreria de PDF se carga solo al descargar
const download = async (report) => (await import('../../reports/pdf.js')).downloadPdf(report)

export default function Reports() {
  return (
    <>
      <h1 className="mb-3">Reportes</h1>
      <Row xs={1} lg={2} className="g-3">
        {reports.map((report) => (
          <Col key={report.id}>
            <section className="rt-panel h-100">
              <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                <h2 className="fs-4 mb-0">{report.title}</h2>
                <Button size="sm" className="text-nowrap" onClick={() => download(report)}>
                  Descargar PDF
                </Button>
              </div>
              <Table size="sm" striped responsive className="mb-0">
                <thead>
                  <tr>
                    <th>#</th>
                    {report.columns.map((column) => (
                      <th key={column}>{column}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {report.rows.map((row, index) => (
                    <tr key={row[0]}>
                      <td>{index + 1}</td>
                      {row.map((cell, i) => (
                        <td key={report.columns[i]}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </Table>
            </section>
          </Col>
        ))}
      </Row>
    </>
  )
}
