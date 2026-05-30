import { useState } from "react";

import API from "../services/api";

function TaskForm({ fetchTasks }) {

  const [formData, setFormData] = useState({

    title: "",
    description: "",
    dueDate: "",
    reminder: "",
    priority: "Low",
    status: "Pending",

  });

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await API.post(
        "/tasks",
        formData
      );

      fetchTasks();

      setFormData({

        title: "",
        description: "",
        dueDate: "",
        reminder: "",
        priority: "Low",
        status: "Pending",

      });

    } catch (error) {

      console.log(error.response);

      alert(
        error.response?.data?.message ||
        "Failed to create task"
      );

    }
  };

  return (

    <form
      className="task-form"
      onSubmit={handleSubmit}
    >

      <input
        type="text"
        name="title"
        placeholder="Task Title"
        value={formData.title}
        onChange={handleChange}
        required
      />

      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
      />

      <input
        type="date"
        name="dueDate"
        value={formData.dueDate}
        onChange={handleChange}
      />

      {/* Reminder Input */}

      <input
        type="datetime-local"
        name="reminder"
        value={formData.reminder}
        onChange={handleChange}
      />

      <select
        name="priority"
        value={formData.priority}
        onChange={handleChange}
      >

        <option>Low</option>
        <option>Medium</option>
        <option>High</option>

      </select>

      <select
        name="status"
        value={formData.status}
        onChange={handleChange}
      >

        <option>Pending</option>
        <option>In Progress</option>
        <option>Completed</option>

      </select>

      <button type="submit">
        Add Task
      </button>

    </form>
  );
}

export default TaskForm;