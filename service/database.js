const { MongoClient } = require('mongodb');
const config = require('./dbConfig.json');

const username = encodeURIComponent(config.userName);
const password = encodeURIComponent(config.password);
const client = new MongoClient(
  `mongodb+srv://${username}:${password}@${config.hostname}`
);

const db = client.db('nbaRanker');

const starterPlayers = require('./starterPlayers.json');
const starterBallotWeight = 10;

async function getCommunityRankings() {
  const ballots = await db.collection('rankings').find({}).toArray();
  const totals = new Map();

  starterPlayers.forEach((player, index) => {
    totals.set(player.toLowerCase(), {
      player,
      total: (index + 1) * starterBallotWeight,
      count: 0,
    });
  });

  for (const { players } of ballots) {
    players.forEach((player, index) => {
      const key = player.toLowerCase();

      if (!totals.has(key)) {
        totals.set(key, {
          player,
          total: (starterPlayers.length + 1) * starterBallotWeight,
          count: 0,
        });
      }

      const entry = totals.get(key);
      entry.total += index + 1;
      entry.count += 1;
    });
  }

  return Array.from(totals.values(), ({ player, total, count }) => ({
    player,
    average: total / (starterBallotWeight + count),
    count,
  }))
    .sort((a, b) =>
      a.average - b.average ||
      b.count - a.count ||
      a.player.localeCompare(b.player)
    )
    .slice(0, starterPlayers.length);
}

async function connectDatabase() {
  await client.connect();
  await db.command({ ping: 1 });
}

async function seedCommunityVotes(startingVotes) {
  const collection = db.collection('communityVotes');

  for (const [player, count] of Object.entries(startingVotes)) {
    await collection.updateOne(
      { _id: player },
      { $setOnInsert: { count } },
      { upsert: true }
    );
  }
}

async function getCommunityVotes() {
  const rows = await db.collection('communityVotes').find().toArray();
  return Object.fromEntries(rows.map((row) => [row._id, row.count]));
}

async function addCommunityVote(player) {
  await db.collection('communityVotes').updateOne(
    { _id: player },
    { $inc: { count: 1 } }
  );
}

async function createUser(username, passwordHash) {
  await db.collection('users').insertOne({
    _id: username,
    passwordHash,
  });
}

async function findUser(username) {
  return db.collection('users').findOne({ _id: username });
}

async function saveUserRankings(username, players) {
  await db.collection('rankings').updateOne(
    { _id: username },
    { $set: { players } },
    { upsert: true }
  );
}

async function getCommunityRankings() {
  const lists = await db.collection('rankings').find().toArray();
  const totals = new Map();

  for (const { players } of lists) {
    players.forEach((player, index) => {
      const key = player.toLowerCase();
      const total = totals.get(key) || { player, sum: 0, count: 0 };

      total.sum += index + 1;
      total.count += 1;
      totals.set(key, total);
    });
  }

  return Array.from(totals.values(), ({ player, sum, count }) => ({
    player,
    average: sum / count,
    count,
  }))
    .sort((a, b) =>
      a.average - b.average || b.count - a.count || a.player.localeCompare(b.player)
    )
    .slice(0, 25);
}

module.exports = {
  db,
  connectDatabase,
  seedCommunityVotes,
  getCommunityVotes,
  addCommunityVote,
  createUser,
  findUser,
  saveUserRankings,
  getCommunityRankings,
};