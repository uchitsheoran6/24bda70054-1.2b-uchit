import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { Platform, PlatformId } from '../../types';
import { RootState } from '../store';

export interface PlatformsState {
  platforms: Platform[];
  isSyncing: boolean;
  lastGlobalSync: string | null;
}

const initialPlatforms: Platform[] = [
  {
    id: 'twitter',
    name: 'X (Twitter)',
    handle: '@tech_nexus',
    avatar: 'https://images.unsplash.com/photo-1611605698335-8b1569810432?w=120&auto=format&fit=crop&q=80',
    connected: true,
    maxCharacters: 280,
    supportsImages: true,
    followersCount: 42800,
    engagementRate: 4.2,
    apiStatus: 'healthy',
    lastSyncedAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'TechNexus Inc.',
    avatar: 'https://images.unsplash.com/photo-1611944212129-29977ae1398c?w=120&auto=format&fit=crop&q=80',
    connected: true,
    maxCharacters: 3000,
    supportsImages: true,
    followersCount: 89400,
    engagementRate: 6.8,
    apiStatus: 'healthy',
    lastSyncedAt: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@technexus.official',
    avatar: 'https://images.unsplash.com/photo-1611262588024-d12430b98920?w=120&auto=format&fit=crop&q=80',
    connected: true,
    maxCharacters: 2200,
    supportsImages: true,
    followersCount: 125000,
    engagementRate: 8.4,
    apiStatus: 'healthy',
    lastSyncedAt: new Date(Date.now() - 1800000).toISOString(),
  },
  {
    id: 'facebook',
    name: 'Facebook Page',
    handle: 'TechNexus HQ',
    avatar: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=120&auto=format&fit=crop&q=80',
    connected: false,
    maxCharacters: 63206,
    supportsImages: true,
    followersCount: 15300,
    engagementRate: 2.1,
    apiStatus: 'disconnected',
    lastSyncedAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'youtube',
    name: 'YouTube Community',
    handle: 'TechNexus Media',
    avatar: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=120&auto=format&fit=crop&q=80',
    connected: true,
    maxCharacters: 5000,
    supportsImages: true,
    followersCount: 230000,
    engagementRate: 11.5,
    apiStatus: 'healthy',
    lastSyncedAt: new Date(Date.now() - 4000000).toISOString(),
  },
];

const initialState: PlatformsState = {
  platforms: initialPlatforms,
  isSyncing: false,
  lastGlobalSync: new Date().toISOString(),
};

// Async Thunk for simulated Platform API Syncing
export const syncAllPlatformsAsync = createAsyncThunk(
  'platforms/syncAll',
  async (_, { dispatch }) => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    return new Date().toISOString();
  }
);

export const platformsSlice = createSlice({
  name: 'platforms',
  initialState,
  reducers: {
    togglePlatformConnection: (state, action: PayloadAction<PlatformId>) => {
      const platform = state.platforms.find((p) => p.id === action.payload);
      if (platform) {
        platform.connected = !platform.connected;
        platform.apiStatus = platform.connected ? 'healthy' : 'disconnected';
        platform.lastSyncedAt = new Date().toISOString();
      }
    },
    updatePlatformHandle: (
      state,
      action: PayloadAction<{ id: PlatformId; handle: string }>
    ) => {
      const platform = state.platforms.find((p) => p.id === action.payload.id);
      if (platform) {
        platform.handle = action.payload.handle;
      }
    },
    syncPlatformMetrics: (state, action: PayloadAction<PlatformId>) => {
      const platform = state.platforms.find((p) => p.id === action.payload);
      if (platform && platform.connected) {
        // Increment metrics to reflect sync update
        platform.followersCount += Math.floor(Math.random() * 50) + 5;
        platform.engagementRate = +(platform.engagementRate + (Math.random() * 0.4 - 0.2)).toFixed(1);
        platform.lastSyncedAt = new Date().toISOString();
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(syncAllPlatformsAsync.pending, (state) => {
        state.isSyncing = true;
      })
      .addCase(syncAllPlatformsAsync.fulfilled, (state, action) => {
        state.isSyncing = false;
        state.lastGlobalSync = action.payload;
        state.platforms.forEach((platform) => {
          if (platform.connected) {
            platform.followersCount += Math.floor(Math.random() * 120) + 10;
            platform.lastSyncedAt = action.payload;
          }
        });
      })
      .addCase(syncAllPlatformsAsync.rejected, (state) => {
        state.isSyncing = false;
      });
  },
});

export const {
  togglePlatformConnection,
  updatePlatformHandle,
  syncPlatformMetrics,
} = platformsSlice.actions;

// Selectors
export const selectAllPlatforms = (state: RootState) => state.platforms.platforms;
export const selectConnectedPlatforms = (state: RootState) =>
  state.platforms.platforms.filter((p) => p.connected);
export const selectPlatformById = (state: RootState, id: PlatformId) =>
  state.platforms.platforms.find((p) => p.id === id);
export const selectPlatformsSyncState = (state: RootState) => ({
  isSyncing: state.platforms.isSyncing,
  lastGlobalSync: state.platforms.lastGlobalSync,
});

export default platformsSlice.reducer;
