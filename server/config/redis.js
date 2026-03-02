const { createClient } = require('redis');

let client;

const initRedis = async () => {
  try {
    client = createClient({
      socket: {
        host: process.env.REDIS_HOST || 'localhost',
        port: process.env.REDIS_PORT || 6379,
      },
    });
    client.on('error', (err) => console.error('Redis Error:', err));
    await client.connect();
    console.log('Redis Connected');
  } catch (error) {
    console.error('Redis connection failed:', error.message);
  }
};

const getRedis = () => client;

module.exports = { initRedis, getRedis };