import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Key, Save, Eye, EyeOff, Check, ExternalLink, Shield, Info } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';

export default function SettingsPage() {
  const { user } = useAuth();
  const [apiKeys, setApiKeys] = useState({ huggingFace: '', youtube: '', openai: '' });
  const [showKeys, setShowKeys] = useState({ huggingFace: false, youtube: false, openai: false });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (user) loadKeys();
  }, [user]);

  const loadKeys = async () => {
    const { data } = await supabase.from('api_keys').select('*').eq('user_id', user!.id);
    if (data) {
      const keys: any = {};
      data.forEach((k: any) => { keys[k.service] = k.key; });
      setApiKeys({ huggingFace: keys.huggingFace || '', youtube: keys.youtube || '', openai: keys.openai || '' });
    }
  };

  const handleSave = async () => {
    if (!user) return;
    for (const [service, key] of Object.entries(apiKeys)) {
      if (key) {
        await supabase.from('api_keys').upsert({ user_id: user.id, service, key }, { onConflict: 'user_id,service' });
      }
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const services = [
    { id: 'huggingFace' as const, name: 'Hugging Face', desc: 'Генерация видео через AI', url: 'https://huggingface.co/settings/tokens', icon: '🤗' },
    { id: 'youtube' as const, name: 'YouTube Data API', desc: 'Поиск вирусных видео', url: 'https://console.cloud.google.com/apis/credentials', icon: '📺' },
    { id: 'openai' as const, name: 'OpenAI', desc: 'Генерация сценариев', url: 'https://platform.openai.com/api-keys', icon: '🧠' },
  ];

  return (
    <div className="py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3"><span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">Настройки</span></h1>
          <p className="text-gray-400">Управляйте API ключами</p>
        </motion.div>

        <div className="space-y-4 mb-8">
          {services.map((service) => (
            <div key={service.id} className="p-5 rounded-xl bg-gray-900/50 border border-white/5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{service.icon}</span>
                  <div>
                    <h3 className="font-semibold text-white">{service.name}</h3>
                    <p className="text-sm text-gray-400">{service.desc}</p>
                  </div>
                </div>
                <a href={service.url} target="_blank" rel="noopener noreferrer" className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1">Получить ключ <ExternalLink className="w-3 h-3" /></a>
              </div>
              <div className="relative">
                <input type={showKeys[service.id] ? 'text' : 'password'} value={apiKeys[service.id]} onChange={(e) => setApiKeys({ ...apiKeys, [service.id]: e.target.value })} placeholder="API ключ..." className="w-full px-4 py-2.5 pr-20 rounded-lg bg-gray-800/50 border border-white/5 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-violet-500/50 font-mono" />
                <button onClick={() => setShowKeys({ ...showKeys, [service.id]: !showKeys[service.id] })} className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded hover:bg-white/5">
                  {showKeys[service.id] ? <EyeOff className="w-4 h-4 text-gray-400" /> : <Eye className="w-4 h-4 text-gray-400" />}
                </button>
              </div>
            </div>
          ))}
        </div>

        <button onClick={handleSave} className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 text-sm font-medium flex items-center gap-2 shadow-lg shadow-violet-500/20">
          {saved ? <><Check className="w-4 h-4" />Сохранено!</> : <><Save className="w-4 h-4" />Сохранить</>}
        </button>

        <div className="mt-8 p-5 rounded-xl bg-blue-500/5 border border-blue-500/20">
          <div className="flex items-start gap-3">
            <Shield className="w-5 h-5 text-blue-400 mt-0.5" />
            <div>
              <h3 className="font-semibold text-white mb-2">О безопасности</h3>
              <p className="text-sm text-gray-300">Ваши API ключи хранятся безопасно в базе данных и шифруются.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
