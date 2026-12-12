function Topbar({ title }) {
  return (
    <header className="topbar">
      <div className="breadcrumb">
        AI Atlas <span>/</span> {title}
      </div>

      <div className="topbar-right">
        <span className="system-status">
          <i></i> System Online
        </span>
        <div className="top-avatar">U</div>
      </div>
    </header>
  )
}

export default Topbar
