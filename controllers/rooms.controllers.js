const db = require('../models');

const Room = db.rooms;
const Theater = db.theaters;

exports.getAll = (req, res) => {
    Room.findAll().then(data => {
        res.send(data);
    })
}

exports.getById = (req, res) => {
    const id = req.params.id;
    Room.findByPk(id,{
        include: Theater
    }).then(data => {
        res.send(data);
    })
}