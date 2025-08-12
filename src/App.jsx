import { use, useState } from "react"

export default function App(){

  const[title,setTitle] = useState('');
  const localTodos = localStorage.getItem('todos') 
  const [todos,setTodos] = useState(JSON.parse(localTodos)|| []);

  const addTodo =() =>{
  const newTodo = {title,completed:false } 
  const updatedTodo = [...todos,newTodo]
  setTodos(updatedTodo);
  localStorage.setItem('todos',JSON.stringify(updatedTodo))
  setTitle('')

  }
 
    


const markDone = (todoItem) =>{
  console.log(todoItem);
  const updatedTodos = todos.map((todoElement)=>{
    if(todoElement.title === todoItem.title){
      return {title:todoElement.title,completed:true}
    }
    return todoElement;
  })

  setTodos(updatedTodos);
    localStorage.setItem('todos',JSON.stringify(updatedTodos))
  
  
}

   

  return (
    <div className="main-wrapper">
<h1 className ="title">React Todos</h1>

<div className="todos">
    
    <div className="create-todo" >
      <input
      value={title}
      onChange={(e)=>setTitle(e.target.value)} type="text" placeholder="Enter todo title" />
        <button onClick={addTodo}>Add now</button>

          <button onClick={()=> {
            localStorage.clear()
            setTodos([])
          }}>Clear todos</button>
    </div>

{todos?.map((todo) =>(

<div key={todo.title} className="todos-item" >
  <h2 style={{textDecoration:todo.completed ? 'line-through':''}}>{todo.title}</h2>
  <button onClick={()=>markDone(todo)} className="todo-btn">
    {todo.completed? 'Completed':'Mark done'}</button>
  </div>
))}
  

  
</div>

    </div>

    
  )
}