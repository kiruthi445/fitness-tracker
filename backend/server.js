const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// connect to mongodb
const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/fitness-tracker';
mongoose
  .connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error', err));

// route modules
const authRoutes = require('./routes/auth');
const workoutRoutes = require('./routes/workouts');
const bmiRoutes = require('./routes/bmi');

app.use('/api/auth', authRoutes);
app.use('/api/workouts', workoutRoutes);
app.use('/api/bmi', bmiRoutes);

// Basic route
app.get('/', (req, res) => {
  res.send('Fitness Tracker Backend is running');
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
