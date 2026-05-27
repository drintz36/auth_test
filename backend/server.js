import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import authRoutes from './routes/auth.js';
import User from './models/User.js';
import sequelize from './config/db.js';
import OTP from "./models/OTP.js";

dotenv.config()

const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true
}))


app.use(express.json());
app.use(cookieParser());

// relationship first
User.hasMany(OTP);
OTP.belongsTo(User);

try {
    await sequelize.sync({ alter: true });
    console.log('Database synced');
} catch (error) {
    console.error('Database sync error:', error);
}
 
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
    res.send('Hello')
});

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
    console.log(`server is running on port 3002`);
})