import { Request, Response } from 'express';
import { User, UserRole } from '../models';
import { signToken } from '../utils/jwt';

export class AuthController {
  /**
   * POST /api/auth/login
   * Authenticate user with userId + password + role
   */
  static async login(req: Request, res: Response): Promise<void> {
    try {
      const { userId, password, role } = req.body;

      if (!userId || !password || !role) {
        res.status(400).json({ message: 'userId, password, and role are required' });
        return;
      }

      // Validate role value
      if (!Object.values(UserRole).includes(role)) {
        res.status(400).json({ message: 'Invalid role specified' });
        return;
      }

      // Find user and explicitly select password field
      const user = await User.findOne({ userId }).select('+password');

      if (!user) {
        res.status(401).json({ message: 'Invalid credentials' });
        return;
      }

      // Check password
      const isMatch = await user.comparePassword(password);
      if (!isMatch) {
        res.status(401).json({ message: 'Invalid credentials' });
        return;
      }

      // Verify role matches
      if (user.role !== role) {
        res.status(403).json({ message: 'Role mismatch for this account' });
        return;
      }

      // Update last login timestamp
      user.lastLogin = new Date();
      await user.save();

      const token = signToken({
        sub: user._id.toString(),
        userId: user.userId,
        role: user.role,
      });

      res.json({
        message: 'Login successful',
        token,
        user: user.toJSON(),
      });
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  /**
   * POST /api/auth/register
   * Admin-only: create a new user account
   */
  static async register(req: Request, res: Response): Promise<void> {
    try {
      const { userId, email, password, firstName, lastName, role, department } =
        req.body;

      // Check for existing user
      const existing = await User.findOne({
        $or: [{ userId }, { email }],
      });

      if (existing) {
        res.status(409).json({ message: 'User ID or email already exists' });
        return;
      }

      const user = await User.create({
        userId,
        email,
        password,
        firstName,
        lastName,
        role: role || UserRole.GENERAL,
        department: department || 'General',
      });

      res.status(201).json({
        message: 'User created successfully',
        user: user.toJSON(),
      });
    } catch (error) {
      console.error('Registration error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}
