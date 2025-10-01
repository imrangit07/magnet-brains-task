import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import API from "../api";
import { useAuth } from "../Context/AuthContext";


const TaskDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [updating, setUpdating] = useState(false);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState();

  const { user } = useAuth();
  const isAdmin = user.user.isAdmin;
  const fetchTask = async () => {
    try {
      const res = await API.get(`/tasks/${id}`,{
        headers:{
          Authorization:`Bearer ${user.token}`
        }
      });
      setTask(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTask();
  }, [id]);

  const fetchUsers = async () => {
    try {
      setError('');
      const response = await API.get('/users');
      setUsers(response.data);
    } catch (err) {
      console.error('Error fetching users:', err);
      setError('Failed to load users. Please try again.');
    }
  };
  console.log(users);
  console.log(task);


  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        await API.delete(`/tasks/${id}`);
        navigate("/tasks");
      } catch (err) {
        if (err.response?.status === 403) {
          alert("Permission denied: You can only delete tasks you created");
        } else {
          alert(
            "Failed to delete task: " +
            (err.response?.data?.message || err.message)
          );
        }
      }
    }
  };

  const updateField = async (changes) => {
    setUpdating(true);
    try {
      await API.put(`/tasks/${id}`, changes);
      await fetchTask();
    } catch (err) {
      console.error(err);
    } finally {
      setUpdating(false);
    }
  };

  // Assign user handler
  const assignUser = async (userId) => {
    setUpdating(true);
    try {
      await API.put(`/tasks/${id}/assign`, { assignedTo: userId });
      await fetchTask();
    } catch (err) {
      console.error(err);
    } finally {
      setUpdating(false);
    }
  };

  if (!task) return <div className="loading">Loading task details...</div>;

  return (
    <div className="task-details-container">
      <div className="task-details-header" style={{ display: 'flex', justifyContent: 'space-between' }}>
        <h1 className="task-title">
          {task.title.length > 30
            ? `${task.title.substring(0, 30)}...`
            : task.title
          }
        </h1>

        {/* User Assignment Dropdown */}
        {isAdmin &&
          <select
            value={task.assignedTo || ""}
            onChange={(e) => assignUser(e.target.value)}
            disabled={updating}
            className="priority-select"
          >
            <option value="">Assign to User</option>
            {users.map((user) => (
              <option key={user._id} value={user._id}>
                {user.name}
              </option>
            ))}
          </select>
        }
      </div>

      <div className="task-details-content">
        <div className="task-description">
          {task.description || "No description provided"}
        </div>

        <div className="task-meta">
          <div className="meta-item">
            <span className="meta-label">Due Date</span>
            <span className="meta-value">
              {task.dueDate
                ? new Date(task.dueDate).toLocaleDateString()
                : "No due date"}
            </span>
          </div>

          <div className="meta-item">
            <span className="meta-label">Priority</span>
            <span className={`meta-value priority-${task.priority}`}>
              {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
            </span>
          </div>

          <div className="meta-item">
            <span className="meta-label">Status</span>
            <span className={`meta-value status-${task.status}`}>
              {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
            </span>
          </div>

          {/* Show assigned user if any */}
          {isAdmin ? <>
            {task.assignedTo && (
              <div className="meta-item">
                <span className="meta-label">Assigned To</span>
                <span className="meta-value">
                  {(() => {
                    const assignedUser = users.find(u => u._id === task.assignedTo._id);
                    return assignedUser ? (assignedUser.name || assignedUser.email) : "Loading...";
                  })()}
                </span>
              </div>
            )}
          </>
            :
            <div className="meta-item">
              <span className="meta-label">Assigned To</span>
              <span className="meta-value">You</span>
            </div>
          }
        </div>
      </div>

      <div className="task-actions">
        {isAdmin &&
          <Link to={`/tasks/edit/${task._id}`} className="btn btn-primary">
            Edit Task
          </Link>}

        <button
          onClick={() =>
            updateField({
              status: task.status === "completed" ? "pending" : "completed",
            })
          }
          disabled={updating}
          className="btn btn-success"
        >
          {updating
            ? "Updating..."
            : task.status === "completed"
              ? "Mark as Pending"
              : "Mark as Completed"}
        </button>
        {isAdmin &&
          <select
            value={task.priority}
            onChange={(e) => updateField({ priority: e.target.value })}
            disabled={updating}
            className="priority-select"
          >
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>}

        <div style={{ display: 'flex', gap: '40px' }}>
          {isAdmin &&
            <button onClick={handleDelete} className="btn btn-danger" style={{ display: "block" }}>
              Delete Task
            </button>}
          <Link to="/tasks" className="btn btn-outline" style={{ display: "block" }}>
            Back to Tasks
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TaskDetails;