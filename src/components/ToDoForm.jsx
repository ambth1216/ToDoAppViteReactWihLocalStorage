import React, { useState } from "react"
import {useDispatch} from "react-redux"
import { addToDo } from "../features/toDo/toDoSlice"

function ToDoForm(){
    const [input,setInput] = useState("")
    const dispatch = useDispatch()

    function addToDoHandler(e) {
        e.preventDefault()
        dispatch(addToDo(input))
        setInput("")
    }

    return(
         <form  className="flex mt-1" onSubmit={addToDoHandler}>
            <input
                type="text"
                placeholder="Write Todo..."
                className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
                value = {input}
                onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="rounded-r-lg px-3 py-1 bg-green-600 text-white shrink-0">
                Add
            </button>
        </form>
    )
}

export default ToDoForm