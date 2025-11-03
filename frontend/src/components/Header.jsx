import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../store/auth.js';

export default function Header() {
  const { token, user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  function toggleDark() {
    const root = document.documentElement;
    const isDark = root.classList.contains('dark');
    if (isDark) root.classList.remove('dark'); else root.classList.add('dark');
  }

  return (
    <header className="border-b border-gray-200 dark:border-neutral-800">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="font-semibold text-lg">Price Compare</Link>
        <nav className="flex items-center gap-6 text-sm">
          <NavLink to="/" className={({isActive}) => isActive ? 'underline' : ''}>Home</NavLink>
          <NavLink to="/dashboard" className={({isActive}) => isActive ? 'underline' : ''}>Saved Comparisons</NavLink>
          {token ? (
            <>
              <NavLink to="/profile" className={({isActive}) => isActive ? 'underline' : ''}>{user?.email ?? 'Profile'}</NavLink>
              <button onClick={handleLogout} className="px-3 py-1 rounded bg-gray-900 text-white dark:bg-white dark:text-black">Logout</button>
            </>
          ) : (
            <NavLink to="/auth" className={({isActive}) => isActive ? 'underline' : ''}>Login</NavLink>
          )}
          <button onClick={toggleDark} className="px-3 py-1 rounded border border-gray-300 dark:border-neutral-700">Dark Mode</button>
        </nav>
      </div>
    </header>
  );
}


