const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const { errorHandler } = require("./middlewares/errorMiddleware");
const { apiLimiter } = require("./middlewares/rateMiddleware");
const { connectRedis } = require('./utils/redisClient');
const redis = require("redis");
const client = redis.createClient();
client.connect();



dotenv.config();
connectDB();
connectRedis().catch(err => {
  console.error('Failed to connect to Redis', err);
});
const app = express();
app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true, 
}));

app.use(apiLimiter);
app.use("/uploads", express.static("uploads"));
app.use("/api", require("./routes/publicRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/items", require("./routes/itemRoutes"));
app.use("/api/requests", require("./routes/requestRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));

app.use(errorHandler);

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
