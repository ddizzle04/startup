import React from 'react';
import { Link } from 'react-router-dom';

export function Compare({ userName }) {
  const [communityRankings, setCommunityRankings] = React.useState(null);
  const [error, setError] = React.useState('');

  const [myRankings] = React.useState(() => {
    if (!userName) return [];

    try {
      const saved = JSON.parse(
        localStorage.getItem(`nbaRankerRankings:${userName}`) || '[]'
      );

      return Array.isArray(saved)
        ? saved.filter((name) => typeof name === 'string')
        : [];
    } catch {
      return [];
    }
  });

  React.useEffect(() => {
    const controller = new AbortController();

    async function loadCommunityRankings() {
      try {
        const response = await fetch('/api/community/votes', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Could not load community rankings.');
        }

        const votes = await response.json();
        const rankedPlayers = Object.entries(votes)
          .sort((first, second) => second[1] - first[1])
          .map(([player]) => player);

        setCommunityRankings(rankedPlayers);
      } catch {
        if (!controller.signal.aborted) {
          setError('Could not load community rankings.');
        }
      }
    }

    loadCommunityRankings();
    return () => controller.abort();
  }, []);

  const community = communityRankings || [];
  const comparisons = myRankings
    .map((player, rank) => ({
      player,
      rank,
      communityRank: community.findIndex(
        (name) => name.toLowerCase() === player.toLowerCase()
      ),
    }))
    .filter(({ communityRank }) => communityRank >= 0);

  const matchingRanks = comparisons.filter(
    ({ rank, communityRank }) => rank === communityRank
  );

  const differences = comparisons
    .map(({ player, rank, communityRank }) => ({
      player,
      spots: communityRank - rank,
    }))
    .filter(({ spots }) => spots !== 0)
    .sort((first, second) => Math.abs(second.spots) - Math.abs(first.spots));

  return (
    <main className="container">
      <h2>Compare Rankings</h2>
      <p>Compare your saved rankings with the Community leaderboard.</p>

      {userName !== null && myRankings.length === 0 && (
        <p>
          Save a list on <Link to="/rankings">My Rankings</Link> to fill in
          your column.
        </p>
      )}

      {error && <p role="alert">{error}</p>}
      {!error && communityRankings === null && (
        <p>Loading community rankings…</p>
      )}

      {communityRankings !== null && (
        <>
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Rank</th>
                <th>My Rankings</th>
                <th>Community</th>
              </tr>
            </thead>
            <tbody>
              {Array.from(
                { length: Math.max(myRankings.length, community.length) },
                (_, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{myRankings[index] || '—'}</td>
                    <td>{community[index] || '—'}</td>
                  </tr>
                )
              )}
            </tbody>
          </table>

          <h2 id="report">My Opinion Report</h2>

          {comparisons.length > 0 ? (
            <>
              <p>
                {Math.round((matchingRanks.length / comparisons.length) * 100)}%
                {' '}of players on both lists have the same rank.
              </p>

              {differences.length > 0 && (
                <ul>
                  {differences.slice(0, 3).map(({ player, spots }) => (
                    <li key={player}>
                      {player} is {Math.abs(spots)}
                      {' '}{Math.abs(spots) === 1 ? 'spot' : 'spots'}
                      {' '}{spots > 0 ? 'higher' : 'lower'} on your list.
                    </li>
                  ))}
                </ul>
              )}
            </>
          ) : (
            <p>
              Add a player from the Community leaderboard to see your opinion
              report.
            </p>
          )}
        </>
      )}
    </main>
  );
}