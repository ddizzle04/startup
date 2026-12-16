import React from 'react';
import { Link } from 'react-router-dom';

export function Rankings({ userName }) {
  const storageKey = `nbaRankerRankings:${userName}`;

  const [players, setPlayers] = React.useState(() => {
    if (!userName) return [];

    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
      return Array.isArray(saved)
        ? saved.filter((name) => typeof name === 'string')
        : [];
    } catch {
      return [];
    }
  });

  const [playerName, setPlayerName] = React.useState('');
  const [message, setMessage] = React.useState('');

  function addPlayer(event) {
    event.preventDefault();
    const name = playerName.trim();

    if (!name || players.length >= 25) return;

    if (players.some((player) => player.toLowerCase() === name.toLowerCase())) {
      setMessage(`${name} is already on your list.`);
      return;
    }

    setPlayers([...players, name]);
    setPlayerName('');
    setMessage('');
  }

  function movePlayer(index, direction) {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= players.length) return;

    const updated = [...players];
    const [player] = updated.splice(index, 1);
    updated.splice(nextIndex, 0, player);

    setPlayers(updated);
    setMessage('');
  }

  function removePlayer(index) {
    setPlayers(players.filter((_, playerIndex) => playerIndex !== index));
    setMessage('');
  }

  function saveRankings() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(players));
      setMessage('Rankings saved.');
    } catch {
      setMessage('Could not save your rankings in this browser.');
    }
  }

  return (
    <main className="container">
      <h2>My Top 25 NBA Players</h2>

      {userName === null ? (
        <p>Checking session…</p>
      ) : userName ? (
        <>
          <ol className="list-group list-group-numbered">
            {players.map((player, index) => (
              <li key={player} className="list-group-item">
                <span className="me-2">{player}</span>

                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary me-1"
                  disabled={index === 0}
                  onClick={() => movePlayer(index, -1)}
                >
                  Up
                </button>

                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary me-1"
                  disabled={index === players.length - 1}
                  onClick={() => movePlayer(index, 1)}
                >
                  Down
                </button>

                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => removePlayer(index)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ol>

          <form className="mt-3" onSubmit={addPlayer}>
            <label htmlFor="player">Player name</label>
            <input
              id="player"
              className="form-control"
              value={playerName}
              onChange={(event) => setPlayerName(event.target.value)}
              required
            />

            <button
              type="submit"
              className="btn btn-primary mt-2"
              disabled={players.length >= 25}
            >
              Add Player
            </button>
          </form>

          <button
            type="button"
            className="btn btn-success mt-2"
            onClick={saveRankings}
          >
            Save Rankings
          </button>

          <p role="status">{message}</p>
        </>
      ) : (
        <p><Link to="/">Log in</Link> to create your rankings.</p>
      )}

      <h3>Featured Player</h3>
      <img
        src="https://cdn.nba.com/headshots/nba/latest/1040x760/1630162.png"
        alt="Anthony Edwards"
        width="200"
      />
      <p>Anthony Edwards · Minnesota Timberwolves</p>
    </main>
  );
}