import { Routes, Route, Link } from 'react-router-dom';
import './App.css';

/**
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
 * NEXT GO TO -> Home.jsx
 * THEN -> About.jsx
 */

/**
 * Components that will act like "pages"
 */
import Home from './Home';
import About from './About';

function App() {

  return (
    <div className="App">

      {/* ==================================================
          HEADER SECTION
      ================================================== */}

      <header id="header">

        <h1>React Router Demo</h1>

        <p>
          Learn how routing works using Routes,
          Route, and Link components in React.
        </p>

      </header>

      {/* ==================================================
          MAIN SECTION
      ================================================== */}

      <main id="main">

        {/* NAVIGATION SECTION */}

        <nav id="search-form">

          {/* ======================================
              Link component
             ======================================

             IMPORTANT:
             Use <Link> instead of <a>

             WHY?
             <Link> prevents full page refreshes.

             The "to" prop changes the URL.
          */}

          <label>Navigation</label>

          <Link to="/">
            <button>Home</button>
          </Link>

          <Link to="/about">
            <button>About</button>
          </Link>

        </nav>

        {/* ==========================================
            ROUTES CONTAINER
           ==========================================

           Routes holds ALL Route components.

           React checks the current URL
           and renders the matching Route.
        */}

        <section id="weather">

          <h3>Page Content</h3>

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

        </section>

      </main>

      {/* ==================================================
          FOOTER
      ================================================== */}

      <h3>
        React Router Practice App
      </h3>

    </div>

  );
}

export default App;