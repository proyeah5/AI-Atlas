
import { useState } from 'react'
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
                <h3>Workspace Modules</h3>
                <p>
                  Select a module from the navigation menu
                  to explore its workspace.
                </p>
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
