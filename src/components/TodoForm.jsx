import React from "react";
import { Box, Button, Grid, Paper } from "@mui/material";
import TextField from "@mui/material/TextField";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import dayjs from "dayjs";

export default function TodoForm({ todoItem, setTodoItem, handleSubmit }) {
  const inputChangeHandler = (name, value) => {
    setTodoItem({ ...todoItem, [name]: value });
  };

  return (
    <Grid item xs={12}>
      <Paper elevation={4} sx={{ p: 3, borderRadius: "20px" }}>
        <Box
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
          component="form"
          sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <TextField
            value={todoItem.todoTitle}
            onChange={(e) => inputChangeHandler("todoTitle", e.target.value)}
            id="standard-basic"
            label="To Do Title"
            variant="outlined"
            fullWidth
          />
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DemoContainer components={["DateTimePicker"]}>
              <DateTimePicker
                value={
                  todoItem.todoDueDate ? dayjs(todoItem.todoDueDate) : null
                }
                onChange={(newValue) =>
                  inputChangeHandler(
                    "todoDueDate",
                    newValue ? newValue.toISOString() : ""
                  )
                }
                label="Due to"
              />
            </DemoContainer>
          </LocalizationProvider>
          <Button
            fullWidth
            variant="contained"
            color="primary"
            type="submit"
            sx={{ borderRadius: "12px", fontWeight: "bold" }}>
            {todoItem.id !== 0 ? "Edit" : "Add"} Task
          </Button>
        </Box>
      </Paper>
    </Grid>
  );
}
