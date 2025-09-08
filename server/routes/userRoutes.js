import express from 'express';
import { askToAssistant, getCurrentUser } from '../controllers/userControllers.js';
import { isAuth } from '../middleware/authMiddleware.js';
import { updateAssistant } from '../controllers/userControllers.js';

const userRouter = express.Router();

userRouter.get("/current",isAuth,getCurrentUser);

userRouter.post("/update",isAuth,updateAssistant);
userRouter.post("/asktoassistant",isAuth,askToAssistant)

export default userRouter;
