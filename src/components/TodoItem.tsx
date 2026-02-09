import React, { useState } from 'react';
import {
    Card,
    CardContent,
    Typography,
    IconButton,
    Box,
    Checkbox,
    TextField,
    Stack,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import { useDispatch } from 'react-redux';
import { updateTodo, deleteTodo, toggleComplete } from '../store/todosSlice';
import { Todo } from '../types';

interface TodoItemProps {
    todo: Todo;
}

const TodoItem = ({ todo }: TodoItemProps) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(todo.title);
    const [editDescription, setEditDescription] = useState(todo.description);
    const dispatch = useDispatch();

    const handleSave = () => {
        if (editTitle.trim()) {
            dispatch(updateTodo({
                id: todo.id,
                title: editTitle.trim(),
                description: editDescription.trim(),
            }));
            setIsEditing(false);
        }
    };

    const handleCancel = () => {
        setEditTitle(todo.title);
        setEditDescription(todo.description);
        setIsEditing(false);
    };

    const handleDelete = () => {
        dispatch(deleteTodo(todo.id));
    };

    const handleToggleComplete = () => {
        dispatch(toggleComplete(todo.id));
    };

    return (
        <Card
            sx={{
                mb: 2,
                opacity: todo.completed ? 0.7 : 1,
                bgcolor: todo.completed ? 'action.hover' : 'background.paper',
            }}
        >
            <CardContent>
                {isEditing ? (
                    <Box>
                        <TextField
                            fullWidth
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                            label="Title"
                            size="small"
                            sx={{ mb: 1 }}
                        />
                        <TextField
                            fullWidth
                            value={editDescription}
                            onChange={(e) => setEditDescription(e.target.value)}
                            label="Description"
                            size="small"
                            multiline
                            rows={2}
                            sx={{ mb: 1 }}
                        />
                        <Stack direction="row" spacing={1}>
                            <IconButton color="primary" onClick={handleSave}>
                                <SaveIcon />
                            </IconButton>
                            <IconButton color="error" onClick={handleCancel}>
                                <CancelIcon />
                            </IconButton>
                        </Stack>
                    </Box>
                ) : (
                    <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                        <Checkbox
                            checked={todo.completed}
                            onChange={handleToggleComplete}
                            sx={{ mt: -1, ml: -1 }}
                        />
                        <Box sx={{ flexGrow: 1 }}>
                            <Typography
                                variant="h6"
                                sx={{
                                    textDecoration: todo.completed ? 'line-through' : 'none',
                                    color: todo.completed ? 'text.secondary' : 'text.primary',
                                }}
                            >
                                {todo.title}
                            </Typography>
                            {todo.description && (
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{
                                        textDecoration: todo.completed ? 'line-through' : 'none',
                                        mt: 0.5,
                                    }}
                                >
                                    {todo.description}
                                </Typography>
                            )}
                        </Box>
                        <Stack direction="row">
                            <IconButton
                                size="small"
                                onClick={() => setIsEditing(true)}
                                color="primary"
                            >
                                <EditIcon />
                            </IconButton>
                            <IconButton
                                size="small"
                                onClick={handleDelete}
                                color="error"
                            >
                                <DeleteIcon />
                            </IconButton>
                        </Stack>
                    </Box>
                )}
            </CardContent>
        </Card>
    );
};

export default TodoItem;
