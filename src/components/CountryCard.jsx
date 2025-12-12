import React from 'react'

export default function CountryCard({ country, onOpen }) {
  return (
    <div className="card h-100 shadow-sm">

      <img
        src={country.flags?.png}
        className="card-img-top"
        alt={`${country.name?.common} flag`}
        style={{ height: 120, objectFit: 'cover' }}
      />

      <div className="card-body d-flex flex-column">

        <h5 className="card-title mb-1">{country.name?.common}</h5>

        <p className="card-text mb-1">
          <strong>Capital:</strong> {country.capital?.[0] || "No disponible"}
        </p>

        <p className="card-text mb-1">
          <strong>Población:</strong> {country.population.toLocaleString()}
        </p>

        <div className="mt-auto d-flex justify-content-between align-items-center">
          <button className="btn btn-sm btn-primary" onClick={onOpen}>Detalles</button>
        </div>

      </div>

    </div>
  )
}
