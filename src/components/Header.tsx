import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles, Settings, LogOut, User, Moon, Sun } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { user, profile, signOut } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { label: 'Главная', path: '/' },
    { label: 'Возможности', path: '/features' },
    { label: 'Инструменты', path: '/tools' },
    { label: 'Галерея', path: '/gallery' },
    { label: 'Шаблоны', path: '/templates' },
    { label: 'Создать', path: '/create' },
    { label: 'Проекты', path: '/projects' },
    { label: 'Автоматизации', path: '/automations' },
    { label: 'Аналитика', path: '/analytics' },
    { label: 'Кейсы', path: '/showcase' },
    { label: 'Блог', path: '/blog' },
    { label: 'Цены', path: '/pricing' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-gray-950/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              VidAI
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            {navItems.slice(0, 7).map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === item.path ? 'text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button onClick={toggleTheme} className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors" title={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}>
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <Link to="/settings" className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors" title="Настройки">
              <Settings className="w-5 h-5" />
            </Link>
            {user ? (
              <>
                <Link to="/projects" className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                  <User className="w-4 h-4" />
                  <span className="text-sm">{profile?.full_name || user.email?.split('@')[0]}</span>
                </Link>
                <button onClick={signOut} className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors" title="Выйти">
                  <LogOut className="w-5 h-5" />
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">Войти</Link>
                <Link to="/register" className="px-4 py-2 text-sm font-medium bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 rounded-lg transition-all shadow-lg shadow-violet-500/20">
                  Регистрация
                </Link>
              </>
            )}
          </div>

          <button className="lg:hidden p-2 text-gray-400 hover:text-white" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-gray-900 border-b border-white/5">
          <div className="px-4 py-4 space-y-3">
            {navItems.map((item) => (
              <Link key={item.path} to={item.path} onClick={() => setMobileOpen(false)} className="block text-sm font-medium text-gray-300 hover:text-white py-2">
                {item.label}
              </Link>
            ))}
            {!user && (
              <div className="pt-3 border-t border-white/10 space-y-2">
                <Link to="/login" className="block px-4 py-2 text-sm font-medium text-gray-300 hover:text-white">Войти</Link>
                <Link to="/register" className="block px-4 py-2 text-sm font-medium bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-lg text-center">Регистрация</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
