import React from 'react';
import { useAppSelector } from './store/hooks';
import { selectActiveTab, selectComposerModalOpen } from './store/slices/uiSlice';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { PostsList } from './components/PostsList';
import { PlatformManager } from './components/PlatformManager';
import { AnalyticsView } from './components/AnalyticsView';
import { PostComposer } from './components/PostComposer';
import { ReduxInspector } from './components/ReduxInspector';
import { ToastContainer } from './components/ToastContainer';

export const App: React.FC = () => {
  const activeTab = useAppSelector(selectActiveTab);
  const isComposerOpen = useAppSelector(selectComposerModalOpen);

  return (
    <div className="app-container">
      <Header />

      <main className="main-content">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'posts' && <PostsList />}
        {activeTab === 'platforms' && <PlatformManager />}
        {activeTab === 'analytics' && <AnalyticsView />}
        {activeTab === 'composer' && <PostComposer />}
      </main>

      {/* Modal Composer */}
      {isComposerOpen && <PostComposer isModal={true} />}

      {/* Redux State Visual Inspector Drawer */}
      <ReduxInspector />

      {/* Notification Stack */}
      <ToastContainer />
    </div>
  );
};

export default App;
