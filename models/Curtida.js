module.exports = (sequelize, DataTypes) => {
    const Curtida = sequelize.define('Curtida', {
        deId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        paraId: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    });

    return Curtida;
};
