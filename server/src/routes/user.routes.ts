import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = Router();

// Protected routes (any authenticated user)
router.get('/me', authenticate, UserController.getProfile);
router.get('/records', authenticate, UserController.getRecords);

// Admin-only routes
router.get('/', authenticate, authorize('Admin'), UserController.listUsers);
router.put('/:id', authenticate, authorize('Admin'), UserController.updateUser);
router.delete('/:id', authenticate, authorize('Admin'), UserController.deleteUser);

export default router;
