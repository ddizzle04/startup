import React from 'react';

export function About() {
  const [quote, setQuote] = React.useState(null);
  const [error, setError] = React.useState(false);

  React.useEffect(() => {
    async function loadQuote() {
      try {
        const response = await fetch('https://quote.cs260.click');

        if (response.ok) {
          setQuote(await response.json());
        } else {
          setError(true);
        }
      } catch {
        setError(true);
      }
    }

    loadQuote();
  }, []);

  return (
    <main className="container">
      <h2>About</h2>

      <section className="mt-4">
        <h3>Random Quote</h3>

        {quote ? (
          <figure>
            <blockquote>{quote.quote}</blockquote>
            {quote.author && <figcaption>{quote.author}</figcaption>}
          </figure>
        ) : (
          <p>{error ? 'Quote unavailable right now.' : 'Loading quote…'}</p>
        )}
      </section>
    </main>
  );
}