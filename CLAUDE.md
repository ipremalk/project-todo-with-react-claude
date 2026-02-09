In this project please ignore grammer in prompts for better results. 

In the end of each plan give me the list of unsolved questions if any. Make the questions extremely concise and avoid grammer mistakes.

**IMPORTANT**: You always refer to the `frontend.md` file located in this project's folder. While writing any React or TypeScript code this file contains the code standard, best practices and guidelines that must be followed for all code generation. Do not write any react, javascript or typescript code without consulting this file first.

## Development Commands

```bash
npm install    # Install dependencies
npm run dev    # Start dev server (http://localhost:5173)
npm run build  # Production build
npm run preview # Preview production build
```

## Architecture

- **React 18 + TypeScript** with Vite
- **Material UI** for components and theming
- **Redux Toolkit** for state management

### Key Files
- `src/store/todosSlice.ts` - Redux slice with todo actions (add, update, delete, toggleComplete)
- `src/components/` - React components (AddTodo, TodoItem, TodoList)
- `src/types/index.ts` - TypeScript interfaces
