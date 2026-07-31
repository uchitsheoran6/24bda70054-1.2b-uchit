import React from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  selectAllPosts,
  selectPostStats,
  publishPostAsync,
  toggleLike,
} from '../store/slices/postsSlice';
import {
  selectAllPlatforms,
  syncAllPlatformsAsync,
  selectPlatformsSyncState,
  togglePlatformConnection,
} from '../store/slices/platformsSlice';
import { setActiveTab, setComposerModalOpen } from '../store/slices/uiSlice';
import {
  FileText,
  Send,
  Eye,
  Heart,
  Share2,
  RefreshCw,
  Clock,
  Sparkles,
  ArrowRight,
  Zap,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  HelpCircle,
  BookOpen,
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const posts = useAppSelector(selectAllPosts);
  const stats = useAppSelector(selectPostStats);
  const platforms = useAppSelector(selectAllPlatforms);
  const { isSyncing, lastGlobalSync } = useAppSelector(selectPlatformsSyncState);

  const recentPosts = posts.slice(0, 4);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Top Banner - Beginner Friendly Introduction */}
      <div
        className="card"
        style={{
          background: '#eff6ff',
          borderColor: '#bfdbfe',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
          padding: '24px 28px',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#1d4ed8', fontSize: '0.875rem', fontWeight: 600, marginBottom: 4 }}>
            <BookOpen size={16} />
            <span>Redux Toolkit Beginner Dashboard</span>
          </div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', fontWeight: 800, color: '#1e3a8a' }}>
            Centralized Social Media Manager
          </h1>
          <p style={{ color: '#3b82f6', fontSize: '0.9375rem', maxWidth: 650, marginTop: 4 }}>
            This application demonstrates Redux Toolkit state management for managing posts and platform integrations with Redux Slices, Actions, Selectors, and Async Thunks.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button
            onClick={() => dispatch(syncAllPlatformsAsync())}
            disabled={isSyncing}
            className="btn btn-secondary"
          >
            <RefreshCw size={16} className={isSyncing ? 'spin' : ''} />
            <span>{isSyncing ? 'Syncing...' : 'Sync Platforms (Thunk)'}</span>
          </button>
          <button
            onClick={() => dispatch(setComposerModalOpen(true))}
            className="btn btn-primary"
          >
            <Zap size={16} />
            <span>+ Create New Post</span>
          </button>
        </div>
      </div>

      {/* Beginner Concept Quick Callout */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 12,
        }}
      >
        <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 'var(--radius-md)', padding: '10px 14px', fontSize: '0.8125rem' }}>
          <strong style={{ color: '#2563eb' }}>1. Central Store:</strong> All app data live in one single source of truth (`store.ts`).
        </div>
        <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 'var(--radius-md)', padding: '10px 14px', fontSize: '0.8125rem' }}>
          <strong style={{ color: '#8b5cf6' }}>2. Redux Slices:</strong> Data split into `posts`, `platforms`, and `ui` slices.
        </div>
        <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 'var(--radius-md)', padding: '10px 14px', fontSize: '0.8125rem' }}>
          <strong style={{ color: '#10b981' }}>3. Selectors & Thunks:</strong> Components read state using `useAppSelector` & trigger thunks with `dispatch`.
        </div>
      </div>

      {/* Metrics Grid derived from Redux Selector */}
      <div className="metrics-grid">
        <div className="card metric-card">
          <div className="metric-icon" style={{ background: '#eff6ff', color: '#2563eb' }}>
            <FileText size={22} />
          </div>
          <div>
            <div className="metric-val">{stats.total}</div>
            <div className="metric-lbl">Total Posts</div>
          </div>
        </div>

        <div className="card metric-card">
          <div className="metric-icon" style={{ background: '#ecfdf5', color: '#10b981' }}>
            <Send size={22} />
          </div>
          <div>
            <div className="metric-val">{stats.published}</div>
            <div className="metric-lbl">Published Posts</div>
          </div>
        </div>

        <div className="card metric-card">
          <div className="metric-icon" style={{ background: '#fffbeb', color: '#f59e0b' }}>
            <Clock size={22} />
          </div>
          <div>
            <div className="metric-val">{stats.scheduled}</div>
            <div className="metric-lbl">Scheduled</div>
          </div>
        </div>

        <div className="card metric-card">
          <div className="metric-icon" style={{ background: '#f0fdf4', color: '#06b6d4' }}>
            <Eye size={22} />
          </div>
          <div>
            <div className="metric-val">{(stats.totalImpressions / 1000).toFixed(1)}k</div>
            <div className="metric-lbl">Total Reach</div>
          </div>
        </div>

        <div className="card metric-card">
          <div className="metric-icon" style={{ background: '#fef2f2', color: '#ef4444' }}>
            <Heart size={22} />
          </div>
          <div>
            <div className="metric-val">{stats.totalLikes.toLocaleString()}</div>
            <div className="metric-lbl">Engagement Likes</div>
          </div>
        </div>
      </div>

      {/* Main Grid Section */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>
        {/* Connected Platform Status */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <h2 style={{ fontSize: '1.05rem', fontFamily: 'var(--font-heading)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Share2 size={18} color="var(--primary)" />
              <span>Platform Connections</span>
            </h2>
            <button
              onClick={() => dispatch(setActiveTab('platforms'))}
              style={{ fontSize: '0.8125rem', color: '#2563eb', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}
            >
              <span>Manage All</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {platforms.map((p) => (
              <div
                key={p.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-md)',
                  background: '#f8fafc',
                  border: '1px solid var(--border-color)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <img
                    src={p.avatar}
                    alt={p.name}
                    style={{ width: 34, height: 34, borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{p.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{p.handle}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {(p.followersCount / 1000).toFixed(1)}k
                  </span>

                  <button
                    onClick={() => dispatch(togglePlatformConnection(p.id))}
                    className={`badge ${p.connected ? 'badge-published' : 'badge-draft'}`}
                    style={{ cursor: 'pointer' }}
                  >
                    {p.connected ? <CheckCircle2 size={12} /> : <AlertCircle size={12} />}
                    <span>{p.connected ? 'Active' : 'Offline'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {lastGlobalSync && (
            <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textAlign: 'right', marginTop: 10 }}>
              Last Redux Thunk Sync: {new Date(lastGlobalSync).toLocaleTimeString()}
            </div>
          )}
        </div>

        {/* Recent Posts Feed */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <h2 style={{ fontSize: '1.05rem', fontFamily: 'var(--font-heading)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
              <TrendingUp size={18} color="var(--accent-purple)" />
              <span>Recent Activity Feed</span>
            </h2>
            <button
              onClick={() => dispatch(setActiveTab('posts'))}
              style={{ fontSize: '0.8125rem', color: '#8b5cf6', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}
            >
              <span>View All ({posts.length})</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {recentPosts.map((post) => (
              <div
                key={post.id}
                style={{
                  padding: 12,
                  borderRadius: 'var(--radius-md)',
                  background: '#f8fafc',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className={`badge badge-${post.status}`}>
                      {post.status}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {post.platforms.join(', ')}
                    </span>
                  </div>

                  {post.status !== 'published' && post.status !== 'publishing' && (
                    <button
                      onClick={() => dispatch(publishPostAsync(post.id))}
                      style={{
                        fontSize: '0.75rem',
                        color: 'var(--primary)',
                        fontWeight: 600,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 4,
                      }}
                    >
                      <Send size={12} />
                      <span>Publish</span>
                    </button>
                  )}
                </div>

                <p
                  style={{
                    fontSize: '0.875rem',
                    color: 'var(--text-main)',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {post.content}
                </p>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span
                      onClick={() => dispatch(toggleLike(post.id))}
                      style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 3, color: 'var(--accent-rose)' }}
                    >
                      <Heart size={12} /> {post.analytics.likes}
                    </span>
                    <span><Eye size={12} /> {post.analytics.impressions}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
