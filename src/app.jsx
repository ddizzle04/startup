import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../style.css';

import { BrowserRouter, NavLink, Routes, Route } from 'react-router-dom';

import { Home } from './home/home';
import { Rankings } from './rankings/rankings';
import { Community } from './community/community';
import { Compare } from './compare/compare';
import { About } from './about/about';

export default function App() {
  const [userName, setUserName] = React.useState(null);

  React.useEffect(() => {
    async function restoreSession() {
      try {
        const response = await fetch('/api/auth/session');
        const session = response.ok ? await response.json() : null;
        setUserName(session?.username || '');
      } catch {
        setUserName('');
      }
    }

    restoreSession();
  }, []);

  return (
    <BrowserRouter>
      <header>
        <h1>NBA Player Ranker</h1>

        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/rankings">My Rankings</NavLink>
          <NavLink to="/community">Community</NavLink>
          <NavLink to="/compare">Compare</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>

      <Routes>
        <Route
          path="/"
          element={
            userName === null ? (
              <main className="container">Checking session…</main>
            ) : (
              <Home userName={userName} onUserChange={setUserName} />
            )
          }
        />
        <Route
          path="/rankings"
          element={<Rankings key={userName} userName={userName} />}
        />
        <Route path="/community" element={<Community />} />
        <Route
          path="/compare"
          element={<Compare key={userName} userName={userName} />}
        />
        <Route path="/about" element={<About />} />
      </Routes>

      <footer>
        <p>Created by Dayne Stewart</p>
        <a href="https://github.com/ddizzle04/startup">
          GitHub Repository
        </a>
      </footer>
    </BrowserRouter>
  );
}