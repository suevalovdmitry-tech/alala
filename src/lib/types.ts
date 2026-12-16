export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  plan: 'free' | 'pro' | 'business';
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  user_id: string;
  title: string;
  prompt: string;
  style: string;
  ratio: string;
  duration: string;
  model: string;
  status: 'draft' | 'generating' | 'completed' | 'failed';
  video_url: string | null;
  thumbnail_url: string | null;
  views: number;
  likes: number;
  created_at: string;
  updated_at: string;
}

export interface ApiKey {
  id: string;
  user_id: string;
  service: string;
  key: string;
  created_at: string;
}

export interface Automation {
  id: string;
  user_id: string;
  name: string;
  source: string;
  targets: string[];
  frequency: string;
  enabled: boolean;
  last_run: string | null;
  videos_created: number;
  created_at: string;
}
