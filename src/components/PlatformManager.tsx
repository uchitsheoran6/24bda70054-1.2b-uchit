import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  selectAllPlatforms,
  togglePlatformConnection,
  updatePlatformHandle,
  syncPlatformMetrics,
  syncAllPlatformsAsync,
  selectPlatformsSyncState,
} from '../store/slices/platformsSlice';
import { PlatformId } from '../types';
import {
  Share2,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Edit2,
  Check,
  Radio,
  Sliders,
  Users,
  TrendingUp,
  ShieldCheck,
} from 'lucide-react';

export const PlatformManager: React.FC = () => {
  const dispatch = useAppDispatch();
  const platforms = useAppSelector(selectAllPlatforms);
  const { isSyncing, lastGlobalSync } = useAppSelector(selectPlatformsSyncState);

  const [editingId, setEditingId] = useState<PlatformId | null>(null);
  const [handleInput, setHandleInput] = useState('');

  const handleStartEdit = (id: PlatformId, currentHandle: string) => {
    setEditingId(id);
    setHandleInput(currentHandle);
  };

  const handleSaveEdit = (id: PlatformId) => {
    if (handleInput.trim()) {
      dispatch(updatePlatformHandle({ id, handle: handleInput.trim() }));
    }
    setEditingId(null);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Header Banner */}
      <div
        className="card"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
          background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.12), rgba(99, 102, 241, 0.08))',
          borderColor: 'rgba(6, 182, 212, 0.25)',
        }}
      >
        <div>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 10 }}>
            <Share2 size={24} color="var(--accent-cyan)" />
            <span>Platform Integration State</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: 4 }}>
            Manage target accounts, API authorization status, character constraints, and metrics stored in Redux `platformsSlice`.
          </p>
        </div>

        <button
          onClick={() => dispatch(syncAllPlatformsAsync())}
          disabled={isSyncing}
          className="btn btn-primary"
        >
          <RefreshCw size={16} className={isSyncing ? 'spin' : ''} />
          <span>{isSyncing ? 'Syncing Platforms...' : 'Sync All Metrics'}</span>
        </button>
      </div>

      {/* Platforms Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 20 }}>
        {platforms.map((platform) => (
          <div
            key={platform.id}
            className="card card-hover"
            style={{
              borderColor: platform.connected ? 'rgba(99, 102, 241, 0.25)' : 'var(--border-color)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 16,
            }}
          >
            <div>
              {/* Card Header */}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <img
                    src={platform.avatar}
                    alt={platform.name}
                    style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{platform.name}</h3>

                    {editingId === platform.id ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
                        <input
                          type="text"
                          value={handleInput}
                          onChange={(e) => setHandleInput(e.target.value)}
                          style={{
                            padding: '2px 8px',
                            background: 'rgba(0,0,0,0.4)',
                            border: '1px solid var(--primary)',
                            borderRadius: '4px',
                            fontSize: '0.75rem',
                            width: 130,
                          }}
                        />
                        <button onClick={() => handleSaveEdit(platform.id)} style={{ color: 'var(--accent-emerald)' }}>
                          <Check size={14} />
                        </button>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                        <span>{platform.handle}</span>
                        <button onClick={() => handleStartEdit(platform.id, platform.handle)} style={{ color: 'var(--text-dim)' }}>
                          <Edit2 size={12} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => dispatch(togglePlatformConnection(platform.id))}
                  className={`badge ${platform.connected ? 'badge-published' : 'badge-draft'}`}
                  style={{ cursor: 'pointer' }}
                >
                  {platform.connected ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                  <span>{platform.connected ? 'Connected' : 'Disconnected'}</span>
                </button>
              </div>

              {/* Platform Metrics */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 10,
                  padding: 12,
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(0, 0, 0, 0.25)',
                  marginBottom: 14,
                }}
              >
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Users size={12} /> Followers
                  </div>
                  <div style={{ fontSize: '1rem', fontWeight: 700, marginTop: 2 }}>
                    {platform.followersCount.toLocaleString()}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <TrendingUp size={12} /> Engagement Rate
                  </div>
                  <div style={{ fontSize: '1rem', fontWeight: 700, marginTop: 2, color: 'var(--accent-cyan)' }}>
                    {platform.engagementRate}%
                  </div>
                </div>
              </div>

              {/* Specs & Rules */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Max Character Limit:</span>
                  <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{platform.maxCharacters.toLocaleString()}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>API Health Status:</span>
                  <span style={{ color: platform.apiStatus === 'healthy' ? 'var(--accent-emerald)' : 'var(--accent-rose)', fontWeight: 600 }}>
                    ● {platform.apiStatus}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>
                Synced: {new Date(platform.lastSyncedAt).toLocaleTimeString()}
              </span>

              <button
                onClick={() => dispatch(syncPlatformMetrics(platform.id))}
                disabled={!platform.connected}
                className="btn btn-secondary"
                style={{ padding: '6px 12px', fontSize: '0.75rem', opacity: platform.connected ? 1 : 0.4 }}
              >
                <RefreshCw size={12} />
                <span>Sync Metrics</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
