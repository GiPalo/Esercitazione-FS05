module.exports = (db) => {
    const Sequelize  = db.Sequelize;
    const Theater = db.sequelize.define(
        'theaters',
        {
            name: {
                type: Sequelize.STRING
            },
            city: {
                type: Sequelize.STRING
            },
            address: {
                type: Sequelize.STRING
            }
        },
        {
            underscored: true,
            timestamps: false
        }
    );

    return Theater;
}
