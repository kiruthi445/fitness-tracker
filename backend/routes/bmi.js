const express = require('express');
const router = express.Router();
const BMIRecord = require('../models/BMIRecord');
const auth = require('../middleware/auth');

// All routes protected
router.use(auth);

// Create BMI record
router.post('/', async (req, res) => {
  try {
    const { weight, height, bmi, description } = req.body;
    if (weight == null || height == null || bmi == null) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    const rec = new BMIRecord({ user: req.userId, weight, height, bmi, description });
    await rec.save();
    res.status(201).json(rec);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get BMI records for logged-in user
router.get('/', async (req, res) => {
  try {
    const recs = await BMIRecord.find({ user: req.userId }).sort({ createdAt: 1 });
    res.json(recs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete a BMI record (only if it belongs to the user)
router.delete('/:id', async (req, res) => {
  try {
    const rec = await BMIRecord.findOne({ _id: req.params.id, user: req.userId });
    if (!rec) return res.status(404).json({ message: 'Not found' });
    await rec.deleteOne();
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
