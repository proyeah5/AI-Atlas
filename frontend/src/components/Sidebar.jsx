const menuItems = [
  { id: 'overview', icon: '⌂', label: 'Overview' },
  { id: 'business', icon: '◈', label: 'AI Business' },
  { id: 'knowledge', icon: '▤', label: 'AI Knowledge' },
  { id: 'assistant', icon: '✧', label: 'AI Assistant' },
  { id: 'analysis', icon: '▥', label: 'Data Analysis' },
  { id: 'automation', icon: '⟳', label: 'Automation' },
]

function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">A</div>
        <div>
          <h1>AI Atlas</h1>
          <span>PERSONAL AI WORKSPACE</span>
        </div>
      </div>

      <div className="menu-section">
        <p className="menu-title">WORKSPACE</p>

        <nav className="navigation" aria-label="Workspace navigation">
          {menuItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`menu-item ${activePage === item.id ? 'active' : ''}`}
              onClick={() => onNavigate(item.id)}
              aria-current={activePage === item.id ? 'page' : undefined}
            >
              <span className="menu-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="sidebar-footer">
        <div className="user-avatar">U</div>
        <div className="user-info">
          <strong>My Workspace</strong>
          <span>Personal Account</span>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
