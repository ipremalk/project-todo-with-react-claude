import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Todo } from '../types';

interface TodosState {
    items: Todo[];
}

const initialState: TodosState = {
    items: [],
};

const todosSlice = createSlice({
    name: 'todos',
    initialState,
    reducers: {
        addTodo: (state, action: PayloadAction<{ title: string; description: string }>) => {
            const newTodo: Todo = {
                id: crypto.randomUUID(),
                title: action.payload.title,
                description: action.payload.description,
                completed: false,
                createdAt: Date.now(),
            };
            state.items.unshift(newTodo);
        },
        updateTodo: (state, action: PayloadAction<{ id: string; title: string; description: string }>) => {
            const todo = state.items.find(item => item.id === action.payload.id);
            if (todo) {
                todo.title = action.payload.title;
                todo.description = action.payload.description;
            }
        },
        deleteTodo: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter(item => item.id !== action.payload);
        },
        toggleComplete: (state, action: PayloadAction<string>) => {
            const todo = state.items.find(item => item.id === action.payload);
            if (todo) {
                todo.completed = !todo.completed;
            }
        },
    },
});

export const { addTodo, updateTodo, deleteTodo, toggleComplete } = todosSlice.actions;
export default todosSlice.reducer;
