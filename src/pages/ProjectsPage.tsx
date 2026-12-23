import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Trash2, Edit3, Play, Clock, Calendar, Sparkles, FolderOpen, Plus, Search, Download, FileJson } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../components/Toast';
import { supabase } from '../lib/supabase';
import type { Project } from '../lib/types';

export default function ProjectsPage() {
  const { user } = useAuth();
  const toast = useToast();
  const [projects, setProjects] = useState<Project[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (user) loadProjects();
  }, [user]);

  const loadProjects = async () => {
    const { data } = await supabase.from('projects').select('*').eq('user_id', user!.id).order('created_at', { ascending: false });
    if (data) setProjects(data);
  };

  const deleteProject = async (id: string) => {
    await supabase.from('projects').delete().eq('id', id);
    setProjects(projects.filter(p => p.id !== id));
  };

  const exportProject = (project: Project) => {
    const dataStr = JSON.stringify(project, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${project.title.replace(/[^a-z0-9а-я]/gi, '_')}.json`;
    link.click();
    URL.revokeObjectURL(url);
    toast.showToast('success', 'Проект экспортирован!');
  };

  const exportAllProjects = () => {
    const dataStr = JSON.stringify(projects, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `vidai_projects_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    toast.showToast('success', `Экспортировано ${projects.length} проектов!`);
  };

  const filtered = projects.filter(p => !searchQuery || p.title.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold"><span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">Мои проекты</span></h1>
            <p className="text-gray-400">{projects.length} видео создано</p>
          </div>
          <div className="flex items-center gap-3">
            {projects.length > 0 && (
              <button onClick={exportAllProjects} className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium flex items-center gap-2 transition-colors">
                <FileJson className="w-4 h-4" />Экспорт всех
              </button>
            )}
            <Link to="/create" className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-sm font-medium flex items-center gap-2 shadow-lg shadow-violet-500/20">
              <Plus className="w-4 h-4" />Новое видео
            </Link>
          </div>
        </div>

        <div className="relative mb-8">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Поиск проектов..." className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-gray-900/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500/50" />
        </div>

        {filtered.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, i) => (
              <motion.div key={project.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="rounded-xl overflow-hidden bg-gray-900/50 border border-white/5 hover:border-violet-500/30 transition-all group">
                <div className="relative aspect-video bg-gradient-to-br from-violet-600/20 to-fuchsia-600/20 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 cursor-pointer">
                    <Play className="w-6 h-6 text-white ml-0.5" />
                  </div>
                  <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs">Готово</div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-white mb-1 group-hover:text-violet-300">{project.title}</h3>
                  <p className="text-xs text-gray-500 mb-3 line-clamp-2">{project.prompt}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{project.duration}с</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{new Date(project.created_at).toLocaleDateString('ru-RU')}</span>
                  </div>
                  <div className="flex items-center gap-2 pt-3 border-t border-white/5">
                    <button onClick={() => exportProject(project)} className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10" title="Экспорт">
                      <Download className="w-3.5 h-3.5 text-gray-400 hover:text-white" />
                    </button>
                    <button className="flex-1 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-gray-300 flex items-center justify-center gap-1.5"><Edit3 className="w-3 h-3" />Редактировать</button>
                    <button onClick={() => deleteProject(project.id)} className="p-1.5 rounded-lg bg-white/5 hover:bg-red-500/20"><Trash2 className="w-3.5 h-3.5 text-gray-400 hover:text-red-400" /></button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <FolderOpen className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Проектов пока нет</h3>
            <p className="text-gray-400 mb-6">Создайте своё первое видео</p>
            <Link to="/create" className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-xl font-medium"><Sparkles className="w-4 h-4" />Создать видео</Link>
          </div>
        )}
      </div>
    </div>
  );
}
