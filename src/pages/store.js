import {configureStore} from "@reduxjs/toolkit"
import {toDoSlice } from "../features/toDo/toDoSlice"

function loadFromLocalStorage(){
    try {
        const browserTodos = localStorage.getItem("todos")
        if(browserTodos === null) return undefined
        return {todos: JSON.parse(browserTodos)}
    } catch (error) {
        console.warn("Cannot load the to Do data", error)
    }
}

function storeToLocalStorage(state){
    try {
        localStorage.setItem("todos", JSON.stringify(state.todos))
    } catch (error) {
        console.warn("Cound not store data in localstorage", error)
    }
}

export const store = configureStore({
    reducer: toDoSlice.reducer,
    preloadedState: loadFromLocalStorage()
})

store.subscribe(() => {
    storeToLocalStorage(store.getState())
})