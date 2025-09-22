import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/auth';

export function Navbar() {
  const { role, logout } = useAuthStore();
  const navigate = useNavigate();
  const [dark, setDark] = React.useState(() => localStorage.getItem('theme') === 'dark');
  React.useEffect(() => {
    if (dark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  const leftLinks = role === 'ADMIN'
    ? (
      <>
        <Link className="px-3 py-2 hover:underline" to="/admin/upload">Upload</Link>
        <Link className="px-3 py-2 hover:underline" to="/admin/audit">My Uploads</Link>
      </>
    ) : role === 'VERIFIER' ? (
      <>
        <Link className="px-3 py-2 hover:underline" to="/verifier/verify">Verify</Link>
        <Link className="px-3 py-2 hover:underline" to="/verifier/audit">Activity</Link>
      </>
    ) : null;

  return (
    <nav className="w-full border-b border-gray-200 dark:border-gray-800 bg-gradient-to-r from-blue-50 via-white to-blue-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 backdrop-blur sticky top-0 z-10 shadow-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2">
            <img src="/logo192.png" alt="Logo" className="h-8 w-8 rounded-full shadow" />
            <span className="font-bold text-lg tracking-wide text-blue-700 dark:text-blue-200">Vidya Pramanik</span>
          </Link>
          <span className="text-xs px-2 py-1 rounded bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 ml-2 shadow">{role || 'GUEST'}</span>
          <div className="ml-6 hidden sm:flex gap-2">
            {leftLinks}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-3 py-2 rounded transition bg-gray-100 dark:bg-gray-800 hover:bg-blue-200 dark:hover:bg-blue-900 text-gray-700 dark:text-gray-200" aria-label="Toggle theme" onClick={() => setDark((d) => !d)}>{dark ? 'Light' : 'Dark'}</button>
          {role && <button className="px-3 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white font-semibold transition" onClick={() => { logout(); navigate('/login'); }}>Logout</button>}
        </div>
      </div>
    </nav>
  );
}

