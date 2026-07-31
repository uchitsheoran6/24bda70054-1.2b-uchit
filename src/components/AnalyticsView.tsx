import React from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { selectAllPosts, selectPostStats } from '../store/slices/postsSlice';
import { selectAllPlatforms } from '../store/slices/platformsSlice';
import {
  BarChart3,
  TrendingUp,
  PieChart,
  Eye,
  Heart,
  Share2,
  MousePointer,
  Award,
} from 'lucide-react';

export const AnalyticsView: React.FC = () => {
  const posts = useAppSelector(selectAllPosts);
  const stats = useAppSelector(selectPostStats);
  const platforms = useAppSelector(selectAllPlatforms);

  // Top performing post by likes
  const topPost = [...posts].sort((a, b) => b.analytics.likes - a.analytics.likes)[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Header */}
      <div className="card" style={{ background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.12), rgba(99, 102, 241, 0.08))', borderColor: 'rgba(168, 85, 247, 0.25)' }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 10 }}>
          <BarChart3 size={24} color="var(--accent-purple)" />
          <span>Real-time Store Performance Analytics</span>
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: 4 }}>
          Derived state calculations computed via memoized `createSelector` from Redux Toolkit store.
        </p>
      </div>

      {/* Overview Cards */}
      <div className="metrics-grid">
        <div className="card metric-card">
          <div className="metric-icon" style={{ background: 'rgba(99, 102, 241, 0.15)', color: '#818cf8' }}>
            <Eye size={24} />
          </div>
          <div>
            <div className="metric-val">{stats.totalImpressions.toLocaleString()}</div>
            <div className="metric-lbl">Total Impressions</div>
          </div>
        </div>

        <div className="card metric-card">
          <div className="metric-icon" style={{ background: 'rgba(244, 63, 94, 0.15)', color: 'var(--accent-rose)' }}>
            <Heart size={24} />
          </div>
          <div>
            <div className="metric-val">{stats.totalLikes.toLocaleString()}</div>
            <div className="metric-lbl">Total Likes Received</div>
          </div>
        </div>

        <div className="card metric-card">
          <div className="metric-icon" style={{ background: 'rgba(16, 185, 129, 0.15)', color: 'var(--accent-emerald)' }}>
            <Share2 size={24} />
          </div>
          <div>
            <div className="metric-val">{stats.totalShares.toLocaleString()}</div>
            <div className="metric-lbl">Shares & Reposts</div>
          </div>
        </div>

        <div className="card metric-card">
          <div className="metric-icon" style={{ background: 'rgba(6, 182, 212, 0.15)', color: 'var(--accent-cyan)' }}>
            <MousePointer size={24} />
          </div>
          <div>
            <div className="metric-val">{stats.totalClicks.toLocaleString()}</div>
            <div className="metric-lbl">Link Clicks</div>
          </div>
        </div>
      </div>

      {/* Main Breakdown Section */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 24 }}>
        {/* Platform Breakdown */}
        <div className="card">
          <h3 style={{ fontSize: '1.125rem', fontFamily: 'var(--font-heading)', fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
            <PieChart size={18} color="var(--primary)" />
            <span>Platform Reach Breakdown</span>
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {platforms.map((p) => {
              const platformPostsCount = posts.filter((post) => post.platforms.includes(p.id)).length;
              const percentage = posts.length > 0 ? Math.round((platformPostsCount / posts.length) * 100) : 0;

              return (
                <div key={p.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: 6 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <img src={p.avatar} alt={p.name} style={{ width: 20, height: 20, borderRadius: '50%' }} />
                      <span style={{ fontWeight: 600 }}>{p.name}</span>
                    </div>
                    <span style={{ color: 'var(--text-muted)' }}>
                      {platformPostsCount} posts ({percentage}%)
                    </span>
                  </div>

                  <div style={{ width: '100%', height: 8, background: 'rgba(255,255,255,0.06)', borderRadius: 4, overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${percentage}%`,
                        height: '100%',
                        background: 'linear-gradient(90deg, var(--primary), var(--accent-purple))',
                        borderRadius: 4,
                        transition: 'width 0.5s ease',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Leaderboard Best Performing Post */}
        <div className="card">
          <h3 style={{ fontSize: '1.125rem', fontFamily: 'var(--font-heading)', fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Award size={18} color="var(--accent-amber)" />
            <span>Top Performing Post</span>
          </h3>

          {topPost ? (
            <div style={{ padding: 16, borderRadius: 'var(--radius-md)', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <img src={topPost.author.avatar} alt="author" style={{ width: 32, height: 32, borderRadius: '50%' }} />
                <div>
                  <div style={{ fontSize: '0.875rem', fontWeight: 700 }}>{topPost.author.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                    Target Platforms: {topPost.platforms.join(', ')}
                  </div>
                </div>
              </div>

              <p style={{ fontSize: '0.875rem', lineHeight: 1.5 }}>
                {topPost.content}
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, textAlign: 'center', background: 'rgba(255,255,255,0.03)', padding: 10, borderRadius: 'var(--radius-sm)' }}>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>Likes</div>
                  <div style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--accent-rose)' }}>{topPost.analytics.likes}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>Impressions</div>
                  <div style={{ fontSize: '1.125rem', fontWeight: 700, color: '#818cf8' }}>{topPost.analytics.impressions}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>Shares</div>
                  <div style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--accent-emerald)' }}>{topPost.analytics.shares}</div>
                </div>
              </div>
            </div>
          ) : (
            <p style={{ color: 'var(--text-muted)' }}>No posts available.</p>
          )}
        </div>
      </div>
    </div>
  );
};
