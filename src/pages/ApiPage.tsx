import { motion } from 'framer-motion';
import { Code, Key, Zap, Globe, CheckCircle, Copy } from 'lucide-react';
import { useState } from 'react';

export default function ApiPage() {
  const [copiedEndpoint, setCopiedEndpoint] = useState<string | null>(null);
  const copyToClipboard = (text: string, endpoint: string) => { navigator.clipboard.writeText(text); setCopiedEndpoint(endpoint); setTimeout(() => setCopiedEndpoint(null), 2000); };

  const endpoints = [
    { method: 'POST', path: '/api/v1/videos/generate', description: 'Создать видео из промпта', example: `{\n  "prompt": "Кот играет с клубком",\n  "style": "realistic",\n  "duration": 15\n}` },
    { method: 'GET', path: '/api/v1/videos/:id', description: 'Получить статус видео', example: `{\n  "id": "vid_123",\n  "status": "completed",\n  "url": "https://..."\n}` },
    { method: 'POST', path: '/api/v1/videos/:id/publish', description: 'Опубликовать видео', example: `{\n  "platforms": ["youtube", "tiktok"],\n  "title": "Мой ролик"\n}` },
    { method: 'GET', path: '/api/v1/trends', description: 'Получить тренды', example: `{\n  "trends": [\n    { "topic": "AI видео", "views": "2.5M" }\n  ]\n}` },
  ];

  return (
    <div className="py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 mb-6"><Code className="w-4 h-4 text-violet-400" /><span className="text-sm text-violet-300">Для разработчиков</span></div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4"><span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">API</span> <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">Документация</span></h1>
          <p className="text-lg text-gray-400">Интегрируйте VidAI в свои приложения</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3"><Zap className="w-6 h-6 text-violet-400" />Быстрый старт</h2>
          <div className="bg-gray-900/50 border border-white/5 rounded-xl p-6 mb-4">
            <div className="flex items-center justify-between mb-4"><h3 className="text-sm font-semibold text-gray-300">Установка</h3><button onClick={() => copyToClipboard('npm install @vidai/sdk', 'install')} className="p-2 hover:bg-white/5 rounded"><Copy className={`w-4 h-4 ${copiedEndpoint === 'install' ? 'text-emerald-400' : 'text-gray-400'}`} /></button></div>
            <code className="text-sm text-gray-300 font-mono">npm install @vidai/sdk</code>
          </div>
          <div className="bg-gray-900/50 border border-white/5 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4"><h3 className="text-sm font-semibold text-gray-300">Пример</h3><button onClick={() => copyToClipboard(`import { VidAI } from '@vidai/sdk';\nconst client = new VidAI('your-api-key');\nconst video = await client.videos.create({\n  prompt: 'Кот играет',\n  style: 'realistic'\n});`, 'example')} className="p-2 hover:bg-white/5 rounded"><Copy className={`w-4 h-4 ${copiedEndpoint === 'example' ? 'text-emerald-400' : 'text-gray-400'}`} /></button></div>
            <pre className="text-sm text-gray-300 font-mono overflow-x-auto">{`import { VidAI } from '@vidai/sdk';\n\nconst client = new VidAI('your-api-key');\n\nconst video = await client.videos.create({\n  prompt: 'Кот играет с клубком',\n  style: 'realistic',\n  duration: 15\n});\n\nconsole.log(video.url);`}</pre>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3"><Globe className="w-6 h-6 text-violet-400" />Endpoints</h2>
          <div className="space-y-4">
            {endpoints.map((endpoint, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.1 }} className="bg-gray-900/50 border border-white/5 rounded-xl overflow-hidden">
                <div className="p-6 border-b border-white/5">
                  <div className="flex items-center gap-3 mb-2"><span className={`px-3 py-1 rounded text-xs font-bold ${endpoint.method === 'GET' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-blue-500/20 text-blue-300'}`}>{endpoint.method}</span><code className="text-sm text-gray-300 font-mono">{endpoint.path}</code></div>
                  <p className="text-sm text-gray-400">{endpoint.description}</p>
                </div>
                <div className="p-6 bg-black/20">
                  <div className="flex items-center justify-between mb-3"><h4 className="text-xs font-semibold text-gray-400 uppercase">Пример</h4><button onClick={() => copyToClipboard(endpoint.example, endpoint.path)} className="p-2 hover:bg-white/5 rounded"><Copy className={`w-4 h-4 ${copiedEndpoint === endpoint.path ? 'text-emerald-400' : 'text-gray-400'}`} /></button></div>
                  <pre className="text-sm text-gray-300 font-mono overflow-x-auto whitespace-pre-wrap">{endpoint.example}</pre>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
