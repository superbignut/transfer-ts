import { useState } from "react"


interface AddTodoProps {
    addTodo: (text: string) => void
}

function AddTodo ({addTodo}: AddTodoProps){
    const [text, setText] = useState('')
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if(text.trim() === '') {
            return
        }
        addTodo(text)
        setText('')

        fetch("https://api.example.com/data")
            .then((response) => response.json())
            .then((data) => console.log("API 响应:", data))
            .catch((error) => console.error("请求失败:", error));
    }


    return (
        <form onSubmit={handleSubmit}>
            <input 
                type='text'
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button>新建事项</button>
        </form>
    )
    
}

export default AddTodo