module.exports = (Sequelize,DataTypes)=> {
const Users  = Sequelize.define("Users",{
    Name:{
        type:DataTypes.STRING,
        allowNull:false
    },
    Email:{
        type:DataTypes.STRING,
        allowNull:false,

    },
    Password:{
type:DataTypes.STRING,  
allowNull:false
 }
 

})
return Users
}