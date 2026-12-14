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

module.exports = { db, connectDatabase, seedCommunityVotes };