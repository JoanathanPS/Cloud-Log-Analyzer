import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import { AuthProvider } from './contexts/AuthContext.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';

// Simple global overlay for fatal errors that happen before React can mount
function showGlobalErrorOverlay(message) {
  try {
    const id = 'global-error-overlay';
    let el = document.getElementById(id);
    if (!el) {
      el = document.createElement('div');
      el.id = id;
      Object.assign(el.style, {
        position: 'fixed',
        inset: '0',
        background: 'white',
        color: '#111827',
        padding: '24px',
        zIndex: 99999,
        overflow: 'auto',
        fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Inter, sans-serif'
      });
      document.body.appendChild(el);
    }
    el.innerText = typeof message === 'string' ? message : JSON.stringify(message, null, 2);
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error('Failed to show global error overlay', e);
  }
}

window.addEventListener('error', (ev) => {
  // show overlay for uncaught exceptions
  showGlobalErrorOverlay(ev.error ? String(ev.error) : ev.message || 'Unknown error');
});

window.addEventListener('unhandledrejection', (ev) => {
  showGlobalErrorOverlay(ev.reason ? String(ev.reason) : 'Unhandled rejection');
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <App />
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>
);
