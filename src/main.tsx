import { createRoot } from 'react-dom/client';

// Import Bootstrap 5 stylesheet first so custom rules in index.css take priority
import 'bootstrap/dist/css/bootstrap.min.css';

// Import custom MyNews styles
import './index.css';

import App from './App.tsx';

createRoot(document.getElementById('root')!).render(<App />);
