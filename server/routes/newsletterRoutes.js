const express = require('express');
const router = express.Router();
const Newsletter = require('../model/Newsletter');

// POST - Subscribe
router.post('/subscribe', async (req, res) => {
  const { email } = req.body;

  try {
    const existing = await Newsletter.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: 'Already subscribed' });
    }

    const subscriber = new Newsletter({ email });
    await subscriber.save();

    res.status(200).json({ message: 'Subscription successful' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

module.exports = router;

