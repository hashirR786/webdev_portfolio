import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import WalrusCaseStudy from './components/WalrusCaseStudy';
import './index.css';
import './walrus-water/walrus-water.css';
import './walrus.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <WalrusCaseStudy />
  </StrictMode>
);
