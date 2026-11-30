import type { Todo } from "../types/todo"
interface TodoItemProps{
task: Todo;
onToggle: (id: number) => void;
onDelete: (id: number) => void;
}
function TodoItem({ task, onToggle, onDelete }: TodoItemProps) {
  return (
    <li className="todo-item">
      <div className="todo-content">
     <input type="checkbox"  
     checked={task.completed}
     onChange={() => onToggle(task.id)}
     />
     <span className={task.completed ?"completed": ""}>{task.title}</span>
     </div>
     <button className="delete-btn" onClick={() => onDelete(task.id)}>
          Delete </button>

    </li>
   
  )
}

export default TodoItem