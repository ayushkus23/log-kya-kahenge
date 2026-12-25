import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/global.css';
import './styles/homepage.css';
import './styles/investigation.css';
import './styles/verdict.css';
import App from './App.jsx';

// Entry point: renders the App component inside the #root element in index.html
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
