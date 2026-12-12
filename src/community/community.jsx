import React from 'react';

const mockUpdates = [
  'A fan updated their top 25.',
  'A fan moved Shai Gilgeous-Alexander to first place.',
  'A fan added Jayson Tatum to their rankings.',
];

export function Community() {
  const [votes, setVotes] = React.useState(null);
  const [selectedPlayer, setSelectedPlayer] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [voting, setVoting] = React.useState(false);
  const [updateIndex, setUpdateIndex] = React.useState(0);

  React.useEffect(() => {
    async function loadVotes() {
      try {
        const response = await fetch('/api/community/votes');

        if (!response.ok) {
          setMessage('Could not load the leaderboard.');
          return;
        }

        const totals = await response.json();
        setVotes(totals);
        setSelectedPlayer(Object.keys(totals)[0] || '');
      } catch {
        setMessage('Could not load the leaderboard.');
      }
    }

    loadVotes();
  }, []);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setUpdateIndex((index) => (index + 1) % mockUpdates.length);
    }, 5000);

    return () => clearInterval(timer);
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

      <p>The leaderboard starts with sample votes and resets when the server restarts.</p>

      <h3>Live Community Updates</h3>
      <p>Simulated update: {mockUpdates[updateIndex]}</p>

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