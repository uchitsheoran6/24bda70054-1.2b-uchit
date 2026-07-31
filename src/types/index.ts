export type PlatformId = 'twitter' | 'linkedin' | 'facebook' | 'instagram' | 'youtube';

export type PostStatus = 'draft' | 'scheduled' | 'publishing' | 'published' | 'failed';

export interface Platform {
  id: PlatformId;
  name: string;
  handle: string;
  avatar: string;
  connected: boolean;
  maxCharacters: number;
  supportsImages: boolean;
  followersCount: number;
  engagementRate: number;
  apiStatus: 'healthy' | 'degraded' | 'disconnected';
  lastSyncedAt: string;
}

export interface PostAnalytics {
  impressions: number;
  likes: number;
  shares: number;
  comments: number;
  clicks: number;
}

export interface Post {
  id: string;
  content: string;
  platforms: PlatformId[];
  status: PostStatus;
  createdAt: string;
  scheduledFor?: string;
  publishedAt?: string;
  mediaUrl?: string;
  tags: string[];
  analytics: PostAnalytics;
  author: {
    name: string;
    avatar: string;
  };
}

export interface ToastNotification {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
  timestamp: string;
}

export interface ActionLogItem {
  id: string;
  actionType: string;
  timestamp: string;
  payload?: any;
}
