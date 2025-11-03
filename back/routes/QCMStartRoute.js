const express = require('express');
const router = express.Router();

// route pour commencer le QCM
router.get('/', (req, res) => {
    res.json({ message: 'QCM commencé' });
});

module.exports = router;