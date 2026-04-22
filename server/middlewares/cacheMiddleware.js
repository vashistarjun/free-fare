const redis = require("redis");
const client = redis.createClient();

client.connect(); // connect redis

module.exports = function (seconds) {
    return async function (req, res, next) {
        try {
            const key = req.originalUrl;

            const cached = await client.get(key);
            if (cached) {
                return res.status(200).json(JSON.parse(cached));
            }

            // overwrite res.json
            const originalJson = res.json;
            res.json = async function (data) {
                await client.setEx(key, seconds, JSON.stringify(data));
                return originalJson.call(this, data);
            };

            next();
        } catch (err) {
            console.error("Cache middleware error:", err);
            next();
        }
    };
};
