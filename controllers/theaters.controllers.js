const db = require('../models');

const Theater = db.theaters;

exports.getAll = (req, res) => {
    Theater.findAll().then(data => {
        res.send(data);
    })
}

exports.getById = (req, res) => {
    const id = req.params.id;
    Theater.findByPk(id).then(data => {
        res.send(data);
    })
}