const express = require('express');
const router = express.Router();
const { getAPOD } = require('../controllers/nasaController');

router.get('/apod', getAPOD);

module.exports = router;
