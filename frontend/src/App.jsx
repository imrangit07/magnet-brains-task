import { Routes, Route } from "react-router-dom";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import TaskList from "./Pages/TaskList";
import TaskForm from "./Pages/TaskForm";
import TaskDetails from "./Pages/TaskDetails";
import ProtectedRoute from "./Components/ProtectedRoute";
import Layout from "./Layout";
import CreateUser from "./Pages/CreateUser";
import AllUser from "./Pages/AllUser";


function App() {
  return (

    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/tasks" element={
          <ProtectedRoute>
            <TaskList />
          </ProtectedRoute>
        } />
        <Route path="/tasks/new" element={
          <ProtectedRoute>
            <TaskForm />
          </ProtectedRoute>
        }
        />
        <Route path="/tasks/:id" element={
          <ProtectedRoute>
            <TaskDetails />
          </ProtectedRoute>
        }
        />
         <Route
            path="/tasks/edit/:id"
            element={
              <ProtectedRoute>
                <TaskForm />
              </ProtectedRoute>
            }
          />
         <Route
            path="/create-user"
            element={
              <ProtectedRoute>
                <CreateUser />
              </ProtectedRoute>
            }
          />
         <Route
            path="/users"
            element={
              <ProtectedRoute>
                <AllUser />
              </ProtectedRoute>
            }
          />

      </Route>
    </Routes>
  );
}

export default App;