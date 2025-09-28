import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { AccordionActions, Typography, Button } from "@mui/material";

export default function TodoItems({
  index,
  todo,
  deleteHandler,
  updateSatusHnadler,
  setTodoItem,
}) {
  return (
    <Accordion
      key={index}
      sx={{
        mb: 2,
        borderRadius: "16px",
        boxShadow: 3,
        "&:before": { display: "none" },
      }}>
      <AccordionSummary
        id={`panel-${index}-header`}
        expandIcon={<ExpandMoreIcon sx={{ color: "primary.main" }} />}>
        <Typography
          sx={{
            fontSize: "1.1rem",
            fontWeight: 500,
            color: todo.completed ? "text.secondary" : "text.primary",
            textDecoration: todo.completed ? "line-through" : "none",
          }}
          component="span">
          {todo.id}. {todo.todoTitle} | {todo.todoDueDate}
        </Typography>
      </AccordionSummary>
      <AccordionActions>
        <Button
          onClick={() => updateSatusHnadler(todo.id)}
          color="success"
          variant="contained"
          sx={{ borderRadius: "12px" }}>
          {todo.completed ? "Undo" : "Complete"}
        </Button>
        <Button
          onClick={() => setTodoItem(todo)}
          color="secondary"
          variant="contained"
          sx={{ borderRadius: "12px" }}
          disabled={todo.completed}>
          Edit
        </Button>
        <Button
          onClick={() => deleteHandler(todo.id)}
          color="error"
          variant="contained"
          sx={{ borderRadius: "12px" }}
          disabled={todo.completed}>
          Delete
        </Button>
      </AccordionActions>
    </Accordion>
  );
}
