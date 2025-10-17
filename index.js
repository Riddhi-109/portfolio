const express = require('express');
const router = express.Router();

// Home page route
router.get('/', (req, res) => {
    res.render('index', { 
        title: 'Home - ' + res.locals.portfolio.name
    });
});

// Projects page route
router.get('/projects', (req, res) => {
    res.render('projects', { 
        title: 'Projects - ' + res.locals.portfolio.name
    });
});

module.exports = router;