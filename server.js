import express from 'express';
import cors from 'cors'
import hpp from 'hpp'
import helmet from 'helmet'
import dotenv from "dotenv"
import { xss } from 'express-xss-sanitizer'
import sequelize from './db/db.connection.js';
import bootstrap from './src/modules/index.routes.js';
import "./db/models/relation.js"

const app = express();
app.use(cors())
app.use(xss()); 
app.use(hpp()); 
app.use(helmet()); 
dotenv.config()
const PORT = 3000;


app.use(express.json());


app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the API' });
});


bootstrap(app)

async function startServer() {
    try {

    await sequelize.sync({ alter: true }); 
        console.log('Database synced: All models loaded and tables created/updated successfully.');
        
        app.listen(PORT, () => {
            console.log(`✅ Server running on http://localhost:${PORT}`);
        });
        
    } catch (error) {
        console.error('❌ Failed to start server or sync database:', error);
        process.exit(1);
    }
}

startServer();