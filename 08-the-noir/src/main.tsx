import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { initPageTransitions } from './animations/pageTransition';
import './styles/global.scss';
import './styles/animations.scss';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Initialize page transitions after DOM is ready
setTimeout(() => {
  initPageTransitions();
}, 3000);
