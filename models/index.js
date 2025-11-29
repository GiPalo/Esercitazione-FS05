const db = require('../config/db.config');
const rooms = require('../routes/rooms');

db.movies = require('./movie.model')(db);
db.genres = require('./genre.model')(db);
db.theaters = require('./theater.model')(db);
db.rooms = require('./room.model')(db);
db.screenings = require('./screening.model')(db);

db.genres.belongsToMany(db.movies, {through: 'movies_genres'});
db.movies.belongsToMany(db.genres, {through: 'movies_genres'});
//
db.rooms.belongsTo(db.theaters);
db.theaters.hasMany(db.rooms);
//
db.movies.hasMany(db.screenings);
db.screenings.belongsTo(db.movies);
db.rooms.belongsToMany(db.screenings);
db.screenings.belongsToMany(db.rooms);
//
//db.seats



db.rooms.findAll({
    include: db.theaters
}).then(data => console.log(data));

/*
db.movies.findAll().then(data => {
    console.log(data);
})
*/

module.exports = db;