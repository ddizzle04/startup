import React from 'react';
import { Link } from 'react-router-dom';

const starterPlayerPhotos = {
  'Victor Wembanyama': 1641705,
  'Luka Doncic': 1629029,
  'Shai Gilgeous-Alexander': 1628983,
  'Nikola Jokic': 203999,
  'Giannis Antetokounmpo': 203507,
  'Jayson Tatum': 1628369,
  'Jalen Brunson': 1628973,
  'Cade Cunningham': 1630595,
  'Anthony Edwards': 1630162,
  'Stephen Curry': 201939,
  'Tyrese Maxey': 1630178,
  'Karl-Anthony Towns': 1626157,
  'Donovan Mitchell': 1628378,
  'Scottie Barnes': 1630567,
  'Jamal Murray': 1627750,
  'Kawhi Leonard': 202695,
  'Cooper Flagg': 1642843,
  'Deni Avdija': 1630166,
  'Kevin Durant': 201142,
  'Jaylen Brown': 1627759,
  'Devin Booker': 1626164,
  'Alperen Sengun': 1630578,
  'Tyrese Haliburton': 1630169,
  'Franz Wagner': 1630532,
  'Pascal Siakam': 1627783,
};

const starterPlayers = Object.keys(starterPlayerPhotos);
const photoIds = new Map(
  Object.entries(starterPlayerPhotos).map(([player, id]) => [
    player.toLowerCase(),
    id,
  ])
);

export function Rankings({ userName }) {
  const storageKey = `nbaRankerRankings:${userName}`;

  const [players, setPlayers] = React.useState(() => {
    if (!userName) return [];

    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
      if (Array.isArray(saved)) {
        return saved.filter((name) => typeof name === 'string');
      }
    } catch {
      // Use the starter list if saved rankings cannot be read.
    }

    return [...starterPlayers];
  });

  const [playerName, setPlayerName] = React.useState('');
  const [message, setMessage] = React.useState('');

  function addPlayer(event) {
    event.preventDefault();
    const name = playerName.trim();

    if (!name || players.length >= starterPlayers.length) return;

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

  function fillOpenSpots() {
    const existingNames = new Set(players.map((player) => player.toLowerCase()));
    const available = starterPlayers.filter(
      (player) => !existingNames.has(player.toLowerCase())
    );

    setPlayers([...players, ...available].slice(0, starterPlayers.length));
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
          <p>
            Starter list from{' '}
            <a href="https://www.theringer.com/nba-ranked/top-100">
              The Ringer’s NBA Top 100
            </a>
            .
          </p>

          {players.length < starterPlayers.length && (
            <button
              type="button"
              className="btn btn-outline-primary mb-3"
              onClick={fillOpenSpots}
            >
              {players.length === 0 ? 'Load Starter Rankings' : 'Fill Open Spots'}
            </button>
          )}

          <ol
            className="list-group list-unstyled"
            role="list"
            style={{ maxWidth: '32rem' }}
          >
            {players.map((player, index) => {
              const photoId = photoIds.get(player.toLowerCase());

              return (
                <li
                  key={player}
                  className="list-group-item d-grid align-items-center gap-2"
                  style={{ gridTemplateColumns: '3ch 36px minmax(0, 1fr) auto' }}
                >
                  <span className="text-end text-secondary">{index + 1}.</span>

                  <span
                    className="d-flex align-items-center justify-content-center overflow-hidden rounded-circle bg-light"
                    style={{ width: 36, height: 36 }}
                  >
                    {photoId ? (
                      <img
                        src={`https://cdn.nba.com/headshots/nba/latest/260x190/${photoId}.png`}
                        alt=""
                        width="36"
                        height="36"
                        loading="lazy"
                        style={{ objectFit: 'cover' }}
                      />
                    ) : (
                      <span aria-hidden="true">{player.charAt(0).toUpperCase()}</span>
                    )}
                  </span>

                  <span className="text-break">{player}</span>

                  <div className="d-flex align-items-center gap-1">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary"
                      style={{ width: '2rem' }}
                      aria-label={`Move ${player} up`}
                      disabled={index === 0}
                      onClick={() => movePlayer(index, -1)}
                    >
                      ↑
                    </button>

                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary"
                      style={{ width: '2rem' }}
                      aria-label={`Move ${player} down`}
                      disabled={index === players.length - 1}
                      onClick={() => movePlayer(index, 1)}
                    >
                      ↓
                    </button>

                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                      aria-label={`Remove ${player}`}
                      onClick={() => removePlayer(index)}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              );
            })}
          </ol>

          {players.length < starterPlayers.length && (
            <form className="mt-3" onSubmit={addPlayer}>
              <label htmlFor="player">Player name</label>
              <input
                id="player"
                className="form-control"
                value={playerName}
                onChange={(event) => setPlayerName(event.target.value)}
                required
              />

              <button type="submit" className="btn btn-primary mt-2">
                Add Player
              </button>
            </form>
          )}

          <button
            type="button"
            className="btn btn-success mt-3"
            onClick={saveRankings}
          >
            Save Rankings
          </button>

          <p role="status">{message}</p>
        </>
      ) : (
        <p><Link to="/">Log in</Link> to create your rankings.</p>
      )}
    </main>
  );
}