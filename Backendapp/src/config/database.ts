import { Sequelize } from 'sequelize'

const sequelize = new Sequelize(
    'backendapp',
    'root',
    '',
    {
        host: 'localhost',
        dialect: 'mysql'
    }
)

export default sequelize