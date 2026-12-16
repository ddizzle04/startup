import React from 'react';

export function Community() {
  const [votes, setVotes] = React.useState(null);
  const [selectedPlayer, setSelectedPlayer] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [voting, setVoting] = React.useState(false);
  const [liveStatus, setLiveStatus] = React.useState('Connecting to live updates…');

  React.useEffect(() => {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const socketUrl = `${protocol}//${window.location.host}/ws`;

    let active = true;
    let receivedLiveVotes = false;
    let socket;
    let reconnectTimer;

    function showVotes(totals) {
      setVotes(totals);
      setSelectedPlayer((current) => current || Object.keys(totals)[0] || '');
    }

    async function loadVotes() {
      try {
        const response = await fetch('/api/community/votes');
        if (!response.ok) {
          throw new Error('Could not load the leaderboard.');
        }

        const totals = await response.json();
        if (active && !receivedLiveVotes) {
          showVotes(totals);
        }
      } catch {
        if (active && !receivedLiveVotes) {
          setMessage('Could not load the leaderboard.');
        }
      }
    }

    function connect() {
      socket = new WebSocket(socketUrl);

      socket.onopen = () => {
        if (active) {
          setLiveStatus('Live updates connected.');
        }
      };

      socket.onmessage = (event) => {
        if (!active) return;

        const update = JSON.parse(event.data);
        if (update.type === 'communityVotes') {
          receivedLiveVotes = true;
          showVotes(update.votes);
          setMessage((current) =>
            current === 'Could not load the leaderboard.' ? '' : current
          );
        }
      };

      socket.onclose = () => {
        if (!active) return;

        setLiveStatus('Reconnecting to live updates…');
        reconnectTimer = window.setTimeout(connect, 2000);
      };
    }

    connect();
    loadVotes();

    return () => {
      active = false;
      window.clearTimeout(reconnectTimer);
      socket.close();
    };
  }, []);

  async function voteForPlayer(event) {
    event.preventDefault();
    setVoting(true);
    setMessage('');

    try {
      const response = await fetch('/api/community/votes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ player: selectedPlayer }),
      });

      const body = await response.json();

      if (response.ok) {
        setVotes(body);
        setMessage(`You voted for ${selectedPlayer}.`);
      } else {
        setMessage(body.msg || 'Could not submit your vote.');
      }
    } catch {
      setMessage('Could not submit your vote.');
    } finally {
      setVoting(false);
    }
  }

  const rankedPlayers = Object.entries(votes || {}).sort(
    (first, second) => second[1] - first[1]
  );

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
          {rankedPlayers.map(([player, voteCount], index) => (
            <tr key={player}>
              <td>{index + 1}</td>
              <td>{player}</td>
              <td>{voteCount}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p>Votes are saved in MongoDB.</p>

      <h3>Live Community Updates</h3>
      <p role="status">{liveStatus}</p>

      <h3>Vote for a Player</h3>
      <form onSubmit={voteForPlayer}>
        <label htmlFor="vote">Choose a player:</label>
        <select
          id="vote"
          className="form-select"
          value={selectedPlayer}
          disabled={!votes || voting}
          onChange={(event) => setSelectedPlayer(event.target.value)}
        >
          {Object.keys(votes || {}).map((player) => (
            <option key={player} value={player}>
              {player}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="btn btn-primary mt-2"
          disabled={!selectedPlayer || voting}
        >
          Vote
        </button>
      </form>

      <p role="status">{message}</p>
    </main>
  );
}