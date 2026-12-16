import { useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Users, Award, Zap, Check, ArrowRight, Copy } from 'lucide-react';

export default function AffiliatePage() {
  const [copied, setCopied] = useState(false);
  const referralCode = 'VIDAI-USER-12345';

  const copyCode = () => { navigator.clipboard.writeText(referralCode); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  const stats = [
    { label: 'Комиссия', value: '30%', icon: DollarSign, color: 'text-emerald-400' },
    { label: 'Cookie', value: '90 дней', icon: Users, color: 'text-blue-400' },
    { label: 'Мин. выплата', value: '$50', icon: Award, color: 'text-amber-400' },
    { label: 'Выплаты', value: 'Ежемесячно', icon: Zap, color: 'text-violet-400' },
  ];

  const tiers = [
    { name: 'Стартер', referrals: '0-10', commission: '30%', color: 'from-gray-500 to-gray-600' },
    { name: 'Профи', referrals: '11-50', commission: '35%', color: 'from-violet-500 to-purple-600' },
    { name: 'Элит', referrals: '51+', commission: '40%', color: 'from-amber-500 to-orange-600' },
  ];

  return (
    <div className="py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6"><DollarSign className="w-4 h-4 text-emerald-400" /><span className="text-sm text-emerald-300">Партнёрская программа</span></div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4"><span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Зарабатывайте с</span> <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">VidAI</span></h1>
          <p className="text-lg text-gray-400">Получайте 30% комиссии с каждой продажи</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="p-6 rounded-xl bg-gray-900/50 border border-white/5 text-center">
              <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-3`} />
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-16">
          <div className="p-8 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20">
            <h2 className="text-2xl font-bold text-white mb-4 text-center">Ваш реферальный код</h2>
            <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
              <div className="flex-1 px-6 py-4 rounded-xl bg-gray-900/50 border border-white/10 text-center"><code className="text-xl font-mono text-emerald-400">{referralCode}</code></div>
              <button onClick={copyCode} className="px-6 py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 font-medium flex items-center justify-center gap-2">{copied ? <><Check className="w-5 h-5" />Скопировано!</> : <><Copy className="w-5 h-5" />Копировать</>}</button>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-10">Уровни партнёрства</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {tiers.map((tier, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.1 }} className={`p-6 rounded-2xl bg-gradient-to-br ${tier.color} border border-white/10 relative overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
                <div className="relative"><h3 className="text-2xl font-bold text-white mb-2">{tier.name}</h3><p className="text-sm text-gray-300 mb-4">{tier.referrals} рефералов</p><div className="text-4xl font-bold text-white mb-2">{tier.commission}</div><p className="text-sm text-gray-300">комиссия</p></div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="text-center py-16 rounded-2xl bg-gradient-to-b from-emerald-500/5 to-transparent border border-emerald-500/20">
          <h3 className="text-3xl font-bold mb-4">Готовы начать зарабатывать?</h3>
          <p className="text-gray-400 mb-6">Присоединяйтесь к партнёрской программе</p>
          <button className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl font-medium shadow-2xl shadow-emerald-500/25">Стать партнёром <ArrowRight className="w-5 h-5" /></button>
        </motion.div>
      </div>
    </div>
  );
}
