// function Profile(){
//   return(
//     <div>
//       <h2>sanan</h2>
//       <p>developer</p>
//       <p>learned typescript and react</p>
//     </div>
//   )


//   return(
//   <div>
//     <h1>my react app</h1>
//     <Profile />
//   </div>
//   )}

// function App(){
// const username = "Sanan"
// const role = "Frontend Developer"
// const year = 2026
// return (
//   <div>
// <h1>welcome,{username}</h1>
//   <p>Role: {role}</p>
//   <p>Learning React in {year}</p>
//   </div>
// )}
// export default App
import { useState,useEffect} from "react"
import type { Todo } from "./types/todo"
import TodoForm from "./components/TodoForm"
import TodoList from "./components/TodoList"
function App() {
const [tasks, setTasks] = useState<Todo[]>(() => {
 const savedTasks = localStorage.getItem("tasks")
   return savedTasks ? JSON.parse(savedTasks) : [];
});
 useEffect(() => {
 localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);
 function addTask(title: string) {
   const newTask: Todo = {
    id: Date.now(),
    title: title,
    completed: false
    }
   setTasks([...tasks, newTask])
  }

function toggleTask(id: number) {
  setTasks(
    tasks.map((task) => {
     if (task.id === id) {
      return{ ...task,
        completed: !task.completed
      }
    }
        return task;
    })
  )
}
function deleteTask(id:number){
   setTasks(
  tasks.filter((task) => task.id !== id)
)
  }
  return (
    <div className="app">
      <div className="todo-container">
      <h1>Todo App</h1>
        <p className="sub-heading">make your daily goals and tasks.</p>
       <TodoForm onAddTask={addTask} /> 
       <TodoList tasks={tasks} 
       onToggle={toggleTask}
         onDelete={deleteTask}/>
         </div>
    </div>
  )
}


export default App