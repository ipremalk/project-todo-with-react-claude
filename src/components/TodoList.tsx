import React from 'react';
import { Box, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import TodoItem from './TodoItem';

const TodoList = () => {
    const todos = useSelector((state: RootState) => state.todos.items);

    if (todos.length === 0) {
        return (
            <Box sx={{ textAlign: 'center', py: 4 }}>
                <Typography variant="body1" color="text.secondary">
                    No notes yet. Add your first note above!
                </Typography>
            </Box>
        );
    }

    return (
        <Box>
            {todos.map((todo) => (
                <TodoItem key={todo.id} todo={todo} />
            ))}
        </Box>
    );
};

export default TodoList;
