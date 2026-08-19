import Router from 'express';
import { UsersController } from '../Controllers/userControllers.js';

const router = Router();

router.get('/user', UsersController.getUserByID);
router.post('/Create', UsersController.createUser);

export default router;