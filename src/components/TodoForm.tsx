import { useState } from "react"
interface TodoFormProps {
  onAddTask: (title: string) => void;
}
function TodoForm(props: TodoFormProps){
const [task, setTask] = useState("")
function handleSubmit(event: React.SubmitEvent<HTMLFormElement>){
    event.preventDefault()
    props.onAddTask(task)
    setTask("")   
}
    return(
            <form onSubmit={handleSubmit} className="todo-form">
            <input
            type="text"
            placeholder="enter a new task..."
            value={task}
            onChange={(event) => setTask(event.target.value)}
            />
            <button type="submit">
                Add task
            </button>
        </form>
    )
}
export default TodoForm