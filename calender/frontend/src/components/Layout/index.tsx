import { Outlet } from 'react-router-dom';
import Header from './Header';
import './styles.css';

/**
 * Main layout component
 * Provides consistent layout structure across all pages
 */
function Layout() {
  return (
    <div className="layout">
      <Header />
      <main className="layout__main">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
