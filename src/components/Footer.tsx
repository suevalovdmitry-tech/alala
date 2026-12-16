import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">VidAI</span>
            </Link>
            <p className="text-sm text-gray-400">Создавайте вирусные видео с помощью ИИ. От идеи до публикации за минуты.</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Продукт</h4>
            <ul className="space-y-2">
              <li><Link to="/features" className="text-sm text-gray-400 hover:text-white transition-colors">Возможности</Link></li>
              <li><Link to="/tools" className="text-sm text-gray-400 hover:text-white transition-colors">Инструменты</Link></li>
              <li><Link to="/templates" className="text-sm text-gray-400 hover:text-white transition-colors">Шаблоны</Link></li>
              <li><Link to="/pricing" className="text-sm text-gray-400 hover:text-white transition-colors">Цены</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Ресурсы</h4>
            <ul className="space-y-2">
              <li><Link to="/showcase" className="text-sm text-gray-400 hover:text-white transition-colors">Кейсы</Link></li>
              <li><Link to="/blog" className="text-sm text-gray-400 hover:text-white transition-colors">Блог</Link></li>
              <li><Link to="/api" className="text-sm text-gray-400 hover:text-white transition-colors">API</Link></li>
              <li><Link to="/help" className="text-sm text-gray-400 hover:text-white transition-colors">Помощь</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Компания</h4>
            <ul className="space-y-2">
              <li><Link to="/affiliate" className="text-sm text-gray-400 hover:text-white transition-colors">Партнёрская программа</Link></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Контакты</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Discord</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">© 2026 VidAI. Все права защищены.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">Конфиденциальность</a>
            <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">Условия</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
