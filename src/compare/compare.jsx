import React from 'react';
import { Link } from 'react-router-dom';

function getConsensusScore(myPlayers, communityPlayers) {
  const listSize = 25;
  const unranked = listSize + 1;
  const maxGap = listSize * unranked;

  const myRanks = new Map(
    myPlayers.slice(0, listSize).map((name, index) => [name.toLowerCase(), index + 1])
  );
  const communityRanks = new Map(
    communityPlayers.slice(0, listSize).map((name, index) => [name.toLowerCase(), index + 1])
  );

  const players = new Set([...myRanks.keys(), ...communityRanks.keys()]);
  let totalGap = 0;

  for (const player of players) {
    const myRank = myRanks.get(player) ?? unranked;
    const communityRank = communityRanks.get(player) ?? unranked;
    totalGap += Math.abs(myRank - communityRank);
  }

  return Math.max(0, 100 * (1 - totalGap / maxGap));
}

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
        const response = await fetch('/api/community/rankings', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Could not load community rankings.');
        }

        const rankings = await response.json();
        setCommunityRankings(rankings.map(({ player }) => player));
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

  const consensusScore = comparisons.length
    ? Math.round((matchingRanks.length / comparisons.length) * 100)
    : null;

  const differences = comparisons
    .map(({ player, rank, communityRank }) => ({
      player,
      yourRank: rank + 1,
      communityRank: communityRank + 1,
      delta: communityRank - rank,
    }))
    .filter(({ delta }) => delta !== 0)
    .sort((first, second) => Math.abs(second.delta) - Math.abs(first.delta))
    .slice(0, 3);

  return (
    <main className="container">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
        <h2>NBA Opinion Report</h2>

        {userName && (
          <p className="mb-0">
            <span className="badge rounded-pill bg-primary me-2" aria-hidden="true">
              {userName.charAt(0).toUpperCase()}
            </span>
            {userName}
          </p>
        )}
      </div>

      {error && <p role="alert">{error}</p>}

      {!error && communityRankings === null && (
        <p role="status">Loading community rankings…</p>
      )}

      {communityRankings !== null && (
        <>
          <section className="text-center border rounded p-4 my-4">
            <h3>Consensus Score</h3>

            {consensusScore === null ? (
              <p className="mb-0">
                Save a list with a player from the Community leaderboard to see
                your score. <Link to="/rankings">Edit My Rankings</Link>
              </p>
            ) : (
              <>
                <p className="display-4 fw-bold mb-1">{consensusScore}%</p>
              </>
            )}
          </section>

          <section>
            <h3>Most Controversial Rankings</h3>

            {differences.length > 0 ? (
              <div className="table-responsive">
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th scope="col">Player</th>
                      <th scope="col">You</th>
                      <th scope="col">Community</th>
                      <th scope="col">Difference</th>
                    </tr>
                  </thead>
                  <tbody>
                    {differences.map(({ player, yourRank, communityRank, delta }) => (
                      <tr key={player}>
                        <th scope="row">{player}</th>
                        <td>{yourRank}</td>
                        <td>{communityRank}</td>
                        <td>
                          {Math.abs(delta)} {delta > 0 ? 'higher' : 'lower'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p>
                {comparisons.length
                  ? 'You and the community agree on every shared player.'
                  : 'There are no shared players to compare yet.'}
              </p>
            )}
          </section>

          <details className="mt-4">
            <summary>Compare Rankings with Community</summary>

            <div className="table-responsive mt-2">
              <table className="table table-striped">
                <thead>
                  <tr>
                    <th scope="col">Rank</th>
                    <th scope="col">My Rankings</th>
                    <th scope="col">Community</th>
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
            </div>
          </details>
        </>
      )}
    </main>
  );
}