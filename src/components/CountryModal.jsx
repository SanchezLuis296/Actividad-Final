import React from 'react'

function formatCurrencies(obj) {
  if (!obj) return "No disponible"
  return Object.keys(obj)
    .map(k => `${obj[k].name} (${obj[k].symbol || ''})`)
    .join(', ')
}

function formatLanguages(obj) {
  if (!obj) return "No disponible"
  return Object.values(obj).join(', ')
}

export default function CountryModal({ country, onClose }) {
  return (
    <div className="modal show fade d-block" tabIndex={-1} role="dialog">
      <div className="modal-dialog modal-lg" role="document">
        <div className="modal-content bg-dark text-white">

          <div className="modal-header">
            <h5 className="modal-title">{country?.name?.common}</h5>
            <button type="button" className="btn-close" aria-label="Close" onClick={onClose}></button>
          </div>

          <div className="modal-body">
            <div className="row">

              <div className="col-md-5">
                <img
                  src={country?.flags?.png}
                  alt={`${country?.name?.common} flag`}
                  className="img-fluid rounded"
                />
              </div>

              <div className="col-md-7">
                <ul className="list-unstyled">
                  <li><strong>Capital:</strong> {country.capital?.[0] || "No disponible"}</li>
                  <li><strong>Población:</strong> {country.population?.toLocaleString()}</li>
                  <li><strong>Monedas:</strong> {formatCurrencies(country.currencies)}</li>
                  <li><strong>Idiomas:</strong> {formatLanguages(country.languages)}</li>
                </ul>
              </div>

            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cerrar</button>
          </div>

        </div>
      </div>
    </div>
  )
}
