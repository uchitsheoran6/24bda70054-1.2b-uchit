import React from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  selectFilteredPosts,
  deletePost,
  toggleLike,
  publishPostAsync,
} from '../store/slices/postsSlice';
import {
  selectSearchQuery,
  setSearchQuery,
  selectStatusFilter,
  setStatusFilter,
  selectPlatformFilter,
  setPlatformFilter,
  setComposerModalOpen,
} from '../store/slices/uiSlice';
import { selectAllPlatforms } from '../store/slices/platformsSlice';
import { PostStatus, PlatformId } from '../types';
import {
  Search,
  Filter,
  Trash2,
  Heart,
  Eye,
  Share2,
  Send,
  Plus,
  Calendar,
  Clock,
  Sparkles,
  RefreshCcw,
} from 'lucide-react';

export const PostsList: React.FC = () => {
  const dispatch = useAppDispatch();
  const filteredPosts = useAppSelector(selectFilteredPosts);
  const searchQuery = useAppSelector(selectSearchQuery);
  const statusFilter = useAppSelector(selectStatusFilter);
  const platformFilter = useAppSelector(selectPlatformFilter);
  const platforms = useAppSelector(selectAllPlatforms);
  const publishingIds = useAppSelector((state) => state.posts.publishingIds);

  const statusOptions: { id: PostStatus | 'all'; label: string }[] = [
    { id: 'all', label: 'All Statuses' },
    { id: 'published', label: 'Published' },
    { id: 'scheduled', label: 'Scheduled' },
    { id: 'draft', label: 'Drafts' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Filter and Search Bar */}
      <div className="filter-bar">
        <div className="search-input-wrapper">
          <Search size={18} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            placeholder="Search post content, tags, or authors in Redux store..."
            className="search-input"
          />
        </div>

        <div className="filter-group">
          {/* Status Select */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Filter size={16} color="var(--text-muted)" />
            <select
              value={statusFilter}
              onChange={(e) => dispatch(setStatusFilter(e.target.value as PostStatus | 'all'))}
              className="select-input"
            >
              {statusOptions.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Platform Select */}
          <select
            value={platformFilter}
            onChange={(e) => dispatch(setPlatformFilter(e.target.value as PlatformId | 'all'))}
            className="select-input"
          >
            <option value="all">All Target Platforms</option>
            {platforms.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          <button
            onClick={() => dispatch(setComposerModalOpen(true))}
            className="btn btn-primary"
            style={{ padding: '8px 14px', fontSize: '0.8125rem' }}
          >
            <Plus size={16} />
            <span>New Post</span>
          </button>
        </div>
      </div>

      {/* Posts List Grid */}
      {filteredPosts.length === 0 ? (
        <div
          className="card"
          style={{
            textAlign: 'center',
            padding: '60px 20px',
            color: 'var(--text-muted)',
          }}
        >
          <Sparkles size={40} color="var(--text-dim)" style={{ marginBottom: 12 }} />
          <h3 style={{ fontSize: '1.125rem', color: 'var(--text-main)', marginBottom: 6 }}>
            No posts found in Redux store matching criteria
          </h3>
          <p style={{ fontSize: '0.875rem', marginBottom: 16 }}>
            Try clearing filters or search query, or create a new post broadcast.
          </p>
          <button
            onClick={() => {
              dispatch(setSearchQuery(''));
              dispatch(setStatusFilter('all'));
              dispatch(setPlatformFilter('all'));
            }}
            className="btn btn-secondary"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: 20 }}>
          {filteredPosts.map((post) => {
            const isPublishing = publishingIds.includes(post.id);

            return (
              <div key={post.id} className="card card-hover" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
                <div>
                  {/* Card Top Row */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <img
                        src={post.author.avatar}
                        alt={post.author.name}
                        style={{ width: 28, height: 28, borderRadius: '50%' }}
                      />
                      <span style={{ fontSize: '0.8125rem', fontWeight: 600 }}>{post.author.name}</span>
                    </div>

                    <span className={`badge badge-${post.status}`}>
                      {isPublishing ? 'Publishing...' : post.status}
                    </span>
                  </div>

                  {/* Platforms list */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
                    {post.platforms.map((pId) => {
                      const platform = platforms.find((p) => p.id === pId);
                      return (
                        <span
                          key={pId}
                          style={{
                            fontSize: '0.7rem',
                            background: 'rgba(255, 255, 255, 0.06)',
                            padding: '3px 8px',
                            borderRadius: 'var(--radius-sm)',
                            color: 'var(--text-muted)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 4,
                          }}
                        >
                          <Share2 size={10} />
                          {platform?.name || pId}
                        </span>
                      );
                    })}
                  </div>

                  {/* Post Content */}
                  <p style={{ fontSize: '0.9375rem', lineHeight: 1.5, marginBottom: 14, whiteSpace: 'pre-wrap' }}>
                    {post.content}
                  </p>

                  {/* Media Thumbnail */}
                  {post.mediaUrl && (
                    <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', maxHeight: 180, marginBottom: 14 }}>
                      <img
                        src={post.mediaUrl}
                        alt="Media attachment"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    </div>
                  )}

                  {/* Tags */}
                  {post.tags.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          style={{
                            fontSize: '0.75rem',
                            color: '#818cf8',
                            background: 'rgba(99, 102, 241, 0.1)',
                            padding: '2px 8px',
                            borderRadius: '999px',
                          }}
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer Controls & Stats */}
                <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                    <span>
                      {post.publishedAt
                        ? `Published: ${new Date(post.publishedAt).toLocaleTimeString()}`
                        : post.scheduledFor
                        ? `Scheduled: ${new Date(post.scheduledFor).toLocaleString()}`
                        : `Created: ${new Date(post.createdAt).toLocaleDateString()}`}
                    </span>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <button
                        onClick={() => dispatch(toggleLike(post.id))}
                        style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--accent-rose)', cursor: 'pointer' }}
                        title="Increment Redux likes counter"
                      >
                        <Heart size={14} fill={post.analytics.likes > 0 ? 'var(--accent-rose)' : 'none'} />
                        <span>{post.analytics.likes}</span>
                      </button>

                      <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Eye size={14} />
                        <span>{post.analytics.impressions}</span>
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    {post.status !== 'published' ? (
                      <button
                        onClick={() => dispatch(publishPostAsync(post.id))}
                        disabled={isPublishing}
                        className="btn btn-primary"
                        style={{ padding: '6px 12px', fontSize: '0.75rem', flex: 1, justifyContent: 'center' }}
                      >
                        {isPublishing ? (
                          <>
                            <RefreshCcw size={12} className="spin" />
                            <span>Publishing via Async Thunk...</span>
                          </>
                        ) : (
                          <>
                            <Send size={12} />
                            <span>Publish Now (Thunk)</span>
                          </>
                        )}
                      </button>
                    ) : (
                      <span style={{ fontSize: '0.75rem', color: 'var(--accent-emerald)', fontWeight: 600 }}>
                        ✓ Broadcast Active
                      </span>
                    )}

                    <button
                      onClick={() => dispatch(deletePost(post.id))}
                      className="btn-icon-only"
                      title="Delete post from Redux store"
                      style={{ color: 'var(--accent-rose)' }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
