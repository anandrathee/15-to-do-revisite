import React, { useState } from 'react'
import InputFields from './components/InputFields'
import ListToDo from './components/ListToDo'

const App = () => {
  const [todoData, setTodoData] = useState({todo: "", date: ""})
  const [data, setData] = useState([])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (todoData.todo.trim()) {  // Prevent empty todos
      setData(prev => [...prev, {...todoData, id: Date.now()}])  // Add unique ID
      setTodoData({todo: "", date: ""})  // Clear form
    }
  }

  const deleteTodo = (id) => {
    setData(prev => prev.filter(item => item.id !== id))
  }

  return (
    <>
      <div className='w-96 h-auto flex flex-col items-center justify-center gap-4 pl-20'>
        <h1 className='text-2xl font-bold'>Todo App</h1>
        <InputFields todoData={todoData} setTodoData={setTodoData} handleSubmit={handleSubmit} />
        <ListToDo data={data} deleteTodo={deleteTodo} />
      </div>
    </>
  )
}

export default App
