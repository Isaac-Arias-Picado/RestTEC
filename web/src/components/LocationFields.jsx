import { Col, Form, Row } from 'react-bootstrap'
import { provinces } from '../data/locations.js'

// Provincia, cantón y distrito. Cada lista depende de la anterior.
export default function LocationFields({ value, onChange }) {
  const cantons = provinces.find((p) => p.name === value.province)?.cantons ?? []
  const districts = cantons.find((c) => c.name === value.canton)?.districts ?? []

  return (
    <Row>
      <LocationSelect
        id="province"
        label="Provincia"
        value={value.province}
        options={provinces.map((p) => p.name)}
        onChange={(province) => onChange({ province, canton: '', district: '' })}
      />
      <LocationSelect
        id="canton"
        label="Cantón"
        value={value.canton}
        options={cantons.map((c) => c.name)}
        onChange={(canton) => onChange({ province: value.province, canton, district: '' })}
      />
      <LocationSelect
        id="district"
        label="Distrito"
        value={value.district}
        options={districts}
        onChange={(district) => onChange({ province: value.province, canton: value.canton, district })}
      />
    </Row>
  )
}

function LocationSelect({ id, label, value, options, onChange }) {
  return (
    <Form.Group as={Col} md={4} className="mb-3" controlId={id}>
      <Form.Label>{label}</Form.Label>
      <Form.Select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={options.length === 0}
        required
      >
        <option value="">Seleccione</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </Form.Select>
    </Form.Group>
  )
}
