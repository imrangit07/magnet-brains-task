import { Link } from "react-router-dom";
import API from "../api";
import { useState } from "react";
import { useAuth } from "../Context/AuthContext";


const TaskCard = ({ task, onUpdated, onDeleted }) => {
  const { user } = useAuth();
  const [localTask, setLocalTask] = useState(task);
  const [saving, setSaving] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const isAdmin = user.user.isAdmin;
  const toggleComplete = async () => {

    setSaving(true);
    try {
      const newStatus = localTask.status === "completed" ? "pending" : "completed";
      await API.put(`/tasks/${localTask._id}`, { status: newStatus },{
        headers:{
          Authorization:`Bearer ${user.token}`
        }
      });
      setLocalTask({ ...localTask, status: newStatus });
      if (onUpdated) onUpdated();
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const changePriority = async (e) => {
    const p = e.target.value;
    if (!isAdmin) return alert("You are not authorized to perform this action.");

    setSaving(true);
    try {
      await API.put(`/tasks/${localTask._id}`, { priority: p });
      setLocalTask({ ...localTask, priority: p });
      if (onUpdated) onUpdated();
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setSaving(true);
    if (!isAdmin) return alert("You are not authorized to perform this action.");
    try {
      await API.delete(`/tasks/${localTask._id}`);
      if (onDeleted) onDeleted(localTask._id);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
      setShowDeleteConfirm(false);
    }
  };

  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'high': return 'priority-high';
      case 'medium': return 'priority-medium';
      case 'low': return 'priority-low';
      default: return 'priority-medium';
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'completed': return 'status-completed';
      case 'in-progress': return 'status-in-progress';
      case 'pending': return 'status-pending';
      default: return 'status-pending';
    }
  };

  return (
    <div className={`task-card ${getPriorityClass(localTask.priority)}`}>
      {/* Header Section */}
      <div className="task-card-header">
        <div className="task-title-section">
          <Link to={`/tasks/${localTask._id}`} className="task-title">
            {localTask.title.length > 10
              ? `${localTask.title.substring(0, 10)}...`
              : localTask.title
            }
          </Link>
          <div className="task-meta">
            <span className={`task-status ${getStatusClass(localTask.status)}`}>
              {localTask.status}
            </span>
            <span className="task-date">
              Created: {new Date(localTask.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
        {localTask.dueDate && (
          <div className="due-date">
            <span className="due-label">Due:</span>
            {new Date(localTask.dueDate).toLocaleDateString()}
          </div>
        )}
      </div>

      {/* Description */}
      {localTask.description && (
        <div className="task-description">
          {localTask.description.length > 120
            ? `${localTask.description.slice(0, 120)}...`
            : localTask.description
          }
        </div>
      )}

      {/* Actions Section */}
      <div className="task-actions">
        <button
          onClick={toggleComplete}
          disabled={saving}
          className={`action-btn complete-btn ${localTask.status === 'completed' ? 'completed' : ''}`}
        >
          {saving ? '...' : localTask.status === 'completed' ? 'Undo Complete' : 'Mark Complete'}
        </button>
 {isAdmin &&
        <select
          value={localTask.priority}
          onChange={changePriority}
          disabled={saving}
          className="priority-select"
        >
          <option value="low">Low Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="high">High Priority</option>
        </select>
}
        <div style={{ display: 'flex', gap: '10px' }}>
          <Link to={`/tasks/${localTask._id}`} className="action-btn view-btn">
            view
          </Link>
          {isAdmin &&
            <>
              <Link to={`/tasks/edit/${localTask._id}`} className="action-btn edit-btn">
                Edit
              </Link>

              <button
                onClick={() => setShowDeleteConfirm(true)}
                disabled={saving}
                className="action-btn delete-btn"
              >
                Delete
              </button>
            </>
          }
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="delete-confirm-overlay">
          <div className="delete-confirm-modal">
            <h3>Confirm Delete</h3>
            <p>Are you sure you want to delete "{localTask.title}"?</p>
            <p className="delete-warning">This action cannot be undone.</p>
            <div className="delete-actions">
              <button
                onClick={handleDelete}
                disabled={saving}
                className="confirm-delete-btn"
              >
                {saving ? 'Deleting...' : 'Yes, Delete'}
              </button>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                disabled={saving}
                className="cancel-delete-btn"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskCard;