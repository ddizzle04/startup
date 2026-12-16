import React from 'react';
import { PlayerPhoto, starterPlayers } from '../rankings/rankings';

const starterRankings = starterPlayers.slice(0, 25).map((player) => ({
  player,
  average: null,
}));

export function Community() {
  const [rankings, setRankings] = React.useState(null);
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    const controller = new AbortController();
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const socketUrl = `${protocol}//${window.location.host}/ws`;

    let socket;
    let retryTimer;
    let receivedLiveRankings = false;

    async function loadRankings() {
      try {
        const response = await fetch('/api/community/rankings', {
          signal: controller.signal,
        });

        if (!response.ok) throw new Error('Could not load community rankings.');

        const data = await response.json();
        if (!Array.isArray(data)) throw new Error('Invalid rankings response.');

        if (!controller.signal.aborted && !receivedLiveRankings) {
          setRankings(data);
        }
      } catch {
        if (!controller.signal.aborted && !receivedLiveRankings) {
          setError('Could not load community rankings.');
        }
      }
    }

    function connect() {
      socket = new WebSocket(socketUrl);

      socket.onmessage = ({ data }) => {
        try {
          const message = JSON.parse(data);
          if (
            !controller.signal.aborted &&
            message.type === 'communityRankings' &&
            Array.isArray(message.rankings)
          ) {
            receivedLiveRankings = true;
            setRankings(message.rankings);
            setError('');
          }
        } catch {
          // Ignore messages the page cannot read.
        }
      };

      socket.onclose = () => {
        if (!controller.signal.aborted) {
          retryTimer = window.setTimeout(connect, 2000);
        }
      };
    }

    loadRankings();
    connect();

    return () => {
      controller.abort();
      window.clearTimeout(retryTimer);
      socket?.close();
    };
  }, []);

  const showStarterRankings = rankings?.length === 0;
  const displayedRankings = showStarterRankings ? starterRankings : rankings;

  return (
    <main className="container">
      <h2>Community Top 25</h2>

      {showStarterRankings ? (
        <p>
          Starter rankings from{' '}
          <a href="https://www.theringer.com/nba-ranked/top-100">
            The Ringer’s NBA Top 100
          </a>
          . Community averages appear after the first submission.
        </p>
      ) : (
        <p>Average position across submitted lists that include each player.</p>
      )}

      {error && <p role="alert">{error}</p>}
      {!error && rankings === null && <p role="status">Loading rankings…</p>}

      {displayedRankings?.length > 0 && (
        <div className="table-responsive" style={{ maxWidth: '38rem' }}>
          <table className="table table-striped align-middle">
            <thead>
              <tr>
                <th scope="col">Rank</th>
                <th scope="col"><span className="visually-hidden">Photo</span></th>
                <th scope="col">Player</th>
                <th scope="col" className="text-end">Community Average</th>
              </tr>
            </thead>
            <tbody>
              {displayedRankings.map(({ player, average }, index) => (
                <tr key={player}>
                  <td>{index + 1}</td>
                  <td><PlayerPhoto player={player} /></td>
                  <th scope="row" className="fw-normal">{player}</th>
                  <td className="text-end">
                    {average === null ? '—' : average.toFixed(1)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}