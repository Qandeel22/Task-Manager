import React, { useContext, useState } from 'react'
import { BrowserRouter as Router,
  Routes,
  Route,
  Outlet,
  Navigate
} from "react-router-dom";
import Login from './pages/Auth/Login';
import SignUp from './pages/auth/SignUp';
import PrivateRoutes from './routes/PrivateRoutes';
import ManageTasks from './pages/Admin/ManageTasks';
import CreateTask from './pages/Admin/CreateTask';
import MyTasks from './pages/user/MyTasks';
import ViewTaskDetails from './pages/user/ViewTaskDetails';
import UserProvider, { UserContext } from './context/userContext';
import Dashboard from './pages/Admin/Dashboard';
import UserDashboard from './pages/user/UserDashboard';
import { Toaster } from 'react-hot-toast';
import ManageUsers from './pages/Admin/ManageUsers';



const App = () => {
  return(
      <UserProvider>
        <div>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />

          {/* Admin Routes inside PrivateRoutes */}
          <Route element={<PrivateRoutes allowRoles={{ admin: true }} />}>
            <Route path="/admin/dashboard" element={<Dashboard />} />
            <Route path="/admin/tasks" element={<ManageTasks />} />
            <Route path="/admin/create-task" element={<CreateTask />} />
            <Route path="/admin/users" element={<ManageUsers />} />
          </Route>

          {/* User Routes inside PrivateRoutes */}
          <Route element={<PrivateRoutes allowRoles={{ admin: true }} />}>
            <Route path="/user/dashboard" element={<UserDashboard />} />
            <Route path="/user/tasks" element={<MyTasks />} />
            <Route path="/user/tasks-details/:id" element={<ViewTaskDetails />} />
          </Route>

          {/*Default Route  */}
          <Route path='/' element={<Root/>} />
          </Routes>
      </Router>
    </div>

    <Toaster
    toastOptions={{
      className:"",
      style: {
        fontSize: "13px",
      },
    }}
    />
    </UserProvider>
  )
}

export default App
const Root = () => {
  const {user ,loading} = useContext(UserContext);

  if(loading) return <Outlet/>

  if(!user) {
    return < Navigate to="/login"/>
  }
  return user.role === "admin" ? <Navigate to="/admin/dashboard"/> : <Navigate to="/user/dashboard"/>
}