module.exports = (db) => {
    const Sequelize  = db.Sequelize;
    const Seat = db.sequelize.define(
        'seats',
        {
            level: {
                type: Sequelize.STRING
            },
            code: {
                type: Sequelize.STRING
            },
            roomId: {
                type: Sequelize.INTEGER
            }
        },
        {
            underscored: true,
            timestamps: false
        }
    );

    return Seat;
}
