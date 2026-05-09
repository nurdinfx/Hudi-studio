export interface User {
  id: string;
  email: string;
  name?: string;
  credits: number;
  subscription: 'FREE' | 'PRO' | 'ENTERPRISE';
}

export interface VideoGenerationJob {
  id: string;
  userId: string;
  prompt: string;
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
  resultUrl?: string;
  createdAt: string;
}

export interface SocialPost {
  id: string;
  platform: 'TIKTOK' | 'INSTAGRAM' | 'FACEBOOK' | 'YOUTUBE' | 'X';
  content: string;
  mediaUrl?: string;
  scheduledAt: string;
  status: 'SCHEDULED' | 'POSTED' | 'FAILED';
}
