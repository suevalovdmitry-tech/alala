import { motion } from 'framer-motion';
import { Check, Sparkles, Zap, Crown } from 'lucide-react';

const plans = [
  { name: 'Бесплатный', price: '0', period: 'навсегда', desc: 'Для знакомства', icon: Sparkles, color: 'from-gray-500 to-gray-600', features: ['5 видео в месяц', 'Водяной знак', '720p качество', 'Базовые стили'], cta: 'Начать бесплатно', popular: false },
  { name: 'Pro', price: '39', period: '/месяц', desc: 'Для создателей', icon: Zap, color: 'from-violet-500 to-fuchsia-600', features: ['2,000 кредитов/мес', 'Без водяного знака', '1080p качество', 'Все стили', 'Публикация', 'Приоритет'], cta: 'Выбрать Pro', popular: true },
  { name: 'Business', price: '99', period: '/месяц', desc: 'Для команд', icon: Crown, color: 'from-amber-500 to-orange-600', features: ['10,000 кредитов/мес', 'Всё из Pro', '4K качество', 'API доступ', 'Командная работа', 'Менеджер'], cta: 'Выбрать Business', popular: false },
];

export default function PricingPage() {
  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Простые и прозрачные</span>{' '}
            <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">цены</span>
          </h1>
          <p className="text-lg text-gray-400">Выберите план, который подходит именно вам</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-24">
          {plans.map((plan, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }} className={`relative p-6 rounded-2xl border ${plan.popular ? 'bg-gradient-to-b from-violet-500/10 to-fuchsia-500/5 border-violet-500/30 shadow-2xl shadow-violet-500/10' : 'bg-gray-900/50 border-white/5'}`}>
              {plan.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-xs font-medium">Популярный</div>}
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${plan.color} flex items-center justify-center mb-4`}><plan.icon className="w-5 h-5 text-white" /></div>
              <h3 className="text-xl font-bold text-white">{plan.name}</h3>
              <p className="text-sm text-gray-400 mb-4">{plan.desc}</p>
              <div className="flex items-baseline gap-1 mb-6"><span className="text-4xl font-bold text-white">${plan.price}</span><span className="text-gray-500 text-sm">{plan.period}</span></div>
              <button className={`w-full py-3 rounded-xl font-medium text-sm ${plan.popular ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 shadow-lg shadow-violet-500/20' : 'bg-white/5 border border-white/10'}`}>{plan.cta}</button>
              <div className="mt-6 pt-6 border-t border-white/5">
                <ul className="space-y-3">{plan.features.map((f, fi) => <li key={fi} className="flex items-start gap-2 text-sm"><Check className={`w-4 h-4 mt-0.5 ${plan.popular ? 'text-violet-400' : 'text-gray-500'}`} /><span className="text-gray-300">{f}</span></li>)}</ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
