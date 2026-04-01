module.exports = (Sequelize,DataTypes) => {
    const Tasks = Sequelize.define("Tasks",{
        Title:{
            type:DataTypes.STRING,
            allowNull:false
        },
         Description:{
            type:DataTypes.STRING,
            allowNull:false
        }
    });
    return Tasks;
};