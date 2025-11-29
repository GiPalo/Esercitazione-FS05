module.exports = (db) => {
    const Sequelize  = db.Sequelize;
    const Screening = db.sequelize.define(
        'screenings',
        {
            movieId: {
                type: Sequelize.INTEGER
            },
            roomId: {
                type: Sequelize.INTEGER
            },
            basePrice: {
                type: Sequelize.STRING
            },
            startAt: {
                type: Sequelize.STRING
            }
        },
        {
            underscored: true,
            timestamps: false
        }
    );

    return Screening;
}
