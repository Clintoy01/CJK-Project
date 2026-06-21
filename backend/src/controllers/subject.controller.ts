import { Request, Response } from 'express';
import { prisma } from '../config/db';

// GET /api/subjects
export const getSubjects = async (req: Request, res: Response) => {
  try {
    const subjects = await prisma.subject.findMany({
      orderBy: { subjectCode: 'asc' },
    });
    res.json(subjects);
  } catch (error: any) {
    console.error('❌ getSubjects error:', error);
    res.status(500).json({ error: 'Failed to fetch subjects', detail: error?.message });
  }
};

// POST /api/subjects
export const createSubject = async (req: Request, res: Response) => {
  try {
    const { subjectCode, subjectName, description, units } = req.body;
    const subject = await prisma.subject.create({
      data: {
        subjectCode,
        subjectName,
        description,
        units: parseInt(units),
      },
    });
    res.json(subject);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create subject' });
  }
};

// PUT /api/subjects/:id
export const updateSubject = async (req: Request, res: Response) => {
  try {
    const { id, created_at, updated_at, ...updateData } = req.body;
    const subject = await prisma.subject.update({
      where: { id: BigInt(req.params.id) },
      data: {
        ...updateData,
        units: parseInt(updateData.units),
      },
    });
    res.json(subject);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update subject' });
  }
};

// DELETE /api/subjects/:id
export const deleteSubject = async (req: Request, res: Response) => {
  try {
    await prisma.subject.delete({
      where: { id: BigInt(req.params.id) },
    });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete subject' });
  }
};
