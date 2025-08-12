const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser'); // Add this
const connectDB = require('./src/config/db');

// Routes
const rootRoute = require('./src/routes/root.route');
const authRoute = require('./src/routes/authRoutes');
const matchRoute = require('./src/routes/match.route');
const searchRoute = require('./src/routes/search.route');
const userRoute=require('./src/routes/userRoutes');
const userReactionsRoute=require('./src/routes/userActions');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(cookieParser()); // Add this


app.use("/uploads", express.static("uploads"));

// Routes
app.use('/', rootRoute);
app.use('/api/auth', authRoute);
app.use('/api/matches', matchRoute);
app.use('/api/search', searchRoute);
app.use('/api/users',userRoute);
app.use('/api/userActions',userReactionsRoute);

// Connect to Database and Start Server
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () =>
    console.log(`🚀 Server running on port ${PORT}`)
  );
});
