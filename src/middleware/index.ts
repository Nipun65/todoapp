import type { Request, Response, NextFunction } from 'express';

export const validateTodo = (req: Request, res: Response, next: NextFunction) => {
    const { title, description, dueDate } = req.body;
    
    if (!title?.trim()) {
        return res.status(400).json({ success: false, message: 'Title is required' });
    }
    if (!description?.trim()) {
        return res.status(400).json({ success: false, message: 'Description is required' });
    }
    if (!dueDate) {
        return res.status(400).json({ success: false, message: 'Due date is required' });
    }
    
    next();
}