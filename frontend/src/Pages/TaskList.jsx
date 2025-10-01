import { useEffect, useState } from "react";
import API from "../api";
import TaskCard from "../Components/TaskCard";
import Pagination from "../components/Pagination";
import { Link } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

const TaskList = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [taskUpdate,setTaskUpdate]=useState(false)

console.log(user);


  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await API.get(`/tasks?page=${page}`,{
        headers:{
          Authorization:`Bearer ${user.token}`
        }
      });
      setTasks(res.data.tasks);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [page,taskUpdate]);

  if (loading) {
    return (
      <div className="task-list-container">
        <div className="loading-state">Loading tasks...</div>
      </div>
    );
  }

  return (
    <div className="task-list-container">
      {/* Header Section */}
      <div className="task-list-header">
        <h1 className="task-list-title">My Tasks</h1>
        {user.user.isAdmin?
         <Link to="/tasks/new" className="new-task-btn">
          + Create New Task
        </Link>:null
      }
       
      </div>

      {/* Task Grid */}
      {tasks.length > 0 ? (
        <div className="task-grid">
          {tasks.map((task) => (
            <TaskCard key={task._id} task={task} onDeleted={()=>{setTaskUpdate(!taskUpdate)}} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p className="empty-state-text">No tasks found.</p>
          <Link to="/tasks/new" className="empty-state-link">
            Create your first task
          </Link>
        </div>
      )}

      {/* Pagination */}
      {tasks.length > 0 && (
        <div className="pagination-container">
          <Pagination page={page} totalPages={totalPages} setPage={setPage} />
        </div>
      )}
    </div>
  );
};

export default TaskList;