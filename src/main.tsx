import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import { injectTokens } from './design-system/tokens';
import './components-library/styles/index.css';
import './styles/index.css';
import { App } from './App';

injectTokens();
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
