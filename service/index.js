const express = require('express');

const app = express();
const port = process.argv.length > 2 ? Number(process.argv[2]) : 4000;

app.use(express.json());
app.use(express.static('public'));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.listen(port, () => {
  console.log(`NBA Player Ranker service listening on port ${port}`);
});