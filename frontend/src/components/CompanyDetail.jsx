function CompanyDetail({ company, onBack }) {
  return (
    <div className="company-detail">
      <button type="button" className="back-button" onClick={onBack}>
        <span aria-hidden="true">←</span> Back to Companies
      </button>

      <section className="detail-hero">
        <div>
          <div className="detail-title-row">
            <h3>{company.name}</h3>
            <span className="demo-badge">{company.dataType}</span>
          </div>
          <p>{company.sector} · {company.country}</p>
        </div>
        <span className="detail-updated">Dataset updated: {company.lastUpdated}</span>
      </section>

      <div className="detail-grid">
        <section className="detail-card detail-card-full">
          <h4>Basic Information</h4>
          <dl className="company-facts">
            <div className="fact-item">
              <dt>Company</dt>
              <dd>{company.name}</dd>
            </div>
            <div className="fact-item">
              <dt>Country / Region</dt>
              <dd>{company.country}</dd>
            </div>
            <div className="fact-item">
              <dt>Founded</dt>
              <dd>{company.foundedYear ?? 'Unknown'}</dd>
            </div>
            <div className="fact-item">
              <dt>AI Sector</dt>
              <dd><span className="sector-tag">{company.sector}</span></dd>
            </div>
            <div className="fact-item">
              <dt>Website</dt>
              <dd>
                {company.website ? (
                  <a href={company.website} target="_blank" rel="noreferrer">
                    Visit website <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  'Unknown'
                )}
              </dd>
            </div>
            <div className="fact-item fact-description">
              <dt>Description</dt>
              <dd>{company.description}</dd>
            </div>
          </dl>
        </section>

        <section className="detail-card">
          <h4>Core Products</h4>
          <ul className="detail-product-list">
            {company.products.map((product) => (
              <li key={product}>{product}</li>
            ))}
          </ul>
        </section>

        <section className="detail-card">
          <h4>Business Model</h4>
          <p className="detail-text">{company.businessModel}</p>
        </section>

        <section className="detail-card">
          <h4>Funding Information</h4>
          <span
            className="status-tag"
            data-status={company.fundingStatus.toLowerCase().replaceAll(' ', '-')}
          >
            {company.fundingStatus}
          </span>
          <p className="detail-text">
            No funding amounts or financing rounds are included in this demo dataset.
          </p>
        </section>

        <section className="detail-card research-notes-card">
          <h4>Research Notes</h4>
          <div className="coming-soon">Coming Soon</div>
        </section>
      </div>
    </div>
  )
}

export default CompanyDetail
