import React from 'react';
import { Link } from 'react-router-dom';

const fanRankings = {
  BasketballFan1: [
    'Shai Gilgeous-Alexander',
    'Nikola Jokic',
    'Luka Doncic',
    'Giannis Antetokounmpo',
    'Jayson Tatum',
  ],
  NBAFan2: [
    'Nikola Jokic',
    'Giannis Antetokounmpo',
    'Anthony Edwards',
    'Shai Gilgeous-Alexander',
    'Luka Doncic',
  ],
  HoopsFan3: [
    'Luka Doncic',
    'Jayson Tatum',
    'Shai Gilgeous-Alexander',
    'Anthony Edwards',
    'Nikola Jokic',
  ],
};

const startingCommunityVotes = {
  'Shai Gilgeous-Alexander': 150,
  'LeBron James': 135,
  'Jayson Tatum': 100,
};

export function Compare({ userName }) {
  const [selectedFan, setSelectedFan] = React.useState('BasketballFan1');
  const [comparedFan, setComparedFan] = React.useState('BasketballFan1');

  const savedRankings = localStorage.getItem(`nbaRankerRankings:${userName}`);
  const myRankings = savedRankings ? JSON.parse(savedRankings) : [];
  const otherRankings = fanRankings[comparedFan];

  const savedVotes = localStorage.getItem('nbaRankerCommunityVotes');
  const communityVotes = savedVotes ? JSON.parse(savedVotes) : startingCommunityVotes;
  const communityRankings = Object.keys(communityVotes).sort(
    (first, second) => communityVotes[second] - communityVotes[first]
  );

  const sharedPlayers = myRankings.filter((player) => communityRankings.includes(player));
  const matchingRanks = sharedPlayers.filter(
    (player) => myRankings.indexOf(player) === communityRankings.indexOf(player)
  );
  const differences = sharedPlayers
    .map((player) => ({
      player,
      spots: communityRankings.indexOf(player) - myRankings.indexOf(player),
    }))
    .filter(({ spots }) => spots !== 0)
    .sort((first, second) => Math.abs(second.spots) - Math.abs(first.spots));

  return (
    <main className="container">
      <h2>Compare Rankings</h2>
      <p>Compare your saved rankings with a sample fan’s list.</p>

      {myRankings.length === 0 && (
        <p>
          Go to <Link to="/rankings">My Rankings</Link> and click Save Rankings
          to fill in your side of the table.
        </p>
      )}

      <h3>Choose a User</h3>
      <label htmlFor="compare-user">Sample fan:</label>
      <select
        id="compare-user"
        className="form-select"
        value={selectedFan}
        onChange={(event) => setSelectedFan(event.target.value)}
      >
        {Object.keys(fanRankings).map((fan) => (
          <option key={fan} value={fan}>{fan}</option>
        ))}
      </select>

      <button
        type="button"
        className="btn btn-primary mt-2"
        onClick={() => setComparedFan(selectedFan)}
      >
        Compare
      </button>

      <h3 className="mt-3">Ranking Comparison</h3>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Rank</th>
            <th>My Rankings</th>
            <th>{comparedFan}</th>
          </tr>
        </thead>
        <tbody>
          {Array.from(
            { length: Math.max(myRankings.length, otherRankings.length) },
            (_, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{myRankings[index] || '—'}</td>
                <td>{otherRankings[index] || '—'}</td>
              </tr>
            )
          )}
        </tbody>
      </table>

      <h2 id="report">My Opinion Report</h2>
      <p>See how your saved list compares with the Community leaderboard.</p>

      {sharedPlayers.length > 0 ? (
        <>
          <h3>Consensus Agreement Score</h3>
          <p>
            {Math.round((matchingRanks.length / sharedPlayers.length) * 100)}%
            {' '}of players on both lists have the same rank.
          </p>

          <h3>Biggest Differences</h3>
          {differences.length > 0 ? (
            <ul>
              {differences.slice(0, 3).map(({ player, spots }) => (
                <li key={player}>
                  {player}: You rank this player {Math.abs(spots)}
                  {' '}{Math.abs(spots) === 1 ? 'spot' : 'spots'}
                  {' '}{spots > 0 ? 'higher' : 'lower'}.
                </li>
              ))}
            </ul>
          ) : (
            <p>Every player on both lists has the same rank.</p>
          )}
        </>
      ) : (
        <p>Save a ranking that includes a player from the Community leaderboard to see your report.</p>
      )}
    </main>
  );
}