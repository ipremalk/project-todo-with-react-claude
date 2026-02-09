import React, { useState } from 'react';
import { Box, TextField, Button, Paper } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useDispatch } from 'react-redux';
import { addTodo } from '../store/todosSlice';

const AddTodo = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const dispatch = useDispatch();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (title.trim()) {
            dispatch(addTodo({ title: title.trim(), description: description.trim() }));
            setTitle('');
            setDescription('');
        }
    };

    return (
        <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
            <Box component="form" onSubmit={handleSubmit}>
                <TextField
                    fullWidth
                    label="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    sx={{ mb: 2 }}
                    size="medium"
                />
                <TextField
                    fullWidth
                    label="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    multiline
                    rows={2}
                    sx={{ mb: 2 }}
                />
                <Button
                    type="submit"
                    variant="contained"
                    startIcon={<AddIcon />}
                    disabled={!title.trim()}
                    fullWidth
                    size="large"
                >
                    Add Note
                </Button>
            </Box>
        </Paper>
    );
};

export default AddTodo;
