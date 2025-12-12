import React from 'react'


export default function Header({ query, setQuery, sortBy, setSortBy }) {
return (
<header className="mb-4">
<div className="d-flex justify-content-between align-items-center">
<h1 className="h4 mb-0">Explorador de Países</h1>
<div className="text-end text-muted small">API: restcountries.com</div>
</div>


<div className="row mt-3">
<div className="col-md-6 mb-2">
<input
className="form-control"
placeholder="Buscar por nombre o capital..."
value={query}
onChange={e => setQuery(e.target.value)}
/>
</div>


<div className="col-md-3 mb-2">
<select className="form-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
<option value="name">Ordenar: Nombre (A-Z)</option>
<option value="population">Ordenar: Población (mayor a menor)</option>
</select>
</div>


<div className="col-md-3 d-flex align-items-center justify-content-end">
<small className="text-muted">Interfaz con Bootstrap</small>
</div>
</div>
</header>
)
}