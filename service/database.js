const { MongoClient } = require('mongodb');
const config = require('./dbConfig.json');

const username = encodeURIComponent(config.userName);
const password = encodeURIComponent(config.password);
const client = new MongoClient(
  `mongodb+srv://${username}:${password}@${config.hostname}`
);

const db = client.db('nbaRanker');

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

module.exports = {
  db,
  connectDatabase,
  seedCommunityVotes,
  getCommunityVotes,
  addCommunityVote,
  createUser,
  findUser,
};