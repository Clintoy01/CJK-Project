import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import { prisma } from '../config/db';

export const login = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'Please provide username and password' });
    }

    const employee = await prisma.employee.findUnique({
      where: { username },
      include: { role: true },
    });

    if (!employee) {
      return res.status(401).json({ success: false, message: 'Invalid username or password' });
    }

    let isMatch = false;
    if (employee.password.startsWith('$2')) {
      isMatch = await bcrypt.compare(password, employee.password);
    } else {
      isMatch = password === employee.password;
    }

    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid username or password' });
    }

    // Simple pseudo-token generated for now
    const token = Buffer.from(`${employee.username}:${Date.now()}:${Math.random()}`).toString('base64');

    return res.json({
      success: true,
      token,
      user: {
        id: employee.id,
        username: employee.username,
        firstName: employee.firstName,
        lastName: employee.lastName,
        role: employee.role?.roleName || 'Employee',
        avatar: (employee.firstName.charAt(0) + employee.lastName.charAt(0)).toUpperCase(),
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};