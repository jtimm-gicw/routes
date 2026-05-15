/**
 * =========================================================
 * FILE: App.jsx
 * =========================================================
 *
 * POINTER:
 * Students should arrive here AFTER main.jsx
 *
 * This component demonstrates:
 * - Link tags
 * - Routes container
 * - Route matching
 *
 * IMPORTANT:
 * React Router changes components dynamically
 * WITHOUT refreshing the page.
 *
 *
 * NEXT GO TO:
 * -> Home.jsx
 * THEN:
 * -> About.jsx
 */

import {Routes, Route , Link } from 'react-router-dom';

/**
 * Components that will act like "pages"
 */

import Home from './Home';
import About from './About';

function App() {

  return (

    <div>

      {/* NAVIGATION SECTION */}

      <nav>
        {/* ======================================
            Link component
           ======================================

           IMPORTANT:
           Use <Link> instead of <a>

           WHY?
           <Link> prevents full page refreshes.

           The "to" prop changes the URL.
        */}

        <Link to="/"> Home </Link>
        {' | '}
        <Link to="/about"> About </Link>
      </nav>
      {/* ==========================================
          ROUTES CONTAINER
         ==========================================

         Routes holds ALL Route components.

         React checks the current URL
         and renders the matching Route.
      */}

      <Routes>
        {/* ======================================
            ROUTE: Home Page-
            IF URL is "/"
           THEN render <Home />
        */}

        <Route
          path="/"
          element={<Home />}
        />

        {/* ======================================
            ROUTE: About Page-
            IF URL is "/about"
           THEN render <About />
        */}

        <Route
          path="/about"
          element={<About />}
        />

      </Routes>

    </div>

  );
}

export default App;