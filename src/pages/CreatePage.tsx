import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Wand2, Play, Clock, Film, Video, Palette, FileText, Mic, MicOff } from 'lucide-react';
import { useToast } from '../components/Toast';
import { useAuth } from '../contexts/AuthContext';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { supabase } from '../lib/supabase';

const styles = [
  { id: 'realism', label: 'Реализм', emoji: '🎬' },
  { id: 'anime', label: 'Аниме', emoji: '🎌' },
  { id: 'cinematic', label: 'Кинематограф', emoji: '🎥' },
  { id: 'claymation', label: 'Пластилин', emoji: '🧸' },
  { id: 'lego', label: 'LEGO', emoji: '🧱' },
  { id: 'minecraft', label: 'Minecraft', emoji: '⛏️' },
  { id: 'fantasy', label: 'Фэнтези', emoji: '🐉' },
  { id: 'nintendo', label: 'Nintendo', emoji: '🎮' },
];

export default function CreatePage() {
  const toast = useToast();
  const { user } = useAuth();
  const { isListening, transcript, startListening, stopListening, isSupported } = useSpeechRecognition();
  const [prompt, setPrompt] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('realism');
  const [selectedRatio, setSelectedRatio] = useState('9:16');
  const [selectedDuration, setSelectedDuration] = useState('30');
  const selectedModel = 'pro';
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);

  useEffect(() => {
    if (transcript) {
      setPrompt(prev => prev + ' ' + transcript);
    }
  }, [transcript]);

  const handleGenerate = async () => {
    if (!prompt.trim() || !user) return;
    setIsGenerating(true);
    setTimeout(async () => {
      setIsGenerating(false);
      setIsGenerated(true);
      await supabase.from('projects').insert({
        user_id: user.id,
        title: prompt.slice(0, 50),
        prompt,
        style: selectedStyle,
        ratio: selectedRatio,
        duration: selectedDuration,
        model: selectedModel,
        status: 'completed',
      });
      toast.showToast('success', 'Видео создано и сохранено!');
    }, 3000);
  };

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">
            <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">Создайте видео</span> с помощью ИИ
          </h1>
          <p className="text-gray-400">Опишите видео, которое хотите создать</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Settings */}
          <div className="lg:col-span-1 space-y-5">
            <div className="p-4 rounded-xl bg-gray-900/50 border border-white/5">
              <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2"><Palette className="w-4 h-4 text-violet-400" />Стиль</h3>
              <div className="grid grid-cols-4 gap-2">
                {styles.map((style) => (
                  <button key={style.id} onClick={() => setSelectedStyle(style.id)} className={`p-2 rounded-lg text-center transition-all ${selectedStyle === style.id ? 'bg-violet-500/20 border border-violet-500/50' : 'bg-gray-800/50 border border-white/5 hover:border-white/20'}`}>
                    <div className="text-lg">{style.emoji}</div>
                    <div className="text-[10px] text-gray-400">{style.label}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-gray-900/50 border border-white/5">
              <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2"><Film className="w-4 h-4 text-violet-400" />Формат</h3>
              <div className="grid grid-cols-4 gap-2">
                {['9:16', '16:9', '1:1', '4:5'].map((ratio) => (
                  <button key={ratio} onClick={() => setSelectedRatio(ratio)} className={`p-2 rounded-lg text-center transition-all ${selectedRatio === ratio ? 'bg-violet-500/20 border border-violet-500/50' : 'bg-gray-800/50 border border-white/5 hover:border-white/20'}`}>
                    <div className="text-xs font-medium text-white">{ratio}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-gray-900/50 border border-white/5">
              <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2"><Clock className="w-4 h-4 text-violet-400" />Длительность</h3>
              <div className="grid grid-cols-4 gap-2">
                {['15', '30', '60', 'auto'].map((dur) => (
                  <button key={dur} onClick={() => setSelectedDuration(dur)} className={`p-2 rounded-lg text-center transition-all ${selectedDuration === dur ? 'bg-violet-500/20 border border-violet-500/50' : 'bg-gray-800/50 border border-white/5 hover:border-white/20'}`}>
                    <div className="text-xs font-medium text-white">{dur === 'auto' ? 'Авто' : `${dur}с`}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Preview & Prompt */}
          <div className="lg:col-span-2 space-y-5">
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-gray-900/50">
              <div className={`relative flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900 ${selectedRatio === '9:16' ? 'aspect-[9/16] max-h-[420px] mx-auto' : selectedRatio === '16:9' ? 'aspect-video' : selectedRatio === '1:1' ? 'aspect-square max-h-[420px] mx-auto' : 'aspect-[4/5] max-h-[420px] mx-auto'}`}>
                {isGenerating ? (
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full border-4 border-violet-500/30 border-t-violet-500 animate-spin mx-auto mb-4" />
                    <p className="text-gray-400 text-sm">Генерация видео...</p>
                  </div>
                ) : isGenerated ? (
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-600/30 via-fuchsia-600/20 to-pink-600/30 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mx-auto mb-4 cursor-pointer hover:bg-white/20">
                        <Play className="w-7 h-7 text-white ml-1" />
                      </div>
                      <p className="text-white font-medium">Видео готово!</p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center p-8">
                    <Video className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                    <p className="text-gray-500 text-sm">Превью появится здесь</p>
                  </div>
                )}
              </div>
            </div>

            <div className="p-5 rounded-xl bg-gray-900/50 border border-white/5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2"><FileText className="w-4 h-4 text-violet-400" />Опишите видео</h3>
                {isSupported && (
                  <button
                    onClick={isListening ? stopListening : startListening}
                    className={`p-2 rounded-lg transition-all ${
                      isListening 
                        ? 'bg-red-500/20 text-red-400 animate-pulse' 
                        : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                    }`}
                    title={isListening ? 'Остановить запись' : 'Голосовой ввод'}
                  >
                    {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  </button>
                )}
              </div>
              <textarea 
                value={prompt} 
                onChange={(e) => setPrompt(e.target.value)} 
                placeholder={isListening ? "🎤 Говорите... Ваш голос будет преобразован в текст" : "Например: Кинематографический ролик о одиноком воине..."} 
                className={`w-full h-28 p-4 rounded-lg bg-gray-800/50 border text-white placeholder-gray-500 text-sm resize-none focus:outline-none focus:border-violet-500/50 ${
                  isListening ? 'border-red-500/50' : 'border-white/5'
                }`} 
              />
              {isListening && (
                <div className="mt-2 flex items-center gap-2 text-xs text-red-400">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  <span>Запись голоса... Говорите чётко</span>
                </div>
              )}
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {selectedDuration === 'auto' ? '30' : selectedDuration}с</span>
                  <span className="flex items-center gap-1"><Film className="w-3 h-3" /> {selectedRatio}</span>
                </div>
                <button onClick={handleGenerate} disabled={!prompt.trim() || isGenerating} className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 disabled:opacity-50 text-sm font-medium flex items-center gap-2 shadow-lg shadow-violet-500/20">
                  {isGenerating ? <><div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />Генерация...</> : <><Wand2 className="w-4 h-4" />Создать</>}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
