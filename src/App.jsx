import { Routes, Route }
from "react-router-dom";

import MainLogin from "./Pages/MainLogin";

import AdminLogin from "./Pages/AdminLogin";

import EmployeeLogin from "./Pages/EmployeeLogin";

import Dashboard from "./Pages/Dashboard";

import AddEmployee from "./Pages/AddEmployee";

import DeleteEmployee from "./Pages/DeleteEmployee";

import SearchEmployees from "./Pages/RetrieveEmployees";

import ViewEmployees from "./Pages/ViewEmployees";

import EmployeeLifecycleDashboard from "./Pages/EmployeeLifeCycleDashboard";

import BulkUpload from "./Pages/BulkUpload";

import UploadStatus from "./Pages/UploadStatus";

import EmployeeProfile from "./Pages/EmployeeProfile";


// Bootstrap JS
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";;


function App() {

  return (

    <Routes>

      <Route
        path="/"
        element={<MainLogin />}
      />

      <Route
        path="/admin-login"
        element={<AdminLogin />}
      />

      <Route
        path="/employee-login"
        element={<EmployeeLogin />}
      />

      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      <Route
        path="/add"
        element={<AddEmployee />}
      />

      <Route
        path="/delete"
        element={<DeleteEmployee />}
      />

      <Route
        path="/retrieve"
        element={<SearchEmployees />}
      />

      <Route
        path="/view"
        element={<ViewEmployees />}
      />

      <Route
        path="/employeelifecycledashboard"
        element={<EmployeeLifecycleDashboard />}
      />

      <Route
        path="/bulk-upload"
        element={<BulkUpload />}
     />

     <Route
    path="/upload-status/:jobId"
    element={<UploadStatus />}
    />

    <Route
    path="/employeeprofile"
    element={<EmployeeProfile />}
    />

    
<Route
  path="*"
  element={<MainLogin />}
/>

    </Routes>
  );
}

export default App;