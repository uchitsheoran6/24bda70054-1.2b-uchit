import { createSlice, PayloadAction, createAsyncThunk, createSelector } from '@reduxjs/toolkit';
import { Post, PostStatus, PlatformId } from '../../types';
import { RootState } from '../store';
import { addToast } from './uiSlice';

export interface PostsState {
  posts: Post[];
  loading: boolean;
  error: string | null;
  publishingIds: string[];
}

const initialPosts: Post[] = [
  {
    id: 'post-101',
    content: '🚀 Excited to announce our next-generation Cloud AI Integration Hub! Seamless state management with Redux Toolkit across web, mobile, and edge devices. #WebDev #React #Redux',
    platforms: ['twitter', 'linkedin'],
    status: 'published',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    publishedAt: new Date(Date.now() - 86400000).toISOString(),
    mediaUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
    tags: ['WebDev', 'React', 'Redux'],
    analytics: {
      impressions: 24500,
      likes: 1420,
      shares: 310,
      comments: 88,
      clicks: 1250,
    },
    author: {
      name: 'Alex Vance',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    },
  },
  {
    id: 'post-102',
    content: '📊 Data Insights: 78% of modern frontend teams prefer Redux Toolkit for complex multi-platform state sync. Here are top 5 architectural patterns to boost performance.',
    platforms: ['linkedin', 'twitter', 'facebook'],
    status: 'scheduled',
    createdAt: new Date(Date.now() - 43200000).toISOString(),
    scheduledFor: new Date(Date.now() + 86400000 * 2).toISOString(),
    mediaUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
    tags: ['TechTrends', 'Architecture', 'Redux'],
    analytics: {
      impressions: 0,
      likes: 0,
      shares: 0,
      comments: 0,
      clicks: 0,
    },
    author: {
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80',
    },
  },
  {
    id: 'post-103',
    content: '🎨 Draft Post: Sneak peek into our new Dark Glassmorphic Dashboard Design System built with CSS Variables and interactive state listeners.',
    platforms: ['instagram', 'youtube'],
    status: 'draft',
    createdAt: new Date(Date.now() - 14400000).toISOString(),
    mediaUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80',
    tags: ['UIDesign', 'Frontend', 'CSS'],
    analytics: {
      impressions: 0,
      likes: 0,
      shares: 0,
      comments: 0,
      clicks: 0,
    },
    author: {
      name: 'Elena Rostova',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
    },
  },
  {
    id: 'post-104',
    content: '🔥 High Performance Tip: Use createSelector for memoized Redux state derivations to prevent unnecessary React re-renders in heavy dashboards.',
    platforms: ['twitter', 'youtube'],
    status: 'published',
    createdAt: new Date(Date.now() - 86400000 * 4).toISOString(),
    publishedAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    mediaUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
    tags: ['Optimization', 'ReduxToolkit'],
    analytics: {
      impressions: 48900,
      likes: 3820,
      shares: 940,
      comments: 172,
      clicks: 3410,
    },
    author: {
      name: 'Alex Vance',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    },
  },
];

const initialState: PostsState = {
  posts: initialPosts,
  loading: false,
  error: null,
  publishingIds: [],
};

// Async Thunk for simulated Multi-Platform Publish Action
export const publishPostAsync = createAsyncThunk(
  'posts/publishAsync',
  async (postId: string, { dispatch, rejectWithValue }) => {
    try {
      // Simulate network request delay for publishing across platforms
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const publishedTime = new Date().toISOString();

      dispatch(
        addToast({
          id: `toast-${Date.now()}`,
          title: 'Post Published Successfully',
          message: `Post ${postId} was pushed to connected target platforms!`,
          type: 'success',
          timestamp: publishedTime,
        })
      );

      return { postId, publishedAt: publishedTime };
    } catch (err) {
      dispatch(
        addToast({
          id: `toast-${Date.now()}`,
          title: 'Publishing Failed',
          message: 'Failed to broadcast post to platforms.',
          type: 'error',
          timestamp: new Date().toISOString(),
        })
      );
      return rejectWithValue('Failed to publish post');
    }
  }
);

// Async Thunk for Simulated API Refresh
export const fetchPostsAsync = createAsyncThunk(
  'posts/fetchPosts',
  async () => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return initialPosts;
  }
);

export const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    addPost: (
      state,
      action: PayloadAction<{
        content: string;
        platforms: PlatformId[];
        status: PostStatus;
        scheduledFor?: string;
        mediaUrl?: string;
        tags: string[];
      }>
    ) => {
      const newPost: Post = {
        id: `post-${Date.now()}`,
        content: action.payload.content,
        platforms: action.payload.platforms,
        status: action.payload.status,
        createdAt: new Date().toISOString(),
        scheduledFor: action.payload.scheduledFor,
        publishedAt: action.payload.status === 'published' ? new Date().toISOString() : undefined,
        mediaUrl: action.payload.mediaUrl || undefined,
        tags: action.payload.tags,
        analytics: {
          impressions: action.payload.status === 'published' ? 120 : 0,
          likes: action.payload.status === 'published' ? 14 : 0,
          shares: 0,
          comments: 0,
          clicks: 0,
        },
        author: {
          name: 'Alex Vance',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
        },
      };
      state.posts.unshift(newPost);
    },
    updatePost: (
      state,
      action: PayloadAction<{
        id: string;
        content: string;
        platforms: PlatformId[];
        scheduledFor?: string;
        mediaUrl?: string;
        tags: string[];
      }>
    ) => {
      const post = state.posts.find((p) => p.id === action.payload.id);
      if (post) {
        post.content = action.payload.content;
        post.platforms = action.payload.platforms;
        post.scheduledFor = action.payload.scheduledFor;
        post.mediaUrl = action.payload.mediaUrl;
        post.tags = action.payload.tags;
      }
    },
    deletePost: (state, action: PayloadAction<string>) => {
      state.posts = state.posts.filter((p) => p.id !== action.payload);
    },
    toggleLike: (state, action: PayloadAction<string>) => {
      const post = state.posts.find((p) => p.id === action.payload);
      if (post) {
        post.analytics.likes += 1;
        post.analytics.impressions += 3;
      }
    },
    updatePostStatus: (
      state,
      action: PayloadAction<{ id: string; status: PostStatus }>
    ) => {
      const post = state.posts.find((p) => p.id === action.payload.id);
      if (post) {
        post.status = action.payload.status;
        if (action.payload.status === 'published' && !post.publishedAt) {
          post.publishedAt = new Date().toISOString();
        }
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(publishPostAsync.pending, (state, action) => {
        const postId = action.meta.arg;
        if (!state.publishingIds.includes(postId)) {
          state.publishingIds.push(postId);
        }
        const post = state.posts.find((p) => p.id === postId);
        if (post) {
          post.status = 'publishing';
        }
      })
      .addCase(publishPostAsync.fulfilled, (state, action) => {
        const { postId, publishedAt } = action.payload;
        state.publishingIds = state.publishingIds.filter((id) => id !== postId);
        const post = state.posts.find((p) => p.id === postId);
        if (post) {
          post.status = 'published';
          post.publishedAt = publishedAt;
          post.analytics.impressions += 450;
          post.analytics.likes += 38;
          post.analytics.shares += 12;
        }
      })
      .addCase(publishPostAsync.rejected, (state, action) => {
        const postId = action.meta.arg;
        state.publishingIds = state.publishingIds.filter((id) => id !== postId);
        const post = state.posts.find((p) => p.id === postId);
        if (post) {
          post.status = 'failed';
        }
      })
      .addCase(fetchPostsAsync.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPostsAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload;
      })
      .addCase(fetchPostsAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch posts';
      });
  },
});

export const {
  addPost,
  updatePost,
  deletePost,
  toggleLike,
  updatePostStatus,
} = postsSlice.actions;

// Selectors
export const selectAllPosts = (state: RootState) => state.posts.posts;

export const selectFilteredPosts = createSelector(
  [
    selectAllPosts,
    (state: RootState) => state.ui.searchQuery,
    (state: RootState) => state.ui.statusFilter,
    (state: RootState) => state.ui.platformFilter,
  ],
  (posts, searchQuery, statusFilter, platformFilter) => {
    return posts.filter((post) => {
      // Search match
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        post.content.toLowerCase().includes(query) ||
        post.tags.some((t) => t.toLowerCase().includes(query));

      // Status match
      const matchesStatus =
        statusFilter === 'all' || post.status === statusFilter;

      // Platform match
      const matchesPlatform =
        platformFilter === 'all' || post.platforms.includes(platformFilter as PlatformId);

      return matchesSearch && matchesStatus && matchesPlatform;
    });
  }
);

// Derived Selector for Dashboard Metrics
export const selectPostStats = createSelector([selectAllPosts], (posts) => {
  const total = posts.length;
  const published = posts.filter((p) => p.status === 'published').length;
  const scheduled = posts.filter((p) => p.status === 'scheduled').length;
  const draft = posts.filter((p) => p.status === 'draft').length;

  const totalImpressions = posts.reduce((sum, p) => sum + p.analytics.impressions, 0);
  const totalLikes = posts.reduce((sum, p) => sum + p.analytics.likes, 0);
  const totalShares = posts.reduce((sum, p) => sum + p.analytics.shares, 0);
  const totalClicks = posts.reduce((sum, p) => sum + p.analytics.clicks, 0);

  const totalEngagements = totalLikes + totalShares;

  return {
    total,
    published,
    scheduled,
    draft,
    totalImpressions,
    totalLikes,
    totalShares,
    totalClicks,
    totalEngagements,
  };
});

export default postsSlice.reducer;
