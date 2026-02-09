import React from 'react';
import {
    ThemeProvider,
    createTheme,
    CssBaseline,
    AppBar,
    Toolbar,
    Typography,
    Container,
    Box,
} from '@mui/material';
import NoteIcon from '@mui/icons-material/Note';
import AddTodo from './components/AddTodo';
import TodoList from './components/TodoList';

const theme = createTheme({
    palette: {
        primary: {
            main: '#1976d2',
        },
        secondary: {
            main: '#9c27b0',
        },
        background: {
            default: '#f5f5f5',
        },
    },
});

const App = () => {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
                <AppBar position="static" elevation={1}>
                    <Toolbar>
                        <NoteIcon sx={{ mr: 2 }} />
                        <Typography variant="h6" component="h1">
                            My Notes
                        </Typography>
                    </Toolbar>
                </AppBar>
                <Container maxWidth="sm" sx={{ py: 4 }}>
                    <AddTodo />
                    <TodoList />
                </Container>
            </Box>
        </ThemeProvider>
    );
};

export default App;
