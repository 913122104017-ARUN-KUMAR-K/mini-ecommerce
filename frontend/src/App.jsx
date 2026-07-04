import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Admindashboard from "./Admin/Admindashboard";
import AdminRoutes from "./Components/AdminRoutes";
import UserRoutes from "./Components/UserRoutes";
import Dashboard from "./User/Dashboard";
import Register from "./User/Register";
function App() {

  return (
    
    <BrowserRouter>
      
      <Routes>
         <Route path="/" element={<Login/>} />
          <Route path="/register" element={<Register/>} />
        <Route path="/admindashboard/*" element={<AdminRoutes><Admindashboard/></AdminRoutes>}></Route>
        <Route path="/dashboard/*" element={<UserRoutes><Dashboard/></UserRoutes>} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;