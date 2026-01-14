import React from 'react'
import Button from "./Button"

const ListToDo = ({data, deleteTodo}) => {
  return (
    <div className='w-full space-y-2'>
      {data.length ? (
        data.map((elem) => (
          <div key={elem.id} className='flex items-center justify-between w-full h-12 border rounded p-2 bg-gray-50'>
            <p className='flex-1'>{elem.todo}</p>
            <p className='text-sm text-gray-500 w-24'>{elem.date}</p>
            <Button 
              text={"Delete"} 
              style="bg-red-600 text-white px-3 py-1 rounded-md text-center" 
              onClick={() => deleteTodo(elem.id)}
            />
          </div>
        ))
      ) : (
        <p className='text-gray-500 text-center w-full'>No Todo Found</p>
      )}
    </div>
  )
}

export default ListToDo