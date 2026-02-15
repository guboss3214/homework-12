import { Router } from 'express';
import { UserController } from '../controllers/userController';
import { validateCreateUser, validateUpdateUser, validateId } from '../middleware/validation';

const router = Router();
const userController = new UserController();

router.get('/', userController.getAuthor.bind(userController));
router.get('/users', userController.getAllUsers.bind(userController));
router.post('/users', validateCreateUser, userController.createUser.bind(userController));
router.patch('/users/:id', validateId, validateUpdateUser, userController.updateUser.bind(userController));
router.delete('/users/:id', validateId, userController.deleteUser.bind(userController));

export default router;