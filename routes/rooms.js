const rooms = require('../controllers/rooms.controllers');

module.exports = app => {
    var router = require('express').Router();

    /* GET rooms listing. */
    router.get('/', rooms.getAll);

    /* GET single room. */
    router.get('/:id', rooms.getById);

    app.use('/api/rooms', router);

}