
import React from 'react';

export function Rankings() {
  return (
    <main className="container">
      <h2>My Top 25 NBA Players</h2>
      <p>Create your own ranking of the best NBA players.</p>
      <p>Current user: Guest</p>

      <h3>My Rankings</h3>

      <h3>Featured Player</h3>
      <img
        src="https://cdn.nba.com/headshots/nba/latest/1040x760/1630162.png"
        alt="Anthony Edwards"
        width="200"
      />
      <p>Anthony Edwards - Minnesota Timberwolves</p>

      <ol className="list-group list-group-numbered">
        <li className="list-group-item">Nikola Jokic</li>
        <li className="list-group-item">Shai Gilgeous-Alexander</li>
        <li className="list-group-item">Giannis Antetokounmpo</li>
        <li className="list-group-item">Luka Doncic</li>
        <li className="list-group-item">Anthony Edwards</li>
      </ol>

      <p>More players will be added here.</p>

      <h3>Add a Player</h3>
      <label htmlFor="player">Player name:</label>
      <input
        type="text"
        id="player"
        className="form-control"
        placeholder="Enter NBA player name"
      />

      <button type="button" className="btn btn-primary">
        Add Player
      </button>
      <button type="button" className="btn btn-success">
        Save Rankings
      </button>

      <p>Rankings will eventually be saved here.</p>
    </main>
  );
}
