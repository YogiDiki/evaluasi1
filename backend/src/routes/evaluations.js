const express = require('express');
const router = express.Router();

const { Evaluation } = require('../models');

router.get('/', async (req, res) => {
  try {
    const evaluations = await Evaluation.findAll({ order: [['createdAt', 'DESC']] });
    res.json(evaluations);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch evaluations' });
  }
});

router.post('/', async (req, res) => {
  try {
    const data = req.body;
    const created = await Evaluation.create(data);
    res.status(201).json(created);
  } catch (error) {
    res.status(400).json({ error: 'Failed to create evaluation', details: error.message });
  }
});

module.exports = router;


