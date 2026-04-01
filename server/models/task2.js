module.exports= (Sequelize,DataTypes)=>{
    const task2= Sequelize.define("task2",{
        book:{
            type:DataTypes.STRING,
            allowNull:false,

        },
      title:{
        type:DataTypes.STRING,
        allowNull:false,
      } ,
number:{
    type:DataTypes.STRING,
    allowNull:false,
}

    })
    return task2

}

