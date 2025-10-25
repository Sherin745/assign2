// src/index.js

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Import the Bootstrap CSS file here to apply global styling
import 'bootstrap/dist/css/bootstrap.min.css'; 

// Get the root DOM element where the React app will be injected
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the main application component
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);