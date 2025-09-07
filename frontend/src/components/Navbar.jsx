import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="navbar-left">
          <div className="logo">
            <div className="logo-icon">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="8" fill="#6366f1"/>
                <path d="M8 12h16v2H8v-2zm0 4h16v2H8v-2zm0 4h12v2H8v-2z" fill="white"/>
                <circle cx="22" cy="20" r="3" fill="#fbbf24"/>
              </svg>
            </div>
            <span className="logo-text">TemplateAI</span>
          </div>
        </div>
        
        <div className="navbar-right">
          <div className="user-avatar">
            <img 
              src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&dpr=2" 
              alt="User Avatar"
            />
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar