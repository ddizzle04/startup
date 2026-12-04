
import React from 'react';

export function Home() {
  return (
    <main className="container">
      <h2 className="mb-3">Welcome to NBA Player Ranker</h2>

      <p>
        Rank your favorite NBA players and compare your rankings
        with other fans.
      </p>

      <h3>Login</h3>

      <form>
        <label htmlFor="username">Username:</label>
        <input
          type="text"
          id="username"
          name="username"
          className="form-control"
        />

        <label htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          name="password"
          className="form-control"
        />

        <button type="button" className="btn btn-primary">
          Login
        </button>

        <button type="button" className="btn btn-secondary">
          Create Account
        </button>
      </form>

      <p>Current user: Guest</p>
    </main>
  );
}
