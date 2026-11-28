import express from'express'
import { getUser } from '../controller/userController.js';
import { getStatus } from '../controller/aiStatusCheck.js';
export const userRouter  = express.Router();

userRouter.post('/enter',getUser);
userRouter.get("/aiStatus/:user",getStatus);


