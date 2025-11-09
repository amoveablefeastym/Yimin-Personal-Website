const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.render('learning', { title: 'Learning' });
});

module.exports = router;