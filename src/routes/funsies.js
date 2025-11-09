const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.render('funsies', { title: 'Funsies' });
});

module.exports = router;