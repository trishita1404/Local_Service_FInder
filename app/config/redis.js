
const Redis = require('ioredis');
const config = require('./config');

// Create a new Redis instance
const redis = new Redis(config.REDIS_URL);

// Log Redis connection status
redis.on('connect', () => console.log(' Redis connected successfully'));
redis.on('error', (err) => console.error(' Redis connection error:', err));

module.exports = redis;
