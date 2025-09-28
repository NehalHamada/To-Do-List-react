import "./App.css";
import { useState } from "react";
import {
  Badge,
  Box,
  Button,
  createTheme,
  CssBaseline,
  Grid,
  ThemeProvider,
  Typography,
} from "@mui/material";
import MailIcon from "@mui/icons-material/Mail";
import TodoForm from "./components/TodoForm";
import ListComponent from "./components/ListComponent";

const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#9c27b0" }, // purple
    secondary: { main: "#ab47bc" }, // lighter purple
    background: { default: "#f3e5f5", paper: "#ffffff" },
  },
  typography: {
    fontFamily: "Poppins, sans-serif",
    h3: { fontWeight: 700, color: "#6a1b9a" },
    h5: { fontWeight: 600, color: "#7b1fa2" },
  },
});

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#ce93d8" }, // light purple
    secondary: { main: "#ba68c8" },
    background: { default: "#1a1a1a", paper: "#2c2c2c" },
  },
  typography: {
    fontFamily: "Poppins, sans-serif",
    h3: { fontWeight: 700, color: "#e1bee7" },
    h5: { fontWeight: 600, color: "#f3e5f5" },
  },
});

const dummy_todo_data = [
  {
    id: 1,
    todoTitle: "First Todo",
    completed: false,
    todoDueDate: "2025-04-15T15:30",
  },
  {
    id: 2,
    todoTitle: "Second Todo",
    completed: false,
    todoDueDate: "2025-04-15T15:30",
  },
  {
    id: 3,
    todoTitle: "Third Todo",
    completed: true,
    todoDueDate: "2025-04-15T15:30",
  },
  {
    id: 4,
    todoTitle: "Fourth Todo",
    completed: true,
    todoDueDate: "2025-04-15T15:30",
  },
  {
    id: 5,
    todoTitle: "Fifth Todo",
    completed: false,
    todoDueDate: "2025-04-15T15:30",
  },
];

const initialTodo = {
  id: 0,
  todoTitle: "",
  completed: false,
  todoDueDate: "2025-04-15T15:30",
};

function App() {
  const [changeTheme, setChangeTheme] = useState(false);
  const [todoList, setTodoList] = useState(dummy_todo_data);
  const [todoItemObject, setTodoItemObject] = useState(initialTodo);

  const handleChangeTheme = () => setChangeTheme(!changeTheme);

  const generateNewId = () => {
    let maxId = 0;
    for (let i = 0; i < todoList.length; i++) {
      if (todoList[i].id > maxId) maxId = todoList[i].id;
    }
    return ++maxId;
  };

  const handleSubmit = () => {
    if (todoItemObject.id !== 0) {
      const modifiedList = todoList.map((todo) =>
        todo.id === todoItemObject.id
          ? {
              ...todo,
              todoTitle: todoItemObject.todoTitle,
              todoDueDate: todoItemObject.todoDueDate,
            }
          : todo
      );
      setTodoList(modifiedList);
    } else {
      setTodoList([...todoList, { ...todoItemObject, id: generateNewId() }]);
    }
    setTodoItemObject(initialTodo);
  };

  const deleteHandler = (id) => {
    const newTodoListAfterDelete = todoList
      .filter((item) => item.id !== id)
      .map((item, index) => ({ ...item, id: index + 1 }));
    setTodoList(newTodoListAfterDelete);
  };

  const updateSatusHnadler = (id) => {
    const updatedList = todoList.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodoList(updatedList);
  };

  return (
    <ThemeProvider theme={changeTheme ? darkTheme : lightTheme}>
      <CssBaseline />
      <Box
        sx={{
          p: 3,
          textAlign: "center",
          background: "linear-gradient(135deg, #9c27b0, #7b1fa2)",
        }}>
        <Button
          variant="contained"
          color="secondary"
          onClick={handleChangeTheme}
          sx={{ borderRadius: "20px", fontWeight: "bold" }}>
          Toggle To {changeTheme ? "Light" : "Dark"} Theme
        </Button>
      </Box>
      <Grid sx={{ p: 3 }}>
        <Grid
          xs={12}
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 3,
          }}>
          <Typography variant="h3" gutterBottom>
            To Do App
          </Typography>
          <Badge
            badgeContent={todoList.length}
            color="secondary"
            sx={{
              "& .MuiBadge-badge": {
                fontSize: "1rem",
                height: 24,
                minWidth: 24,
              },
            }}>
            <MailIcon color="primary" fontSize="large" />
          </Badge>
        </Grid>
        {/* form */}
        <TodoForm
          handleSubmit={handleSubmit}
          todoItem={todoItemObject}
          setTodoItem={setTodoItemObject}
        />
        {/* lists */}
        <Grid item xs={12}>
          <ListComponent
            setTodoItem={setTodoItemObject}
            deleteHandler={deleteHandler}
            updateSatusHnadler={updateSatusHnadler}
            title="Pending"
            todoList={todoList.filter((item) => !item.completed)}
          />
          <ListComponent
            updateSatusHnadler={updateSatusHnadler}
            title="Complete"
            todoList={todoList.filter((item) => item.completed)}
          />
        </Grid>
      </Grid>
    </ThemeProvider>
  );
}

export default App;
