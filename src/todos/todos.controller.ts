import { TodosService } from "./todos.services.ts";

export class TodosController {

    public GetTodos = async (req: any, res: any) => {
        try {
            const { status } = req.query;
            const todos = await TodosService.getAllTodos(status);
            res.status(200).json({ success: true, count: Array.isArray(todos) ? todos.length : 0, data: todos });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Error fetching todos' });
        }
    }

    public GetTodoById = async (req: any, res: any) => {
        try {
            const todo = await TodosService.getTodoById(req.params.id);
            if (!todo) {
                return res.status(404).json({ success: false, message: 'Todo not found' });
            }
            res.status(200).json({ success: true, data: todo });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Error fetching todo' });
        }
    }

    public CreateTodo = async (req: any, res: any) => {
        try {
            const { title, description, status, dueDate } = req.body;

            if (!title?.trim() || !description?.trim() || !dueDate) {
                return res.status(400).json({ success: false, message: 'Title, description, and due date are required' });
            }

            const newTodo = await TodosService.createTodo({ title, description, status, dueDate: new Date(dueDate) });
            res.status(201).json({ success: true, message: 'Todo created', data: newTodo });
        } catch (error) {
            console.log(error)
            res.status(500).json({ success: false, message: 'Error creating todo' });
        }
    }

    public UpdateTodo = async (req: any, res: any) => {
        try {
            const { title, description, status, dueDate } = req.body;
            const updates: any = {};

            if (title !== undefined) updates.title = title;
            if (description !== undefined) updates.description = description;
            if (status !== undefined) updates.status = status;
            if (dueDate !== undefined) updates.dueDate = new Date(dueDate);

            const updatedTodo = await TodosService.updateTodo(req.params.id, updates);
            if (!updatedTodo) {
                return res.status(404).json({ success: false, message: 'Todo not found' });
            }
            res.status(200).json({ success: true, message: 'Todo updated', data: updatedTodo });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Error updating todo' });
        }
    }

    public DeleteTodo = async (req: any, res: any) => {
        try {
            const deletedTodo = await TodosService.deleteTodo(req.params.id);
            if (!deletedTodo) {
                return res.status(404).json({ success: false, message: 'Todo not found' });
            }
            res.status(200).json({ success: true, message: 'Todo deleted', data: deletedTodo });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Error deleting todo' });
        }
    }
}
