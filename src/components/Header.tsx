import React from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  selectActiveTab,
  setActiveTab,
  selectIsInspectorOpen,
  toggleInspector,
  selectActionLog,
  setComposerModalOpen,
} from '../store/slices/uiSlice';
import { selectConnectedPlatforms } from '../store/slices/platformsSlice';
import { ActiveTab } from '../store/slices/uiSlice';
import {
  LayoutDashboard,
  FileText,
  Share2,
  BarChart3,
  Terminal,
  PlusCircle,
  Radio,
  Layers,
} from 'lucide-react';

export const Header: React.FC = () => {
  const dispatch = useAppDispatch();
  const activeTab = useAppSelector(selectActiveTab);
  const isInspectorOpen = useAppSelector(selectIsInspectorOpen);
  const connectedPlatforms = useAppSelector(selectConnectedPlatforms);
  const actionLog = useAppSelector(selectActionLog);

  const tabs: { id: ActiveTab; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={17} /> },
    { id: 'posts', label: 'Posts & Feed', icon: <FileText size={17} /> },
    { id: 'platforms', label: 'Platforms', icon: <Share2 size={17} /> },
    { id: 'analytics', label: 'Analytics', icon: <BarChart3 size={17} /> },
  ];

  return (
    <header className="navbar">
      {/* Brand */}
      <div className="brand">
        <div className="brand-icon">
          <Layers size={18} />
        </div>
        <div>
          <span style={{ color: 'var(--text-main)', fontWeight: 800 }}>SocialSync</span>
          <span style={{ fontSize: '0.725rem', display: 'block', color: 'var(--text-muted)', fontWeight: 400 }}>
            Redux Toolkit State Manager
          </span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <nav className="nav-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => dispatch(setActiveTab(tab.id))}
            className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </nav>

      {/* Actions */}
      <div className="header-actions">
        {/* Connected Platforms Pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: '0.8125rem',
            color: 'var(--text-muted)',
            background: '#f1f5f9',
            padding: '5px 12px',
            borderRadius: '999px',
            border: '1px solid var(--border-color)',
          }}
        >
          <Radio size={14} color="var(--accent-emerald)" />
          <span>{connectedPlatforms.length} Connected</span>
        </div>

        {/* Create Post Button */}
        <button
          onClick={() => dispatch(setComposerModalOpen(true))}
          className="btn btn-primary"
        >
          <PlusCircle size={16} />
          <span>New Post</span>
        </button>

        {/* Redux State Inspector Toggle Button */}
        <button
          onClick={() => dispatch(toggleInspector())}
          className="redux-pill-btn"
          title="Toggle Redux State Inspector"
          style={{
            borderColor: isInspectorOpen ? 'var(--accent-purple)' : undefined,
            background: isInspectorOpen ? '#e9d5ff' : undefined,
          }}
        >
          <Terminal size={15} />
          <span>Redux Inspector</span>
          <span
            style={{
              background: 'rgba(126, 34, 206, 0.15)',
              padding: '2px 6px',
              borderRadius: '999px',
              fontSize: '0.75rem',
            }}
          >
            {actionLog.length}
          </span>
        </button>
      </div>
    </header>
  );
};
