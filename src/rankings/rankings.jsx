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
  const [userName, setUserName] = React.useState(
    () => localStorage.getItem('nbaRankerUser') || ''
  );

  React.useEffect(() => {
    if (userName) {
      localStorage.setItem('nbaRankerUser', userName);
    } else {
      localStorage.removeItem('nbaRankerUser');
    }
  }, [userName]);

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
          element={<Home userName={userName} onUserChange={setUserName} />}
        />
        <Route
          path="/rankings"
          element={<Rankings key={userName} userName={userName} />}
        />
        <Route path="/community" element={<Community />} />
        <Route path="/compare" element={<Compare />} />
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