import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addPost } from '../store/slices/postsSlice';
import { selectAllPlatforms } from '../store/slices/platformsSlice';
import { setComposerModalOpen, addToast } from '../store/slices/uiSlice';
import { PlatformId, PostStatus } from '../types';
import {
  X,
  Send,
  Calendar,
  Image as ImageIcon,
  Tag,
  Eye,
  Sparkles,
  AlertTriangle,
  Clock,
  Check,
  BookOpen,
} from 'lucide-react';

interface Props {
  isModal?: boolean;
}

export const PostComposer: React.FC<Props> = ({ isModal = false }) => {
  const dispatch = useAppDispatch();
  const platforms = useAppSelector(selectAllPlatforms);

  const [content, setContent] = useState('');
  const [selectedPlatforms, setSelectedPlatforms] = useState<PlatformId[]>([
    'twitter',
    'linkedin',
  ]);
  const [mediaUrl, setMediaUrl] = useState('');
  const [tagInput, setTagInput] = useState('WebDev, React, Redux');
  const [scheduledFor, setScheduledFor] = useState('');
  const [activePreviewPlatform, setActivePreviewPlatform] = useState<PlatformId>('twitter');
  const [previewTabOpen, setPreviewTabOpen] = useState(false);

  const selectedPlatformObjects = platforms.filter((p) => selectedPlatforms.includes(p.id));
  const minCharLimit = Math.min(
    ...selectedPlatformObjects.map((p) => p.maxCharacters),
    3000
  );
  const remainingChars = minCharLimit - content.length;
  const isOverLimit = remainingChars < 0;

  const handlePlatformToggle = (id: PlatformId) => {
    if (selectedPlatforms.includes(id)) {
      if (selectedPlatforms.length > 1) {
        setSelectedPlatforms(selectedPlatforms.filter((p) => p !== id));
      }
    } else {
      setSelectedPlatforms([...selectedPlatforms, id]);
    }
  };

  const handleSavePost = async (status: PostStatus) => {
    if (!content.trim()) {
      dispatch(
        addToast({
          id: `toast-${Date.now()}`,
          title: 'Empty Content',
          message: 'Please write some text before saving or publishing.',
          type: 'warning',
          timestamp: new Date().toISOString(),
        })
      );
      return;
    }

    if (isOverLimit) {
      dispatch(
        addToast({
          id: `toast-${Date.now()}`,
          title: 'Character Limit Exceeded',
          message: `Your post exceeds the character limit for one of your selected platforms.`,
          type: 'error',
          timestamp: new Date().toISOString(),
        })
      );
      return;
    }

    const tagsArray = tagInput
      .split(',')
      .map((t) => t.trim().replace(/^#/, ''))
      .filter((t) => t.length > 0);

    const postPayload = {
      content,
      platforms: selectedPlatforms,
      status,
      scheduledFor: status === 'scheduled' ? scheduledFor : undefined,
      mediaUrl: mediaUrl.trim() || undefined,
      tags: tagsArray,
    };

    // Dispatch Redux Action to update postsSlice state
    dispatch(addPost(postPayload));

    dispatch(
      addToast({
        id: `toast-${Date.now()}`,
        title: `Post ${status === 'draft' ? 'Saved as Draft' : status === 'scheduled' ? 'Scheduled' : 'Created'}`,
        message: `Dispatched post payload into Redux store!`,
        type: 'success',
        timestamp: new Date().toISOString(),
      })
    );

    setContent('');
    setMediaUrl('');

    if (isModal) {
      dispatch(setComposerModalOpen(false));
    }
  };

  const contentForm = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Target Platforms Selection */}
      <div>
        <label
          style={{
            fontSize: '0.8125rem',
            fontWeight: 600,
            color: 'var(--text-muted)',
            display: 'block',
            marginBottom: 8,
          }}
        >
          SELECT BROADCAST PLATFORMS
        </label>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {platforms.map((p) => {
            const isSelected = selectedPlatforms.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handlePlatformToggle(p.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '7px 12px',
                  borderRadius: 'var(--radius-md)',
                  border: isSelected
                    ? '1px solid var(--primary)'
                    : '1px solid var(--border-color)',
                  background: isSelected ? 'var(--primary-light)' : '#ffffff',
                  color: isSelected ? 'var(--primary)' : 'var(--text-muted)',
                  fontSize: '0.875rem',
                  fontWeight: isSelected ? 600 : 400,
                  transition: 'all 0.15s ease',
                }}
              >
                <img
                  src={p.avatar}
                  alt={p.name}
                  style={{ width: 18, height: 18, borderRadius: '50%', objectFit: 'cover' }}
                />
                <span>{p.name}</span>
                {isSelected && <Check size={14} color="var(--primary)" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Editor Textarea */}
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 6,
          }}
        >
          <label style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-muted)' }}>
            POST CONTENT
          </label>

          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 600,
              color: isOverLimit ? 'var(--accent-rose)' : remainingChars < 30 ? 'var(--accent-amber)' : 'var(--text-dim)',
            }}
          >
            {remainingChars} chars left ({minCharLimit} max)
          </span>
        </div>

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your post content here... Redux Toolkit will capture this in the posts slice state."
          rows={4}
          style={{
            width: '100%',
            padding: 14,
            background: '#ffffff',
            border: isOverLimit
              ? '1px solid var(--accent-rose)'
              : '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            color: 'var(--text-main)',
            fontSize: '0.9375rem',
            lineHeight: 1.5,
            resize: 'vertical',
            outline: 'none',
          }}
        />

        {isOverLimit && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: '0.75rem',
              color: 'var(--accent-rose)',
              marginTop: 4,
            }}
          >
            <AlertTriangle size={14} />
            <span>Character limit exceeded for selected platform.</span>
          </div>
        )}
      </div>

      {/* Attachments & Options */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
        {/* Media URL */}
        <div>
          <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
            IMAGE URL (OPTIONAL)
          </label>
          <div style={{ position: 'relative' }}>
            <ImageIcon size={16} style={{ position: 'absolute', left: 10, top: 10, color: 'var(--text-dim)' }} />
            <input
              type="text"
              value={mediaUrl}
              onChange={(e) => setMediaUrl(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              style={{
                width: '100%',
                padding: '8px 12px 8px 34px',
                background: '#ffffff',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.8125rem',
              }}
            />
          </div>
        </div>

        {/* Tags */}
        <div>
          <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
            TAGS (COMMA SEPARATED)
          </label>
          <div style={{ position: 'relative' }}>
            <Tag size={16} style={{ position: 'absolute', left: 10, top: 10, color: 'var(--text-dim)' }} />
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              placeholder="WebDev, React, Redux"
              style={{
                width: '100%',
                padding: '8px 12px 8px 34px',
                background: '#ffffff',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.8125rem',
              }}
            />
          </div>
        </div>
      </div>

      {/* Schedule Picker */}
      <div>
        <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
          SCHEDULE PUBLISH DATE (OPTIONAL)
        </label>
        <div style={{ position: 'relative', maxWidth: 280 }}>
          <Calendar size={16} style={{ position: 'absolute', left: 10, top: 10, color: 'var(--text-dim)' }} />
          <input
            type="datetime-local"
            value={scheduledFor}
            onChange={(e) => setScheduledFor(e.target.value)}
            style={{
              width: '100%',
              padding: '8px 12px 8px 34px',
              background: '#ffffff',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.8125rem',
            }}
          />
        </div>
      </div>

      {/* Live Preview Switcher */}
      <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: 14 }}>
        <button
          type="button"
          onClick={() => setPreviewTabOpen(!previewTabOpen)}
          className="btn btn-secondary"
          style={{ width: '100%', justifyContent: 'center' }}
        >
          <Eye size={16} />
          <span>{previewTabOpen ? 'Hide Multi-Platform Live Preview' : 'Show Multi-Platform Live Preview'}</span>
        </button>

        {previewTabOpen && (
          <div
            style={{
              marginTop: 12,
              padding: 14,
              background: '#f8fafc',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
            }}
          >
            <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
              {selectedPlatformObjects.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActivePreviewPlatform(p.id)}
                  style={{
                    padding: '4px 10px',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.75rem',
                    background: activePreviewPlatform === p.id ? 'var(--primary)' : 'transparent',
                    color: activePreviewPlatform === p.id ? 'white' : 'var(--text-muted)',
                  }}
                >
                  {p.name}
                </button>
              ))}
            </div>

            {/* Simulated Live Card */}
            <div
              style={{
                background: '#ffffff',
                padding: 14,
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-color)',
                boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <img
                  src={platforms.find((p) => p.id === activePreviewPlatform)?.avatar}
                  alt="avatar"
                  style={{ width: 28, height: 28, borderRadius: '50%' }}
                />
                <div>
                  <div style={{ fontSize: '0.8125rem', fontWeight: 700 }}>
                    {platforms.find((p) => p.id === activePreviewPlatform)?.name}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>
                    {platforms.find((p) => p.id === activePreviewPlatform)?.handle} • Preview
                  </div>
                </div>
              </div>

              <p style={{ fontSize: '0.875rem', whiteSpace: 'pre-wrap', marginBottom: mediaUrl ? 10 : 0 }}>
                {content || 'Your post preview text will show here...'}
              </p>

              {mediaUrl && (
                <img
                  src={mediaUrl}
                  alt="preview"
                  style={{ width: '100%', maxHeight: 180, objectFit: 'cover', borderRadius: 'var(--radius-sm)' }}
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              )}
            </div>
          </div>
        )}
      </div>

      {/* Action Footer Buttons */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          gap: 10,
          borderTop: '1px solid var(--border-color)',
          paddingTop: 14,
        }}
      >
        <button
          type="button"
          onClick={() => handleSavePost('draft')}
          className="btn btn-secondary"
        >
          Save Draft
        </button>

        {scheduledFor && (
          <button
            type="button"
            onClick={() => handleSavePost('scheduled')}
            className="btn btn-secondary"
            style={{ borderColor: 'var(--accent-amber)', color: '#b45309' }}
          >
            <Clock size={16} />
            <span>Schedule Post</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => handleSavePost('published')}
          className="btn btn-primary"
        >
          <Send size={16} />
          <span>Publish Post</span>
        </button>
      </div>
    </div>
  );

  if (isModal) {
    return (
      <div className="modal-overlay">
        <div className="modal-content">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 16,
            }}
          >
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Sparkles size={18} color="var(--primary)" />
              <span>Create New Post Broadcast</span>
            </h2>
            <button
              onClick={() => dispatch(setComposerModalOpen(false))}
              className="btn-icon-only"
            >
              <X size={18} />
            </button>
          </div>

          {contentForm}
        </div>
      </div>
    );
  }

  return (
    <div className="card" style={{ maxWidth: 760, margin: '0 auto' }}>
      <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
        <Sparkles size={18} color="var(--primary)" />
        <span>Create Post Broadcast</span>
      </h2>
      {contentForm}
    </div>
  );
};
