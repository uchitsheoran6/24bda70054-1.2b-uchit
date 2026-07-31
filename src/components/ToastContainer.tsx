import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { selectToasts, removeToast } from '../store/slices/uiSlice';
import { CheckCircle2, AlertCircle, Info, XCircle, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const dispatch = useAppDispatch();
  const toasts = useAppSelector(selectToasts);

  useEffect(() => {
    if (toasts.length > 0) {
      const timer = setTimeout(() => {
        dispatch(removeToast(toasts[toasts.length - 1].id));
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toasts, dispatch]);

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <div key={toast.id} className="toast">
          {toast.type === 'success' && <CheckCircle2 size={20} color="var(--accent-emerald)" />}
          {toast.type === 'error' && <XCircle size={20} color="var(--accent-rose)" />}
          {toast.type === 'warning' && <AlertCircle size={20} color="var(--accent-amber)" />}
          {toast.type === 'info' && <Info size={20} color="var(--accent-cyan)" />}

          <div style={{ flex: 1 }}>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: 'white' }}>{toast.title}</h4>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>{toast.message}</p>
          </div>

          <button
            onClick={() => dispatch(removeToast(toast.id))}
            style={{ color: 'var(--text-dim)', cursor: 'pointer' }}
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
};
