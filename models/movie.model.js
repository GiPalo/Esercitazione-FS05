module.exports = (db) => {
    const Sequelize  = db.Sequelize;
    const Movie = db.sequelize.define(
        'movies',
        {
            title: {
                type: Sequelize.STRING
            },
            originalTitle: {
                type: Sequelize.STRING
            },
            duration: {
                type: Sequelize.INTEGER
            },
            poster: {
                type: Sequelize.STRING
            }
        },
        {
            underscored: true,
            timestamps: false
        }
    );

    return Movie;
}
