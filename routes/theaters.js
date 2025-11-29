const theaters = require('../controllers/theaters.controllers');

module.exports = app => {
    var router = require('express').Router();

    /* GET theaters listing. */
    router.get('/', theaters.getAll);

    /* GET single theater. */
    router.get('/:id', theaters.getById);

    app.use('/api/theaters', router);

}