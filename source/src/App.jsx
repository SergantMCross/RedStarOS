// App.js
import React, { useState, useEffect } from 'react';
import ShadowOS from './components/ShadowOS';
import Node7XNull from './components/Node7XNull';
import './App.css';

function App() {
  const [activeOS, setActiveOS] = useState('shadowos'); // 'shadowos' or 'node7x'

  return (
    <div className="app-shell">
      <div className="app-wrap">
        <div className="app-card">
          <div className="app-topbar">
            <div className="app-title">My Computer</div>
            <div className="app-controls">
              <button
                className={`pill ${activeOS === 'shadowos' ? 'active' : ''}`}
                onClick={() => setActiveOS('shadowos')}
              >
                ShadowOS
              </button>
              <button
                className={`pill ${activeOS === 'node7x' ? 'active' : ''}`}
                onClick={() => setActiveOS('node7x')}
              >
                Node 7X-NULL
              </button>
              <button
                className="ghost-link"
                onClick={() => window.open('/computer.html', '_blank')}
                title="Open static computer.html in a new tab"
              >
                computer.html
              </button>
            </div>
          </div>
          <div className="app-body">
            {activeOS === 'shadowos' ? <ShadowOS /> : <Node7XNull />}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;