const db = require('../models');

const Movie = db.movies;
const Genre = db.genres;

exports.getAll = (req, res) => {
    Movie.findAll().then(data => {
        res.send(data);
    })
}

exports.getById = (req, res) => {
    const id = req.params.id;
    Movie.findByPk(id,{
        include: Genre
    }).then(data => {
        res.send(data);
    })
}