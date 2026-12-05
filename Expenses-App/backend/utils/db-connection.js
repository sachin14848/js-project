const {Sequelize} = require('sequelize')

const sequelize = new Sequelize('expense', 'root', 'root123', {
    host: 'localhost',
    dialect: 'mysql',
});

(async ()=> {
    try {
        await sequelize.authenticate()
        console.log('Database connected successfully!');
    } catch (error) {
        console.log("Error connecting database ", error)
    }
})();

module.exports = sequelize;