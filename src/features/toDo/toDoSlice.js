import {createSlice,nanoid} from "@reduxjs/toolkit"

const initialState = {
    todos: []
}

export const toDoSlice = createSlice({
    name: "todo",
    initialState,
    reducers:{
        addToDo: (state, action) => {
            const todo = {
                id: nanoid(),
                text: action.payload,
                complete: false
            }
            state.todos.push(todo)
        },

        deleteToDo: (state,action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload)
        },

        toggleComplete: (state, action) => {
            const todo = state.todos.find((todo) => todo.id === action.payload)
            if (todo) {
                todo.completed = !todo.completed
            }
        },

       updateToDo: (state, action) => {
            // Find the todo by its id
            const todo = state.todos.find((todo) => todo.id === action.payload.id)
            
            // If the todo is found, update its text
            if (todo) {
                todo.text = action.payload.text
            }
        }
    }
})

export const {addToDo, deleteToDo, toggleComplete, updateToDo} = toDoSlice.actions

export default toDoSlice.reducer