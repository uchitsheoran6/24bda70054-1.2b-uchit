import { configureStore, Middleware } from '@reduxjs/toolkit';
import postsReducer from './slices/postsSlice';
import platformsReducer from './slices/platformsSlice';
import uiReducer, { logAction } from './slices/uiSlice';

// Custom Middleware to automatically log Redux dispatches into actionLog audit state
const actionLoggerMiddleware: Middleware = (storeApi) => (next) => (action: any) => {
  const result = next(action);

  // Avoid recursive logging of the logAction itself or internal initialization
  if (
    action &&
    typeof action.type === 'string' &&
    !action.type.startsWith('ui/logAction') &&
    !action.type.startsWith('ui/addToast')
  ) {
    storeApi.dispatch(
      logAction({
        actionType: action.type,
        payload: action.payload,
      })
    );
  }

  return result;
};

export const store = configureStore({
  reducer: {
    posts: postsReducer,
    platforms: platformsReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(actionLoggerMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
