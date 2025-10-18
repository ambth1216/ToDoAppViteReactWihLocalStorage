import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from "react-redux";
import TodoItem from './ToDoItem'; 

function ToDoItems(){
    // Select the list of todos
    // const [todos, setTodos] = useState([useSelector(state => state.todos)])
    let todos = useSelector(state => state.todos)
    // let dispatch = useDispatch()
    console.log(todos)

    // useEffect(() => {
    //     let btodos = JSON.parse(localStorage.getItem("todos"))
    //     console.log(btodos)
    //     console.log(typeof btodos)

    //     if(btodos){
    //         // setTodos(btodos)
    //         // dispatch(todos)
    //         todos = btodos
    //         console.log("21: ", todos)
    //     }
    // }, [])

    // useEffect(() => {
    //     localStorage.setItem("todos", JSON.stringify(todos))
    // }, [todos])

    return(
        <div className='w-full'>
            {
                todos.map((todo) => (
                   <div key={todo.id} className='w-full'>
                     <TodoItem todo={todo} />
                   </div>
                ))
            }
        </div>
    );
}

export default ToDoItems