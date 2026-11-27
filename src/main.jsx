import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/stack-sans-headline';
import '@fontsource-variable/stack-sans-text';
import App from './App.jsx';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
