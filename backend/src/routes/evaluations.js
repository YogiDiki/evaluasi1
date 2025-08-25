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

    // Normalize Indonesian Likert labels to ENUM values expected by DB
    const likertFields = [
      'mgmtCapable',
      'mgmtExplains',
      'mgmtMotivates',
      'mgmtCommunicates',
      'mgmtSupports',
      'mgmtListens',
      'mgmtDecisions',
      'mgmtResources',
      'mgmtRecognition',
      'mgmtWorklife',
      'mgmtConflict',
      'mgmtVision',
      'mgmtTrust',
      'mgmtFairness',
    ];
    const mapping = {
      'Sangat Setuju': 'Strongly Agree',
      'Setuju': 'Agree',
      'Netral': 'Neutral',
      'Tidak Setuju': 'Disagree',
      'Sangat Tidak Setuju': 'Strongly Disagree',
    };
    for (const field of likertFields) {
      if (data[field] && mapping[data[field]]) {
        data[field] = mapping[data[field]];
      }
    }

    const created = await Evaluation.create(data);
    res.status(201).json(created);
  } catch (error) {
    res.status(400).json({ error: 'Failed to create evaluation', details: error.message });
  }
});

module.exports = router;


