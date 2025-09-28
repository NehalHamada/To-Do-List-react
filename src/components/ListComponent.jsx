import { Typography, Box } from "@mui/material";
import TodoItems from "./TodoItems";

export default function ListComponent({
  title,
  todoList,
  deleteHandler,
  updateSatusHnadler,
  setTodoItem,
}) {
  if (todoList.length === 0) return null;
  return (
    <Box sx={{ mt: 4 }}>
      <Typography
        variant="h5"
        gutterBottom
        sx={{ textAlign: "center", fontWeight: "bold", mb: 2 }}>
        {title} Tasks
      </Typography>
      {todoList.map((todo, index) => (
        <TodoItems
          todo={todo}
          key={index}
          deleteHandler={deleteHandler}
          updateSatusHnadler={updateSatusHnadler}
          setTodoItem={setTodoItem}
        />
      ))}
    </Box>
  );
}
