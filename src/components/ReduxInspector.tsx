import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  selectIsInspectorOpen,
  toggleInspector,
  selectActionLog,
  clearActionLog,
} from '../store/slices/uiSlice';
import { Terminal, X, Trash2, Database, Activity, Code, Copy, Check } from 'lucide-react';

export const ReduxInspector: React.FC = () => {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector(selectIsInspectorOpen);
  const actionLog = useAppSelector(selectActionLog);
  const fullState = useAppSelector((state) => state);

  const [activeView, setActiveView] = useState<'state' | 'actions'>('state');
  const [activeSlice, setActiveSlice] = useState<'all' | 'posts' | 'platforms' | 'ui'>('all');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const displayState =
    activeSlice === 'all'
      ? fullState
      : activeSlice === 'posts'
      ? fullState.posts
      : activeSlice === 'platforms'
      ? fullState.platforms
      : fullState.ui;

  const handleCopyState = () => {
    navigator.clipboard.writeText(JSON.stringify(displayState, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`inspector-drawer ${isOpen ? 'open' : 'closed'}`}>
      {/* Drawer Header */}
      <div className="inspector-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              padding: 6,
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(168, 85, 247, 0.2)',
              color: '#c084fc',
            }}
          >
            <Terminal size={18} />
          </div>
          <div>
            <h3 style={{ fontSize: '0.9375rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
              Redux Toolkit Inspector
            </h3>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
              Live Store Slices & Middleware Action Logger
            </p>
          </div>
        </div>

        <button
          onClick={() => dispatch(toggleInspector())}
          className="btn-icon-only"
          style={{ padding: 6 }}
        >
          <X size={18} />
        </button>
      </div>

      {/* Tab Controls */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 18px',
          borderBottom: '1px solid var(--border-color)',
          background: 'rgba(0,0,0,0.3)',
        }}
      >
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            onClick={() => setActiveView('state')}
            style={{
              padding: '6px 12px',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.75rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              background: activeView === 'state' ? 'var(--primary)' : 'transparent',
              color: activeView === 'state' ? 'white' : 'var(--text-muted)',
            }}
          >
            <Database size={14} />
            <span>State Tree</span>
          </button>

          <button
            onClick={() => setActiveView('actions')}
            style={{
              padding: '6px 12px',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.75rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              background: activeView === 'actions' ? 'var(--primary)' : 'transparent',
              color: activeView === 'actions' ? 'white' : 'var(--text-muted)',
            }}
          >
            <Activity size={14} />
            <span>Action History ({actionLog.length})</span>
          </button>
        </div>

        {activeView === 'state' ? (
          <button
            onClick={handleCopyState}
            style={{
              fontSize: '0.75rem',
              color: copied ? 'var(--accent-emerald)' : 'var(--text-muted)',
              display: 'flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            <span>{copied ? 'Copied' : 'Copy JSON'}</span>
          </button>
        ) : (
          <button
            onClick={() => dispatch(clearActionLog())}
            style={{
              fontSize: '0.75rem',
              color: 'var(--accent-rose)',
              display: 'flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <Trash2 size={12} />
            <span>Clear Log</span>
          </button>
        )}
      </div>

      {/* Drawer Body */}
      <div className="inspector-body">
        {activeView === 'state' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Slice Filters */}
            <div style={{ display: 'flex', gap: 6 }}>
              {(['all', 'posts', 'platforms', 'ui'] as const).map((slice) => (
                <button
                  key={slice}
                  onClick={() => setActiveSlice(slice)}
                  style={{
                    padding: '4px 10px',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.75rem',
                    background: activeSlice === slice ? 'rgba(255,255,255,0.1)' : 'transparent',
                    border: '1px solid var(--border-color)',
                    color: activeSlice === slice ? 'white' : 'var(--text-muted)',
                    textTransform: 'capitalize',
                  }}
                >
                  {slice}
                </button>
              ))}
            </div>

            <pre className="json-tree">
              {JSON.stringify(displayState, null, 2)}
            </pre>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {actionLog.length === 0 ? (
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-dim)', textAlign: 'center', padding: 20 }}>
                No dispatches recorded yet. Interact with the application to see Redux actions logged live!
              </p>
            ) : (
              actionLog.map((log) => (
                <div
                  key={log.id}
                  style={{
                    padding: 12,
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(0,0,0,0.4)',
                    border: '1px solid var(--border-color)',
                    fontSize: '0.8125rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontWeight: 700, color: '#c084fc', fontFamily: 'monospace' }}>
                      {log.actionType}
                    </span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>
                      {new Date(log.timestamp).toLocaleTimeString()}
                    </span>
                  </div>

                  {log.payload !== undefined && (
                    <div style={{ marginTop: 6, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      <pre style={{ margin: 0, fontFamily: 'monospace', opacity: 0.8, whiteSpace: 'pre-wrap', maxHeight: 80, overflowY: 'auto' }}>
                        {JSON.stringify(log.payload, null, 2)}
                      </pre>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};
