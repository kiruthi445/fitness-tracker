const express = require('express');
const router = express.Router();
const Workout = require('../models/Workout');
const auth = require('../middleware/auth');

// All routes protected
router.use(auth);

// Create workout
router.post('/', async (req, res) => {
  try {
    const { exercise, subType, category, duration } = req.body;
    if (!exercise || !duration) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    const workout = new Workout({ user: req.userId, exercise, subType, category, duration });
    await workout.save();
    res.status(201).json(workout);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all workouts for logged-in user
router.get('/', async (req, res) => {
  try {
    const workouts = await Workout.find({ user: req.userId }).sort({ date: -1 });
    res.json(workouts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete a workout (only if it belongs to the user)
router.delete('/:id', async (req, res) => {
  try {
    const workout = await Workout.findOne({ _id: req.params.id, user: req.userId });
    if (!workout) return res.status(404).json({ message: 'Not found' });
    await workout.deleteOne();
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
