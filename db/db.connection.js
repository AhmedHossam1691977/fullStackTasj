import { Sequelize } from 'sequelize';
import mysql from 'mysql2/promise'; 


const DB_NAME = 'tests';
const DB_USER = 'root';
const DB_PASS = 'قخخف123';
const DB_HOST = 'localhost';
const DB_DIALECT = 'mysql';

async function ensureDatabaseExists() {
    let connection;
    try {
        
        connection = await mysql.createConnection({
            host: DB_HOST,
            user: DB_USER,
            password: DB_PASS
        });

        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\`;`);
        console.log(`Database '${DB_NAME}' ensured to exist.`);

    } catch (error) {
        console.error('Error ensuring database exists:', error.message);
    
        throw new Error(`Failed to ensure database '${DB_NAME}' exists: ${error.message}`);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}


const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
    host: DB_HOST,
    dialect: DB_DIALECT,
    logging: false,
});

async function connectAndSync() {
    try {
        await ensureDatabaseExists();
        await sequelize.authenticate();
        console.log('Sequelize connection has been established successfully.');
    } catch (error) {
        console.error('Unable to connect or sync the database:', error);
    }
}


connectAndSync(); 

export default sequelize;