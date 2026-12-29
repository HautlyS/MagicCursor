import * as React from 'react';
import {createRoot} from 'react-dom/client';

import Options from './Options';

const container = document.getElementById('options-root');
if (container) {
  createRoot(container).render(<Options />);
}
