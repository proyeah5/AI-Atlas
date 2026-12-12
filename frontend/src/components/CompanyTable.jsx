function CompanyTable({ companies, onSelectCompany, onClearFilters }) {
  return (
    <div className="company-table-wrapper">
      <table className="company-table">
        <caption className="sr-only">AI company demo profiles</caption>
        <thead>
          <tr>
            <th scope="col">Company</th>
            <th scope="col">Country</th>
            <th scope="col">Sector</th>
            <th scope="col">Products</th>
            <th scope="col">Business Model</th>
            <th scope="col">Funding Status</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {companies.length > 0 ? (
            companies.map((company) => (
              <tr key={company.id}>
                <td>
                  <button
                    type="button"
                    className="company-name-button"
                    onClick={() => onSelectCompany(company.id)}
                  >
                    {company.name}
                  </button>
                </td>
                <td className="company-country">{company.country}</td>
                <td>
                  <span className="sector-tag">{company.sector}</span>
                </td>
                <td className="company-products">{company.products.join(', ')}</td>
                <td className="company-business-model">{company.businessModel}</td>
                <td>
                  <span
                    className="status-tag"
                    data-status={company.fundingStatus.toLowerCase().replaceAll(' ', '-')}
                  >
                    {company.fundingStatus}
                  </span>
                </td>
                <td>
                  <button
                    type="button"
                    className="details-button"
                    onClick={() => onSelectCompany(company.id)}
                    aria-label={`View details for ${company.name}`}
                  >
                    View Details
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7">
                <div className="table-empty-state">
                  <strong>No companies found</strong>
                  <p>Try a different search term or AI sector.</p>
                  <button type="button" className="clear-button" onClick={onClearFilters}>
                    Clear Filters
                  </button>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default CompanyTable
