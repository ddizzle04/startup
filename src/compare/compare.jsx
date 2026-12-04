
import React from 'react';

export function Compare() {
  return (
    <main className="container">
      <h2>Compare Rankings</h2>
      <p>See how your rankings compare with other NBA fans.</p>

      <h3>Choose a User</h3>
      <select className="form-select">
        <option>BasketballFan1</option>
        <option>NBAFan2</option>
        <option>HoopsFan3</option>
      </select>

      <button type="button" className="btn btn-primary">
        Compare
      </button>

      <h3>Ranking Comparison</h3>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Rank</th>
            <th>My Rankings</th>
            <th>Other User</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>Nikola Jokic</td>
            <td>Shai Gilgeous-Alexander</td>
          </tr>
          <tr>
            <td>2</td>
            <td>Shai Gilgeous-Alexander</td>
            <td>Nikola Jokic</td>
          </tr>
          <tr>
            <td>3</td>
            <td>Giannis Antetokounmpo</td>
            <td>Luka Doncic</td>
          </tr>
          <tr>
            <td>4</td>
            <td>Luka Doncic</td>
            <td>Giannis Antetokounmpo</td>
          </tr>
          <tr>
            <td>5</td>
            <td>Anthony Edwards</td>
            <td>Jayson Tatum</td>
          </tr>
        </tbody>
      </table>

      <p>Comparisons will use saved user rankings from the database.</p>

      <h2 id="report">My Opinion Report</h2>
      <p>See how your NBA opinions compare to the community.</p>

      <h3>Consensus Agreement Score</h3>
      <p>78% agreement with the community</p>

      <h3>Biggest Differences</h3>
      <ul>
        <li>Anthony Edwards: You rank him 5 spots higher</li>
        <li>Luka Doncic: You rank him 3 spots lower</li>
        <li>Jayson Tatum: You rank him 2 spots higher</li>
      </ul>

      <p>
        These are example results. Your real report will be
        calculated from community rankings.
      </p>
    </main>
  );
}
