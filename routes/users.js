module.exports = app => {
    var router = require('express').Router();

    router.get('/', (req, res) => {ù
        res.send({error: 'not implemented yet'});
    });

    app.use('/users', router);

}