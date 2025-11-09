const express = require('express');
const router = express.Router();

const aboutRouter = require('./about');
const learningRouter = require('./learning');
const projectsRouter = require('./projects');
const funsiesRouter = require('./funsies');
const blogsRouter = require('./blogs');

router.use('/about', aboutRouter);
router.use('/learning', learningRouter);
router.use('/projects', projectsRouter);
router.use('/funsies', funsiesRouter);
router.use('/blogs', blogsRouter);

router.get('/', (req, res) => {
    res.redirect('/about');
});

module.exports = router;