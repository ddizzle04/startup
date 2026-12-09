import React from 'react';

const startingVotes = {
  'Shai Gilgeous-Alexander': 150,
  'LeBron James': 135,
  'Jayson Tatum': 100,
};

const mockUpdates = [
  'A fan updated their top 25.',
  'A fan moved Shai Gilgeous-Alexander to first place.',
  'A fan added Jayson Tatum to their rankings.',
];

export function Community() {
  const [votes, setVotes] = React.useState(() => {
    const savedVotes = localStorage.getItem('nbaRankerCommunityVotes');
    return savedVotes ? JSON.parse(savedVotes) : startingVotes;
  });
  const [selectedPlayer, setSelectedPlayer] = React.useState('Shai Gilgeous-Alexander');
  const [message, setMessage] = React.useState('');
  const [updateIndex, setUpdateIndex] = React.useState(0);

  React.useEffect(() => {
    localStorage.setItem('nbaRankerCommunityVotes', JSON.stringify(votes));
  }, [votes]);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setUpdateIndex((index) => (index + 1) % mockUpdates.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  function voteForPlayer(event) {
    event.preventDefault();

    setVotes((currentVotes) => ({
      ...currentVotes,
      [selectedPlayer]: currentVotes[selectedPlayer] + 1,
    }));
    setMessage(`You voted for ${selectedPlayer}.`);
  }

  const rankedPlayers = Object.entries(votes).sort(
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

      <p>The leaderboard starts with sample votes. Your votes are saved in this browser.</p>

      <h3>Live Community Updates</h3>
      <p>Simulated update: {mockUpdates[updateIndex]}</p>

      <h3>Vote for a Player</h3>
      <form onSubmit={voteForPlayer}>
        <label htmlFor="vote">Choose a player:</label>
        <select
          id="vote"
          className="form-select"
          value={selectedPlayer}
          onChange={(event) => setSelectedPlayer(event.target.value)}
        >
          {Object.keys(startingVotes).map((player) => (
            <option key={player} value={player}>
              {player}
            </option>
          ))}
        </select>

        <button type="submit" className="btn btn-primary mt-2">
          Vote
        </button>
      </form>

      <p role="status">{message}</p>
    </main>
  );
}