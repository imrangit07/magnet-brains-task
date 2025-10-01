import { useState, useEffect } from "react";
import API from "../api";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

const TaskForm = () => {
   const { user } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();
  const [form, setForm] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "medium",
    status: "pending",
  });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(!!id);

 useEffect(() => {
  const fetchTask = async () => {
    if (!id) return;

    try {
      const res = await API.get(`/tasks/${id}`,{
        headers:{
          Authorization:`Bearer ${user.token}`
        }
      });
      const t = res.data;

      setForm({
        title: t.title || "",
        description: t.description || "",
        dueDate: t.dueDate
          ? new Date(t.dueDate).toISOString().slice(0, 10)
          : "",
        priority: t.priority || "medium",
        status: t.status || "pending",
      });
    } catch (err) {
      console.error(err);
    } finally {
      setFetching(false);
    }
  };

  fetchTask();
}, [id]);


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (id) {
        await API.put(`/tasks/${id}`, form);
      } else {
        await API.post("/tasks", form);
      }
      navigate("/tasks");
    } catch (err) {
      console.error(err);
      alert("There was an error saving the task. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="task-form-container">
        <div className="task-form-card">
          <div style={{ textAlign: 'center', padding: '2rem', color: '#6c757d' }}>
            Loading task details...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="task-form-container">
      <div className="task-form-card">
        <div className="task-form-header">
          <h1 className="task-form-title">
            {id ? "Edit Task" : "Create New Task"}
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="task-form">
          <div className="form-group">
            <label htmlFor="title" className="form-label">
              Task Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter a descriptive title for your task"
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description" className="form-label optional">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Provide details about your task (optional)"
              className="form-textarea"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="dueDate" className="form-label optional">
                Due Date
              </label>
              <input
                id="dueDate"
                name="dueDate"
                type="date"
                value={form.dueDate}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="priority" className="form-label">
                Priority
              </label>
              <select
                id="priority"
                name="priority"
                value={form.priority}
                onChange={handleChange}
                className="form-select"
              >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="status" className="form-label">
              Status
            </label>
            <select
              id="status"
              name="status"
              value={form.status}
              onChange={handleChange}
              className="form-select"
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="submit-button"
          >
            {loading ? "Saving..." : id ? "Update Task" : "Create Task"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;