import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ToastNotification, ActionLogItem, PlatformId, PostStatus } from '../../types';
import { RootState } from '../store';

export type ActiveTab = 'dashboard' | 'posts' | 'composer' | 'platforms' | 'analytics' | 'inspector';

export interface UiState {
  activeTab: ActiveTab;
  searchQuery: string;
  statusFilter: PostStatus | 'all';
  platformFilter: PlatformId | 'all';
  isInspectorOpen: boolean;
  toasts: ToastNotification[];
  actionLog: ActionLogItem[];
  composerModalOpen: boolean;
}

const initialState: UiState = {
  activeTab: 'dashboard',
  searchQuery: '',
  statusFilter: 'all',
  platformFilter: 'all',
  isInspectorOpen: false,
  toasts: [],
  actionLog: [
    {
      id: 'log-1',
      actionType: 'store/initialized',
      timestamp: new Date().toISOString(),
      payload: { system: 'Redux Toolkit Store Initialized' },
    },
  ],
  composerModalOpen: false,
};

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setActiveTab: (state, action: PayloadAction<ActiveTab>) => {
      state.activeTab = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setStatusFilter: (state, action: PayloadAction<PostStatus | 'all'>) => {
      state.statusFilter = action.payload;
    },
    setPlatformFilter: (state, action: PayloadAction<PlatformId | 'all'>) => {
      state.platformFilter = action.payload;
    },
    toggleInspector: (state) => {
      state.isInspectorOpen = !state.isInspectorOpen;
    },
    setInspectorOpen: (state, action: PayloadAction<boolean>) => {
      state.isInspectorOpen = action.payload;
    },
    setComposerModalOpen: (state, action: PayloadAction<boolean>) => {
      state.composerModalOpen = action.payload;
    },
    addToast: (state, action: PayloadAction<ToastNotification>) => {
      state.toasts.unshift(action.payload);
      if (state.toasts.length > 5) {
        state.toasts.pop();
      }
    },
    removeToast: (state, action: PayloadAction<string>) => {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },
    logAction: (
      state,
      action: PayloadAction<{ actionType: string; payload?: any }>
    ) => {
      state.actionLog.unshift({
        id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        actionType: action.payload.actionType,
        timestamp: new Date().toISOString(),
        payload: action.payload.payload,
      });
      if (state.actionLog.length > 30) {
        state.actionLog.pop();
      }
    },
    clearActionLog: (state) => {
      state.actionLog = [];
    },
  },
});

export const {
  setActiveTab,
  setSearchQuery,
  setStatusFilter,
  setPlatformFilter,
  toggleInspector,
  setInspectorOpen,
  setComposerModalOpen,
  addToast,
  removeToast,
  logAction,
  clearActionLog,
} = uiSlice.actions;

// Selectors
export const selectActiveTab = (state: RootState) => state.ui.activeTab;
export const selectSearchQuery = (state: RootState) => state.ui.searchQuery;
export const selectStatusFilter = (state: RootState) => state.ui.statusFilter;
export const selectPlatformFilter = (state: RootState) => state.ui.platformFilter;
export const selectIsInspectorOpen = (state: RootState) => state.ui.isInspectorOpen;
export const selectToasts = (state: RootState) => state.ui.toasts;
export const selectActionLog = (state: RootState) => state.ui.actionLog;
export const selectComposerModalOpen = (state: RootState) => state.ui.composerModalOpen;

export default uiSlice.reducer;
