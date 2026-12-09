import React from 'react';

export function Home({ userName, onUserChange }) {
  function handleLogin(event) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const enteredName = form.get('username').trim();

    if (enteredName) {
      onUserChange(enteredName);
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
          onClick={() => onUserChange('')}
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

            <button type="submit" className="btn btn-primary">
              Login
            </button>

            <button type="submit" className="btn btn-secondary">
              Create Account
            </button>
          </form>
        </>
      )}

      <p>Current user: {userName || 'Guest'}</p>
    </main>
  );
}