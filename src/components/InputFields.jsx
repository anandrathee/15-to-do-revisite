import React from 'react'
import Button from './Button'

const InputFields = ({todoData, setTodoData, handleSubmit}) => {


    
  return (
     <form onSubmit={handleSubmit} className='flex items-center justify-center gap-2'>
      <input 
        value={todoData.todo}
        onChange={(e)=> setTodoData(prev => ({...prev, todo: e.target.value}))} 
        className='border h-8 rounded pl-2' 
        type="text" 
        placeholder='Enter Todo here' 
      />
      <input 
        value={todoData.date}
        onChange={(e)=> setTodoData(prev => ({...prev, date: e.target.value}))} 
        className='border h-8 rounded' 
        type="date" 
      />
      <Button text={"ADD"} style="bg-green-600 px-3 py-1 rounded-md text-white"/>
    </form>
  )
}

export default InputFields