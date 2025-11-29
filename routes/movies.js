const movies = require('../controllers/movies.controllers');

module.exports = app => {
    var router = require('express').Router();

    /* GET movies listing. */
    router.get('/', movies.getAll);

    /* GET single movie. */
    router.get('/:id', movies.getById);

    app.use('/api/movies', router);

}