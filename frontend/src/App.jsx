
import { useState, useEffect } from 'react'
import { api } from './api/client.js'
import Sidebar from './components/Sidebar.jsx'
import Topbar from './components/Topbar.jsx'
import StatCard from './components/StatCard.jsx'
import AIBusiness from './pages/AIBusiness.jsx'
import './App.css'

const pageInfo = {
  overview: {
    title: 'Overview',
    subtitle: 'Your personal AI workspace',
  },
  business: {
    title: 'AI Business',
    subtitle: 'AI Industry Research & Business Intelligence',
  },
  knowledge: {
    title: 'AI Knowledge',
    subtitle: 'Manage your documents, notes and knowledge base',
  },
  assistant: {
    title: 'AI Assistant',
    subtitle: 'Your intelligent AI assistant',
  },
  analysis: {
    title: 'Data Analysis',
    subtitle: 'Explore and analyze your data',
  },
  automation: {
    title: 'Automation',
    subtitle: 'Manage workflows and AI agents',
  },
}

function App() {
  const [activePage, setActivePage] = useState('overview')

  const [countries, setCountries] = useState([])
  const [countriesLoading, setCountriesLoading] = useState(true)
  const [countriesError, setCountriesError] = useState('')

const [countryCode2, setCountryCode2] = useState('')
const [countryCode3, setCountryCode3] = useState('')
const [countryNumericCode, setCountryNumericCode] = useState('')
const [countryName, setCountryName] = useState('')
const [createMessage, setCreateMessage] = useState('')

  useEffect(() => {
    async function loadCountries() {
      try {
        const data = await api.getCountries()
        setCountries(data)
      } catch (error) {
        setCountriesError(error.message)
      } finally {
        setCountriesLoading(false)
      }
    }

    loadCountries()
  }, [])

  async function handleCreateCountry(event) {
  event.preventDefault()

  setCreateMessage('')

  try {
await api.createCountry({
  name: countryName.trim(),
  code2: countryCode2.trim().toUpperCase(),
  code3: countryCode3.trim().toUpperCase(),
  numeric_code: countryNumericCode.trim(),
})
    // 新增成功后重新获取国家列表
    const data = await api.getCountries()
    setCountries(data)

setCountryCode2('')
setCountryCode3('')
setCountryNumericCode('')
setCountryName('')
    setCreateMessage('Country added successfully!')
    setCountriesError('')
  } catch (error) {
    setCreateMessage(error.message)
  }
}

  const currentPage = pageInfo[activePage]

  return (
    <div className="app-layout">

      {/* 左侧导航栏 */}
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      {/* 右侧工作区域 */}
      <main className="main-area">

        <Topbar title={currentPage.title} />

        <div className="page-content">
          <section className="page-heading">
            <div>
              <h2>{currentPage.title}</h2>
              <p>{currentPage.subtitle}</p>
            </div>
          </section>

          {activePage === 'overview' ? (
            <>
              <section className="welcome-panel">
                <div>
                  <span className="eyebrow">WELCOME TO AI ATLAS</span>
                  <h3>Your AI Workspace</h3>
                  <p>
                    Explore the AI industry, organize knowledge,
                    analyze data and build intelligent workflows.
                  </p>
                </div>
                <div className="welcome-symbol">✧</div>
              </section>

              <section className="stats-grid">
                <StatCard
                  label="AI Business"
                  value="Research Platform"
                  description="Industry and business intelligence"
                />
                <StatCard
                  label="AI Knowledge"
                  value="Knowledge Base"
                  description="Documents, notes and resources"
                />
                <StatCard
                  label="AI Assistant"
                  value="AI Workspace"
                  description="Conversation and AI capabilities"
                />
              </section>

              <section className="content-panel">
  <h3>Countries Database</h3>
  <p>Country data retrieved from SQLite database.</p>

  <form onSubmit={handleCreateCountry} className="country-form">
  <input
    type="text"
    placeholder="Country Name (e.g. Italy)"
    value={countryName}
    onChange={(event) => setCountryName(event.target.value)}
    maxLength={100}
    required
  />

  <input
    type="text"
    placeholder="ISO Alpha-2 (e.g. IT)"
    value={countryCode2}
    onChange={(event) => setCountryCode2(event.target.value)}
    maxLength={2}
    required
  />

  <input
    type="text"
    placeholder="ISO Alpha-3 (e.g. ITA)"
    value={countryCode3}
    onChange={(event) => setCountryCode3(event.target.value)}
    maxLength={3}
    required
  />

  <input
    type="text"
    placeholder="ISO Numeric (e.g. 380)"
    value={countryNumericCode}
    onChange={(event) => setCountryNumericCode(event.target.value)}
    maxLength={3}
    required
  />

  <button type="submit">Add Country</button>
</form>

{createMessage && <p>{createMessage}</p>}

  {countriesLoading ? (
    <p>Loading countries...</p>
  ) : countriesError ? (
    <p>{countriesError}</p>
  ) : (
    <table>
      <thead>
       <tr>
  <th>ID</th>
  <th>Country</th>
  <th>Alpha-2</th>
  <th>Alpha-3</th>
  <th>Numeric</th>
</tr>
      </thead>
      <tbody>
        {countries.map((country) => (
         <tr key={country.id}>
  <td>{country.id}</td>
  <td>{country.name}</td>
  <td>{country.code2}</td>
  <td>{country.code3}</td>
  <td>{country.numeric_code}</td>
</tr>
        ))}
      </tbody>
    </table>
  )}
</section>
            </>
          ) : activePage === 'business' ? (
            <AIBusiness />
          ) : (
            <section className="content-panel module-panel">
              <div className="module-placeholder">✧</div>
              <h3>{currentPage.title} Workspace</h3>
              <p>
                This module is under development.
                Its features will be added step by step.
              </p>
            </section>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
