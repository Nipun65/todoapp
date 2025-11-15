import express from 'express';
import dotenv from 'dotenv';
import { validateTodo } from './src/middleware/index.ts';
import { TodosController } from './src/todos/todos.controller.ts';
import { connectDB } from './database/index.ts';

dotenv.config();
const app = express();
const routes = express.Router();
const PORT = process.env.PORT || 5000
app.use(express.json());

app.get('/',(req:Request,res:any)=> {
    res.send("todo api")
})

const todosController = new TodosController();


routes.get('/', todosController.GetTodos);           
routes.get('/:id', todosController.GetTodoById);     
routes.post('/',validateTodo, todosController.CreateTodo);        
routes.put('/:id', todosController.UpdateTodo);      
routes.delete('/:id', todosController.DeleteTodo);  


app.use('/tasks', routes);


app.listen(PORT,async (): Promise<any> => {
try {
    await connectDB();
    console.log(`server is running on port ${PORT}`);
} catch (error) {
    
}
})