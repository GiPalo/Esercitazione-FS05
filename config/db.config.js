const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
    'mind_cinema',
    'root',
    '',
    {
        dialect: 'mariadb',
        //logging: false
    },
);

const db = {
    sequelize,
    Sequelize
}

module.exports = db;