import { useMemo, useState } from 'react'
import StatCard from '../components/StatCard.jsx'
import CompanyTable from '../components/CompanyTable.jsx'
import CompanyDetail from '../components/CompanyDetail.jsx'
import { AI_SECTORS, companies } from '../data/companies.js'

function AIBusiness() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSector, setSelectedSector] = useState('All Sectors')
  const [selectedCompanyId, setSelectedCompanyId] = useState(null)

  const companyStats = useMemo(() => {
    const sectors = new Set(
      companies
        .map((company) => company.sector)
        .filter((sector) => sector && sector !== 'Unknown'),
    )

    return {
      totalCompanies: companies.length,
      totalSectors: sectors.size,
      fundedCompanies: companies.filter(
        (company) => company.fundingStatus === 'Funded',
      ).length,
    }
  }, [])

  const filteredCompanies = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase()

    return companies.filter((company) => {
      const matchesSector =
        selectedSector === 'All Sectors' || company.sector === selectedSector

      if (!matchesSector) return false
      if (!normalizedQuery) return true

      const searchableText = [
        company.name,
        company.description,
        ...company.products,
      ]
        .join(' ')
        .toLowerCase()

      return searchableText.includes(normalizedQuery)
    })
  }, [searchQuery, selectedSector])

  const selectedCompany = companies.find(
    (company) => company.id === selectedCompanyId,
  )
  const hasActiveFilters = searchQuery !== '' || selectedSector !== 'All Sectors'

  function clearFilters() {
    setSearchQuery('')
    setSelectedSector('All Sectors')
  }

  if (selectedCompany) {
    return (
      <CompanyDetail
        company={selectedCompany}
        onBack={() => setSelectedCompanyId(null)}
      />
    )
  }

  return (
    <div className="ai-business-page">
      <div className="demo-notice">
        <span className="demo-badge">Demo Data</span>
        <p>
          Company profiles are illustrative and unverified. Do not use them as
          confirmed commercial intelligence.
        </p>
      </div>

      <section className="stats-grid company-stats" aria-label="Company data overview">
        <StatCard
          label="Total Companies"
          value={companyStats.totalCompanies}
          description="Across the complete demo dataset"
        />
        <StatCard
          label="AI Sectors"
          value={companyStats.totalSectors}
          description="Unique sectors represented by company records"
        />
        <StatCard
          label="Funded Companies"
          value={companyStats.fundedCompanies}
          description="Records currently marked as Funded"
        />
      </section>

      <section className="directory-panel" aria-labelledby="company-directory-title">
        <div className="directory-header">
          <div>
            <h3 id="company-directory-title">Company Profiles</h3>
            <p>
              Showing {filteredCompanies.length} of {companies.length} companies
            </p>
          </div>
          <span className="demo-badge">Demo Data</span>
        </div>

        <div className="business-toolbar">
          <label className="search-field">
            <span className="sr-only">Search companies</span>
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search company, product, or description..."
            />
          </label>

          <label className="sector-filter">
            <span className="sr-only">Filter by AI sector</span>
            <select
              value={selectedSector}
              onChange={(event) => setSelectedSector(event.target.value)}
            >
              <option value="All Sectors">All Sectors</option>
              {AI_SECTORS.map((sector) => (
                <option key={sector} value={sector}>
                  {sector}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            className="clear-button"
            onClick={clearFilters}
            disabled={!hasActiveFilters}
          >
            Clear Filters
          </button>
        </div>

        <CompanyTable
          companies={filteredCompanies}
          onSelectCompany={setSelectedCompanyId}
          onClearFilters={clearFilters}
        />
      </section>

      <section className="future-panel">
        <div>
          <span className="eyebrow">RESEARCH EXTENSIONS</span>
          <h3>Built for the next research workflow</h3>
          <p>
            Planned: product profiles, funding events, news intelligence, and
            AI-assisted company analysis.
          </p>
        </div>
        <span className="planned-badge">Planned</span>
      </section>
    </div>
  )
}

export default AIBusiness
