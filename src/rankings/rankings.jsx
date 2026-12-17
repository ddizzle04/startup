import React from 'react';
import { Link } from 'react-router-dom';
import starterPlayers from '../../service/starterPlayers.json';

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

export { starterPlayers };

export const photoIds = new Map(
  Object.entries(starterPlayerPhotos).map(([name, id]) => [
    name.toLowerCase(),
    id,
  ])
);

export function PlayerPhoto({ player }) {
  const id = photoIds.get(player.toLowerCase());
  const [photoFailed, setPhotoFailed] = React.useState(false);

  if (!id || photoFailed) {
    return (
      <span
        className="d-inline-flex align-items-center justify-content-center rounded bg-light text-secondary"
        style={{ width: 52, height: 38 }}
        aria-hidden="true"
      >
        {player.charAt(0).toUpperCase()}
      </span>
    );
  }

  return (
    <img
      src={`https://cdn.nba.com/headshots/nba/latest/260x190/${id}.png`}
      alt=""
      width={52}
      height={38}
      loading="lazy"
      onError={() => setPhotoFailed(true)}
    />
  );
}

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
      // Use the starter list if browser storage is unavailable.
    }

    return [...starterPlayers];
  });

  const [playerName, setPlayerName] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [saving, setSaving] = React.useState(false);
  const hasOpenSpots = players.length < starterPlayers.length;

  function addPlayer(event) {
    event.preventDefault();
    const name = playerName.trim();

    if (!name || !hasOpenSpots) return;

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

  async function saveRankings() {
    setSaving(true);
    setMessage('');

    try {
      const response = await fetch('/api/rankings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ players }),
      });

      const body = await response.json();

      if (!response.ok) {
        setMessage(body.msg || body.message || 'Could not save your rankings.');
        return;
      }

      const savedPlayers = Array.isArray(body.players) ? body.players : players;
      setPlayers(savedPlayers);

      try {
        localStorage.setItem(storageKey, JSON.stringify(savedPlayers));
        setMessage('Rankings saved.');
      } catch {
        setMessage('Rankings submitted. Browser storage is unavailable for Compare.');
      }
    } catch {
      setMessage('Could not save your rankings.');
    } finally {
      setSaving(false);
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

          {hasOpenSpots && (
            <button
              type="button"
              className="btn btn-outline-primary mb-3"
              onClick={fillOpenSpots}
              disabled={saving}
            >
              {players.length === 0 ? 'Load Starter Rankings' : 'Fill Open Spots'}
            </button>
          )}

          <ol
            className="list-group list-unstyled"
            role="list"
            style={{ maxWidth: '32rem' }}
          >
            {players.map((player, index) => (
              <li
                key={player}
                className="list-group-item d-grid align-items-center gap-2"
                style={{ gridTemplateColumns: '3ch 52px minmax(0, 1fr) auto' }}
              >
                <span className="text-end text-secondary">{index + 1}.</span>
                <PlayerPhoto player={player} />
                <span className="text-break">{player}</span>

                <div className="d-flex align-items-center gap-1">
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary"
                    style={{ width: '2rem' }}
                    aria-label={`Move ${player} up`}
                    disabled={saving || index === 0}
                    onClick={() => movePlayer(index, -1)}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary"
                    style={{ width: '2rem' }}
                    aria-label={`Move ${player} down`}
                    disabled={saving || index === players.length - 1}
                    onClick={() => movePlayer(index, 1)}
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    aria-label={`Remove ${player}`}
                    disabled={saving}
                    onClick={() => removePlayer(index)}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ol>

          {hasOpenSpots && (
            <form className="mt-3" onSubmit={addPlayer}>
              <label htmlFor="player">Player name</label>
              <input
                id="player"
                className="form-control"
                value={playerName}
                onChange={(event) => setPlayerName(event.target.value)}
                disabled={saving}
                required
              />
              <button type="submit" className="btn btn-primary mt-2" disabled={saving}>
                Add Player
              </button>
            </form>
          )}

          <button
            type="button"
            className="btn btn-success mt-3"
            onClick={saveRankings}
            disabled={saving}
          >
            {saving ? 'Saving…' : 'Save Rankings'}
          </button>

          <p role="status">{message}</p>
        </>
      ) : (
        <p><Link to="/">Log in</Link> to create your rankings.</p>
      )}
    </main>
  );
}