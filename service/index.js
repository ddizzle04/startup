const express = require('express');
const cookieParser = require('cookie-parser');
const bcrypt = require('bcryptjs');
const { randomUUID } = require('node:crypto');
const path = require('node:path');
const {
  connectDatabase,
  seedCommunityVotes,
  getCommunityVotes,
  addCommunityVote,
  createUser,
  findUser,
} = require('./database');
const http = require('node:http');
const { WebSocketServer, WebSocket } = require('ws');

const app = express();
const port = process.argv.length > 2 ? Number(process.argv[2]) : 4000;
const publicDir = path.join(__dirname, 'public');

const sessions = new Map();
const authCookie = 'nbaRankerToken';

const communityVotes = {
  'Shai Gilgeous-Alexander': 150,
  'LeBron James': 135,
  'Jayson Tatum': 100,
};

app.set('trust proxy', 'loopback');
app.use(express.json());
app.use(cookieParser());
app.use(express.static(publicDir));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

function startSession(req, res, username) {
  sessions.delete(req.cookies[authCookie]);

  const token = randomUUID();
  sessions.set(token, username);

  res.cookie(authCookie, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: req.secure,
  });

  res.json({ username });
}

function readCredentials(body) {
  const username = typeof body?.username === 'string' ? body.username.trim() : '';
  const password = typeof body?.password === 'string' ? body.password : '';

  if (!username || !password || Buffer.byteLength(password, 'utf8') > 72) {
    return null;
  }

  return { username, password };
}

app.post('/api/auth/create', async (req, res) => {
  const credentials = readCredentials(req.body);
  if (!credentials) {
    return res.status(400).json({ msg: 'Enter a username and a password up to 72 bytes.' });
  }

  const { username, password } = credentials;
  const passwordHash = await bcrypt.hash(password, 10);

  try {
    await createUser(username, passwordHash);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ msg: 'That username is already taken.' });
    }
    throw error;
  }

  startSession(req, res, username);
});

app.post('/api/auth/login', async (req, res) => {
  const credentials = readCredentials(req.body);
  if (!credentials) {
    return res.status(400).json({ msg: 'Enter a username and a password up to 72 bytes.' });
  }

  const { username, password } = credentials;
  const user = await findUser(username);

  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({ msg: 'Invalid username or password.' });
  }

  startSession(req, res, username);
});

app.get('/api/auth/session', (req, res) => {
  const username = sessions.get(req.cookies[authCookie]);
  if (!username) {
    return res.status(401).json({ msg: 'Please log in.' });
  }

  res.json({ username });
});

app.delete('/api/auth/logout', (req, res) => {
  sessions.delete(req.cookies[authCookie]);
  res.clearCookie(authCookie);
  res.status(204).end();
});

app.get('/api/community/votes', async (_req, res) => {
  res.json(await getCommunityVotes());
});

app.post('/api/community/votes', async (req, res) => {
  if (!sessions.has(req.cookies[authCookie])) {
    return res.status(401).json({ msg: 'Log in before voting.' });
  }

  const player = req.body?.player;
  if (typeof player !== 'string' || !Object.hasOwn(communityVotes, player)) {
    return res.status(400).json({ msg: 'Choose a player from the list.' });
  }

    await addCommunityVote(player);
  const votes = await getCommunityVotes();
  const message = JSON.stringify({ type: 'communityVotes', votes });

  for (const socket of webSocketServer.clients) {
    if (socket.readyState === WebSocket.OPEN) {
      socket.send(message);
    }
  }

  res.json(votes);
});

app.get(['/', '/rankings', '/community', '/compare', '/about'], (_req, res) => {
  res.sendFile('index.html', { root: publicDir });
});

const server = http.createServer(app);
const webSocketServer = new WebSocketServer({ server, path: '/ws' });

webSocketServer.on('connection', async (socket) => {
  try {
    const votes = await getCommunityVotes();

    if (socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify({ type: 'communityVotes', votes }));
    }
  } catch {
    socket.close(1011, 'Could not load community votes');
  }
});

async function start() {
  try {
    await connectDatabase();
    await seedCommunityVotes(communityVotes);
    console.log('Connected to MongoDB');

    server.listen(port, () => {
      console.log(`NBA Player Ranker service listening on port ${port}`);
    });
  } catch (error) {
    console.error(`Could not initialize MongoDB (${error.name}).`);
    process.exit(1);
  }
}

start();