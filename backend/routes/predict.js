const express = require('express');
const router = express.Router();
const { predictTransaction, predictSingleTransaction } = require('../controllers/predictController');

router.post('/', predictTransaction);
router.post('/single', predictSingleTransaction);

module.exports = router;
