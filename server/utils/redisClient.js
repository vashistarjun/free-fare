// utils/redisClient.js
const { createClient } = require('redis');

const redisUrl = process.env.REDIS_URL || undefined;
const redisOptions = {};

if (process.env.REDIS_HOST) {
  redisOptions.socket = {
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT ? Number(process.env.REDIS_PORT) : 6379,
  };
  if (process.env.REDIS_PASSWORD) redisOptions.password = process.env.REDIS_PASSWORD;
}

const client = createClient(redisUrl ? { url: redisUrl } : redisOptions);

client.on('error', (err) => console.error('Redis Client Error', err));
client.on('connect', () => console.log('Redis connecting...'));
client.on('ready', () => console.log('Redis ready'));

async function connectRedis() {
  if (!client.isOpen) {
    await client.connect();
  }
}

module.exports = { client, connectRedis };
