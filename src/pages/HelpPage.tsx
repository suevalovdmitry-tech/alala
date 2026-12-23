import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ChevronDown, MessageCircle, Mail, Book, HelpCircle } from 'lucide-react';

const faqs = [
  { question: 'Как создать первое видео?', answer: 'Перейдите на "Создать видео", выберите стиль, введите промпт и нажмите "Создать". AI сгенерирует видео за несколько минут.' },
  { question: 'Какие форматы поддерживаются?', answer: '9:16 (TikTok), 16:9 (YouTube), 1:1 (Instagram), 4:5 (Facebook).' },
  { question: 'Можно ли редактировать видео?', answer: 'Да! После генерации вы можете редактировать сценарий, визуалы, музыку и субтитры.' },
  { question: 'Как работают автоматизации?', answer: 'Настройте правило в "Автоматизации" — VidAI будет создавать видео по расписанию.' },
  { question: 'Какие AI-модели используются?', answer: 'Stable Video Diffusion, Runway Gen-2, Pika Labs и собственные модели.' },
  { question: 'Есть ли API?', answer: 'Да! Документация доступна на странице "API". Поддерживаются все основные функции.' },
  { question: 'Как отменить подписку?', answer: 'Перейдите в "Настройки" → "Подписка" → "Отменить подписку".' },
];

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const filteredFaqs = faqs.filter(faq => faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || faq.answer.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold mb-3"><span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">Помощь</span></h1>
          <p className="text-gray-400 text-lg">Найдите ответы или свяжитесь с поддержкой</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-10">
          <div className="relative"><Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" /><input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Поиск по вопросам..." className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-900/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500/50" /></div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-10">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2"><HelpCircle className="w-6 h-6 text-violet-400" />FAQ</h2>
          <div className="space-y-3">
            {filteredFaqs.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.05 }} className="rounded-xl bg-gray-900/50 border border-white/5 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-white/5"><span className="font-medium text-white">{faq.question}</span><ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} /></button>
                {openFaq === i && <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="px-6 pb-4"><p className="text-gray-400 leading-relaxed">{faq.answer}</p></motion.div>}
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="grid md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl bg-gradient-to-br from-violet-500/10 to-purple-500/10 border border-violet-500/20 text-center"><MessageCircle className="w-10 h-10 text-violet-400 mx-auto mb-3" /><h3 className="text-lg font-bold text-white mb-2">Чат поддержки</h3><p className="text-sm text-gray-400 mb-4">Ответим за 5 минут</p><button className="px-4 py-2 rounded-lg bg-violet-500/20 hover:bg-violet-500/30 text-sm text-violet-300">Начать чат</button></div>
          <div className="p-6 rounded-xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 text-center"><Mail className="w-10 h-10 text-emerald-400 mx-auto mb-3" /><h3 className="text-lg font-bold text-white mb-2">Email</h3><p className="text-sm text-gray-400 mb-4">support@vidai.com</p><button className="px-4 py-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-sm text-emerald-300">Написать</button></div>
          <div className="p-6 rounded-xl bg-gradient-to-br from-amber-500/10 to-orange-500/10 border border-amber-500/20 text-center"><Book className="w-10 h-10 text-amber-400 mx-auto mb-3" /><h3 className="text-lg font-bold text-white mb-2">Документация</h3><p className="text-sm text-gray-400 mb-4">Подробные руководства</p><button className="px-4 py-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-sm text-amber-300">Открыть</button></div>
        </motion.div>
      </div>
    </div>
  );
}
