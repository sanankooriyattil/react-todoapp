import type { Todo } from "../types/todo"
import TodoItem from "./TodoItem"
interface TodoListProps {
  tasks: Todo[];
   onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}
function TodoList(props: TodoListProps){
    return(
        <div>
            <ul>
            {props.tasks.map((task) => (
           <TodoItem
                key={task.id}
                task={task}
                onToggle={props.onToggle}
                onDelete={props.onDelete}
                />
             ))}
         
                
            </ul>
        </div>
    )
}
export default TodoList