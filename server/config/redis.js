const redis = require("redis");

const client = redis.createClient();

client.on("error", (err) => {
    console.error("Redis Error: ", err);
});

client.connect();  // redis v4 me connect() required hota hai

module.exports = client;
