import { Link, useLocation } from 'react-router-dom';
import './styles.css';

/**
 * Application header component
 * Contains navigation and branding
 */
function Header() {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname.startsWith(path) ? 'active' : '';
  };

  return (
    <header className="header">
      <div className="header__container">
        <div className="header__brand">
          <Link to="/" className="header__logo">
            📅 Calendar
          </Link>
        </div>

        <nav className="header__nav">
          <Link
            to="/calendar"
            className={`header__nav-link ${isActive('/calendar')}`}
          >
            Calendar
          </Link>
          <Link
            to="/events"
            className={`header__nav-link ${isActive('/events')}`}
          >
            Events
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
