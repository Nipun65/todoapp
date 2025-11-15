import { QueryTypes } from "sequelize";
import sequelize from "../../database/index.ts";

export class TodosService {
    
    public static getAllTodos = async (status?: string): Promise<any> => {
        let query = 'SELECT * FROM todos';
        const replacements: any = {};

        if (status) {
            query += ' WHERE status = :status';
            replacements.status = status;
        }

        query += ' ORDER BY created_at DESC';

        const [results] = await sequelize.query(query, {
            replacements,
            type: QueryTypes.SELECT as any
        });

        return results;
    }

    public static getTodoById = async (id: string) => {
        const [result] = await sequelize.query(
            'SELECT * FROM todos WHERE id = :id',
            {
                replacements: { id },
                type: QueryTypes.SELECT as any
            }
        );
        return result;
    }

    public static createTodo = async (data: { title: string; description: string; status?: string; dueDate: string }) => {
        const status = data.status || 'To-Do';
        const date = new Date(data.dueDate);

        const [result] = await sequelize.query(
            `INSERT INTO todos (title, description, status, due_date, created_at, updated_at) 
             VALUES (:title, :description, :status, :due_date, NOW(), NOW()) 
             RETURNING *`,
            {
                replacements: {
                    title: data.title,
                    description: data.description,
                    status: status,
                    due_date: date
                },
                type: QueryTypes.INSERT as any
            }
        );
        return result;
    }

    public static updateTodo = async (id: string, data: { title?: string; description?: string; status?: string; dueDate?: Date }) => {
        const updates: string[] = [];
        const replacements: any = { id };

        if (data.title !== undefined) {
            updates.push('title = :title');
            replacements.title = data.title;
        }
        if (data.description !== undefined) {
            updates.push('description = :description');
            replacements.description = data.description;
        }
        if (data.status !== undefined) {
            updates.push('status = :status');
            replacements.status = data.status;
        }
        if (data.dueDate !== undefined) {
            updates.push('due_date = :due_date');
            replacements.due_date = data.dueDate;
        }

        if (updates.length === 0) {
            return this.getTodoById(id);
        }

        updates.push('updated_at = NOW()');

        const query = `UPDATE todos SET ${updates.join(', ')} WHERE id = :id RETURNING *`;

        const [result] = await sequelize.query(query, {
            replacements,
            type: QueryTypes.UPDATE as any
        });

        return result;
    }

    public static deleteTodo = async (id: string) => {
        const todo = await this.getTodoById(id);
        if (!todo) return null;

        await sequelize.query('DELETE FROM todos WHERE id = :id', {
            replacements: { id },
            type: QueryTypes.DELETE as any
        });

        return todo;
    }
}