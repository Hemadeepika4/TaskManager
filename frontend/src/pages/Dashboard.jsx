import { useEffect, useState } from "react";

import API from "../services/api";

import TaskForm from "../components/TaskForm";

import TaskCard from "../components/TaskCard";

import "../styles/dashboard.css";

function Dashboard() {
  const [tasks, setTasks] = useState([]);

  const [search, setSearch] =
    useState("");

  const [statusFilter,
    setStatusFilter] =
    useState("All");

  const [priorityFilter,
    setPriorityFilter] =
    useState("All");

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");

      setTasks(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  useEffect(() => {

    fetchTasks();

  }, []);

  const logout = () => {

    localStorage.removeItem("token");

    window.location.href = "/login";
  };

  // Filter Logic
  const filteredTasks =
    tasks.filter((task) => {

      const matchesSearch =

        task.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesStatus =

        statusFilter === "All"
        ||

        task.status ===
        statusFilter;

      const matchesPriority =

        priorityFilter === "All"
        ||

        task.priority ===
        priorityFilter;

      return (

        matchesSearch &&
        matchesStatus &&
        matchesPriority

      );
    });

  return (

    <div className="dashboard">

      <div className="dashboard-top">

        <div>

          <h1>Task Manager</h1>

          <p>
            Organize your tasks efficiently
          </p>

        </div>

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>

      </div>

      {/* Stats */}

      <div className="stats">

        <div className="card">

          <h2>Total Tasks</h2>

          <p>{tasks.length}</p>

        </div>

        <div className="card">

          <h2>Completed</h2>

          <p>
            {
              tasks.filter(
                (t) =>
                  t.status === "Completed"
              ).length
            }
          </p>

        </div>

        <div className="card">

          <h2>Pending</h2>

          <p>
            {
              tasks.filter(
                (t) =>
                  t.status === "Pending"
              ).length
            }
          </p>

        </div>

        <div className="card">

          <h2>In Progress</h2>

          <p>
            {
              tasks.filter(
                (t) =>
                  t.status === "In Progress"
              ).length
            }
          </p>

        </div>

      </div>

      {/* Search + Filters */}

      <div className="filters">

        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(
              e.target.value
            )
          }
        >

          <option>All</option>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>

        </select>

        <select
          value={priorityFilter}
          onChange={(e) =>
            setPriorityFilter(
              e.target.value
            )
          }
        >

          <option>All</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>

        </select>

      </div>

      {/* Add Task */}

      <TaskForm
        fetchTasks={fetchTasks}
      />

      {/* Tasks */}

      <div className="tasks">

        {
          filteredTasks.length > 0 ? (

            filteredTasks.map((task) => (

              <TaskCard
                key={task._id}
                task={task}
                fetchTasks={fetchTasks}
              />

            ))

          ) : (

            <div className="empty-state">

              <h2>
                No Tasks Found
              </h2>

              <p>
                Add a task to get started
              </p>

            </div>

          )
        }

      </div>

    </div>
  );
}

export default Dashboard;