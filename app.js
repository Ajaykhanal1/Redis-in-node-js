const express = require('express');
const redis = require('redis');

const app = express();   // ✅ app defined here
const PORT = 3000;

// Redis client
const client = redis.createClient();

client.connect(); // required in new redis versions

app.get('/users', async (req, res) => {

  const cachedData = await client.get('users');

  if (cachedData) {
    console.log('From Redis');
    return res.json(JSON.parse(cachedData));
  }

  // Fake DB data
  const users = [
    { id: 1, name: 'Ram' },
    { id: 2, name: 'Shyam' }
  ];

  await client.setEx('users', 60, JSON.stringify(users));
  console.log('From Database');

  res.json(users);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
