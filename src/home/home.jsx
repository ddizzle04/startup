import React, { useState } from 'react';

export function Home({ userName, onUserChange }) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleLogin(event) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const action = event.nativeEvent.submitter?.value || 'login';

    setError('');
    setBusy(true);

    try {
      const response = await fetch(`/api/auth/${action}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: form.get('username').trim(),
          password: form.get('password'),
        }),
      });

      const body = await response.json();

      if (response.ok) {
        onUserChange(body.username);
      } else {
        setError(body.msg || 'Login or registration failed.');
      }
    } catch {
      setError('Could not reach the server. Try again.');
    } finally {
      setBusy(false);
    }
  }

  async function handleLogout() {
    setError('');
    setBusy(true);

    try {
      const response = await fetch('/api/auth/logout', {
        method: 'DELETE',
      });

      if (response.ok) {
        onUserChange('');
      } else {
        setError('Could not log out. Try again.');
      }
    } catch {
      setError('Could not reach the server. Try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="container">
      <h2 className="mb-3">Welcome to NBA Player Ranker</h2>

      <p>
        Rank your favorite NBA players and compare your rankings
        with other fans.
      </p>

      <a
        className="btn btn-outline-secondary mb-3"
        href="https://github.com/ddizzle04/startup"
      >
        View GitHub Repository
      </a>

      {userName ? (
        <button
          type="button"
          className="btn btn-secondary"
          onClick={handleLogout}
          disabled={busy}
        >
          Logout
        </button>
      ) : (
        <>
          <h3>Login</h3>

          <form onSubmit={handleLogin}>
            <label htmlFor="username">Username:</label>
            <input
              type="text"
              id="username"
              name="username"
              className="form-control"
              required
            />

            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              name="password"
              className="form-control"
              required
            />

            <button
              type="submit"
              value="login"
              className="btn btn-primary"
              disabled={busy}
            >
              Login
            </button>

            <button
              type="submit"
              value="create"
              className="btn btn-secondary"
              disabled={busy}
            >
              Create Account
            </button>
          </form>
        </>
      )}

      {error && <p className="text-danger" role="alert">{error}</p>}
      <p>Current user: {userName || 'Guest'}</p>
    </main>
  );
}