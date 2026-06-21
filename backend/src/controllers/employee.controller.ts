import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import { prisma } from '../config/db';

export const getEmployees = async (req: Request, res: Response) => {
  try {
    const employees = await prisma.employee.findMany({ include: { role: true } });
    const safeEmployees = employees.map(({ password, ...emp }) => emp);
    res.json(safeEmployees);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch employees' });
  }
};

export const createEmployee = async (req: Request, res: Response) => {
  try {
    const { password, role_id, dateOfBirth, ...rest } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const employee = await prisma.employee.create({
      data: {
        ...rest,
        password: hashedPassword,
        dateOfBirth: new Date(dateOfBirth),
        role_id: BigInt(role_id)
      },
      include: { role: true }
    });
    res.json(employee);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create employee' });
  }
};

export const updateEmployee = async (req: Request, res: Response) => {
  try {
    const { password, role_id, dateOfBirth, ...rest } = req.body;
    
    const dataToUpdate: any = { ...rest };
    if (password) dataToUpdate.password = await bcrypt.hash(password, 10);
    if (role_id) dataToUpdate.role_id = BigInt(role_id);
    if (dateOfBirth) dataToUpdate.dateOfBirth = new Date(dateOfBirth);

    const employee = await prisma.employee.update({
      where: { id: BigInt(req.params.id as string) },
      data: dataToUpdate,
      include: { role: true }
    });
    res.json(employee);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update employee' });
  }
};

export const deleteEmployee = async (req: Request, res: Response) => {
  try {
    await prisma.employee.delete({ where: { id: BigInt(req.params.id as string) } });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete employee' });
  }
};