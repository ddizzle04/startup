
import React from 'react';

export function Community() {
  return (
    <main className="container">
      <h2>Community Rankings</h2>
      <p>See how NBA fans rank the greatest players.</p>

      <h3>Top Community Players</h3>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Rank</th>
            <th>Player</th>
            <th>Votes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>Shai Gilgeous-Alexander</td>
            <td>150</td>
          </tr>
          <tr>
            <td>2</td>
            <td>LeBron James</td>
            <td>135</td>
          </tr>
          <tr>
            <td>3</td>
            <td>Jayson Tatum</td>
            <td>100</td>
          </tr>
        </tbody>
      </table>

      <p>
        These are example rankings. Community data will eventually
        come from the database.
      </p>

      <h3>Live Community Updates</h3>
      <p>Live updates from other users will appear here.</p>

      <ul>
        <li>Example: A user updated their rankings.</li>
        <li>Example: Shai Gilgeous-Alexander received a new vote.</li>
      </ul>

      <h3>Vote for a Player</h3>
      <label htmlFor="vote">Choose a player:</label>

      <select id="vote" className="form-select">
        <option>Shai Gilgeous-Alexander</option>
        <option>LeBron James</option>
        <option>Jayson Tatum</option>
      </select>

      <button type="button" className="btn btn-primary">
        Vote
      </button>
    </main>
  );
}
