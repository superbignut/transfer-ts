

function TodoItem ({todo, toggleTodo, deleteTodo} : any) {
    return(
        <li className="w-60 h-20 p-6 bg-amber-300 flex" style={{textDecoration : todo.completed ? 'line-through' : 'none'}}>
            {todo.text}
            <button onClick={()=>toggleTodo(todo.id)}>切换</button>
            <button onClick={()=>deleteTodo(todo.id)}>删除</button>
        </li>
    ) 
}

export default TodoItem