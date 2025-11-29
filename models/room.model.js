module.exports = (db) => {
    const Sequelize  = db.Sequelize;
    const Room = db.sequelize.define(
        'rooms',
        {
            name: {
                type: Sequelize.STRING
            },
            theaterId: {
                type: Sequelize.INTEGER
            }
            
        },
        {
            underscored: true,
            timestamps: false
        }
    );

    return Room;
}
