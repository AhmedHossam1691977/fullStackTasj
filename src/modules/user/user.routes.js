// routes/user.js
import express from 'express';
import { getAllUsers, loginUser, registerUser } from './user.controller.js';
const authRouter = express.Router();

authRouter.route('/register')
.post( registerUser);
authRouter
.post('/login', loginUser);

authRouter.route('/')
.get(getAllUsers);
export default authRouter;
