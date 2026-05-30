import { useState } from "react";

import API from "../services/api";

function TaskCard({
  task,
  fetchTasks,
}) {

  const [editing, setEditing] =
    useState(false);

  const [title, setTitle] =
    useState(task.title);

  const [description,
    setDescription] =
    useState(task.description);

  const deleteTask = async () => {

    try {

      await API.delete(
        `/tasks/${task._id}`
      );

      fetchTasks();

    } catch (error) {

      console.log(error);

    }
  };

  const updateTask = async () => {

    try {

      await API.put(
        `/tasks/${task._id}`,
        {
          title,
          description,
        }
      );

      setEditing(false);

      fetchTasks();

    } catch (error) {

      console.log(error);

    }
  };

  return (

    <div className="task-card">

      {
        editing ? (

          <>

            <input
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
            />

            <textarea
              value={description}
              onChange={(e) =>
                setDescription(
                  e.target.value
                )
              }
            />

          </>

        ) : (

          <>

            <div className="task-header">

              <div>

                <h3>{task.title}</h3>

                <p className="task-id">
                  {task.taskId}
                </p>

              </div>

              <span
                className={
                  task.priority
                    .toLowerCase()
                }
              >
                {task.priority}
              </span>

            </div>

            <p>
              {task.description}
            </p>

          </>

        )
      }

      <div className="task-footer">

        <span>

          Due:
          {" "}

          {
            task.dueDate
              ? new Date(
                  task.dueDate
                ).toLocaleDateString()
              : "N/A"
          }

        </span>

        <span
          className={
            task.status
              .toLowerCase()
              .replace(" ", "-")
          }
        >
          {task.status}
        </span>

      </div>

      <div className="task-actions">

        {
          editing ? (

            <button
              className="edit-btn"
              onClick={updateTask}
            >
              Save
            </button>

          ) : (

            <button
              className="edit-btn"
              onClick={() =>
                setEditing(true)
              }
            >
              Edit
            </button>

          )
        }

        <button
          className="delete-btn"
          onClick={deleteTask}
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default TaskCard;