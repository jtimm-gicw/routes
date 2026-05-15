/**
 src/main.jsx
 *
 * This is the ENTRY POINT of the React application.
 *
 * React begins rendering the app here.
 *
 * IMPORTANT:
 * BrowserRouter enables routing for the ENTIRE app.
 *
 * WITHOUT BrowserRouter:
 * - routes will not work
 * - Link tags will fail
 * - navigation will break
 *
 *
 * NEXT GO TO:
 * -> App.jsx
 */

import React from 'react';
import ReactDOM from 'react-dom/client';

/**
 BrowserRouter enables client-side routing.
 
 We rename it to Router for cleaner code.
 */

import { BrowserRouter as Router } from 'react-router-dom';

import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(

  <React.StrictMode>

    {/* Router wraps the ENTIRE application */}

    <Router>

      <App />

    </Router>

  </React.StrictMode>

);
//  * NEXT GO TO -> App.jsx