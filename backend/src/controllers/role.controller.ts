import { Request, Response } from 'express';
import { prisma } from '../config/db';

export const getRoles = async (req: Request, res: Response) => {
  try {
    const roles = await prisma.userRole.findMany();
    res.json(roles);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch roles' });
  }
};

export const createRole = async (req: Request, res: Response) => {
  try {
    const role = await prisma.userRole.create({ data: req.body });
    res.json(role);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create role' });
  }
};

export const updateRole = async (req: Request, res: Response) => {
  try {
    const { role_id, created_at, ...updateData } = req.body;
    const role = await prisma.userRole.update({
      where: { role_id: BigInt(req.params.id as string) },
      data: updateData
    });
    res.json(role);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update role' });
  }
};

export const deleteRole = async (req: Request, res: Response) => {
  try {
    await prisma.userRole.delete({ where: { role_id: BigInt(req.params.id as string) } });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete role' });
  }
};