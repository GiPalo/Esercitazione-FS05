module.exports = (db) => {
    const Sequelize  = db.Sequelize;
    const Genre = db.sequelize.define(
        'genres',
        {
            name: {
                type: Sequelize.STRING
            }
        },
        {
            underscored: true,
            timestamps: false
        }
    );

    return Genre;
}
