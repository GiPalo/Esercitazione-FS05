const db = require('../models');

const Screening = db.screenings;
const Movie = db.movies;
const Room = db.rooms;

exports.getAll = (req, res) => {
    Screening.findAll().then(data => {
        res.send(data);
    })
}

exports.getById = (req, res) => {
    const id = req.params.id;
    Screening.findByPk(id,{
        include: [Movie , Room]

    }).then(data => {
        res.send(data);
    })
}