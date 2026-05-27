import { Request, Response } from 'express';
import { User, Record, UserRole } from '../models';
import { simulateDelay } from '../utils/jwt';

export class UserController {
  /**
   * GET /api/users/me
   * Return the authenticated user's profile
   */
  static async getProfile(req: Request, res: Response): Promise<void> {
    try {
      const user = await User.findOne({ userId: req.user!.userId });

      if (!user) {
        res.status(404).json({ message: 'User not found' });
        return;
      }

      res.json({ user: user.toJSON() });
    } catch (error) {
      console.error('Get profile error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  /**
   * GET /api/users/records?delay=<ms>
   * Fetch records for the authenticated user.
   * Supports `delay` query param to demonstrate async processing.
   */
  static async getRecords(req: Request, res: Response): Promise<void> {
    try {
      const delayMs = parseInt(req.query.delay as string, 10) || 0;

      // Simulate async processing delay
      if (delayMs > 0) {
        await simulateDelay(delayMs);
      }

      const records = await Record.find({ userId: req.user!.userId }).sort({
        createdAt: -1,
      });

      res.json({
        records,
        count: records.length,
        appliedDelay: Math.min(Math.max(0, delayMs), 5000),
      });
    } catch (error) {
      console.error('Get records error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  /**
   * GET /api/users
   * Admin-only: list all users
   */
  static async listUsers(_req: Request, res: Response): Promise<void> {
    try {
      const users = await User.find().sort({ createdAt: -1 });
      res.json({ users, count: users.length });
    } catch (error) {
      console.error('List users error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  /**
   * PUT /api/users/:id
   * Admin-only: update a user's details
   */
  static async updateUser(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const updates = req.body;

      // Prevent role escalation to non-existent roles
      if (updates.role && !Object.values(UserRole).includes(updates.role)) {
        res.status(400).json({ message: 'Invalid role' });
        return;
      }

      // Don't allow password updates through this endpoint
      delete updates.password;

      const user = await User.findByIdAndUpdate(id, updates, {
        new: true,
        runValidators: true,
      });

      if (!user) {
        res.status(404).json({ message: 'User not found' });
        return;
      }

      res.json({ message: 'User updated', user: user.toJSON() });
    } catch (error) {
      console.error('Update user error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  /**
   * DELETE /api/users/:id
   * Admin-only: remove a user
   */
  static async deleteUser(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const user = await User.findByIdAndDelete(id);
      if (!user) {
        res.status(404).json({ message: 'User not found' });
        return;
      }

      // Also clean up associated records
      await Record.deleteMany({ userId: user.userId });

      res.json({ message: 'User deleted successfully' });
    } catch (error) {
      console.error('Delete user error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}
