import { Sun, Moon } from 'lucide-react';

const Navbar = ({ currentPage, setCurrentPage, theme, toggleTheme }) => {
  const pages = [
    { id: 'daily-plan', label: 'Daily Plan' },
    { id: 'habits', label: 'Habits' },
    { id: 'journal', label: 'Journal' },
    { id: 'settings', label: 'Settings' }
  ];

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <a href="#" className="navbar-brand">
            Morning Growth Hub
          </a>
          
          <ul className="navbar-nav">
            {pages.map(page => (
              <li key={page.id}>
                <button
                  className={`nav-link ${currentPage === page.id ? 'active' : ''}`}
                  onClick={() => setCurrentPage(page.id)}
                  aria-label={`Navigate to ${page.label}`}
                >
                  {page.label}
                </button>
              </li>
            ))}
          </ul>

          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
