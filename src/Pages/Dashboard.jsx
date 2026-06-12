import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap-icons/font/bootstrap-icons.css";

function Dashboard() {

  const navigate = useNavigate();
  
  const [totalEmployees, setTotalEmployees] = useState(0);
  const [activeEmployees, setActiveEmployees] = useState(0);
  const [inactiveEmployees, setInactiveEmployees] = useState(0);

  useEffect(() => {

    const loggedIn = localStorage.getItem("isAdminLoggedIn");

    if (!loggedIn) {
      navigate("/");
    }

  }, [navigate]);

  const logout = () => {

  const confirmLogout = window.confirm(
    "Are you sure you want to logout?"
  );

  if (confirmLogout) {

    localStorage.removeItem("isAdminLoggedIn");

    navigate("/");
  }
};

useEffect(() => {

  const fetchEmployees = async () => {

    try {

      const response = await axios.get(
        "http://localhost:8080/employees",
       
        {
          auth: {
          username: "admin",
          password: "admin123"
        }
  }
      );
   const employees = response.data;

   setTotalEmployees(employees.length);

   const activeCount = employees.filter(
   emp => emp.status?.trim().toUpperCase() === "ACTIVE"
).length;

const inactiveCount = employees.filter(
  emp => emp.status?.trim().toUpperCase() === "INACTIVE"
).length;

setActiveEmployees(activeCount);
setInactiveEmployees(inactiveCount);
    } catch (error) {

      console.log(error);
    }
  };

  fetchEmployees();

}, []);

  const cardStyle = {
    width: "250px",
    height: "220px",
    background: "rgba(255,255,255,0.12)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "25px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    cursor: "pointer",
    textAlign: "center",
    transition: "0.4s",
    boxShadow: "0px 8px 25px rgba(0,0,0,0.3)"
  };

  const handleHover = (e, color) => {
    e.currentTarget.style.transform =
      "translateY(-12px) scale(1.05)";
    e.currentTarget.style.background = color;
  };

  const handleOut = (e) => {
    e.currentTarget.style.transform =
      "translateY(0px) scale(1)";
    e.currentTarget.style.background =
      "rgba(255,255,255,0.12)";
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#0f172a,#1e293b,#334155)",
        padding: "30px",
        fontFamily: "Poppins, sans-serif"
      }}
    >

      {/* Top Bar */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "40px"
        }}
      >
      <button
       className="btn btn-outline-light"
       onClick={logout}
      >
      <i className="bi bi-box-arrow-right me-2"></i>
      Logout
      </button>

        <div
          style={{
            color: "white",
            fontSize: "20px"
          }}
        >
          <i className="bi bi-person-circle fs-2"></i>
          <span style={{ marginLeft: "10px" }}>
            Admin
          </span>
        </div>

      </div>

      {/* Header */}

      <div
        style={{
          textAlign: "center",
          marginBottom: "50px"
        }}
      >
        <i
          className="bi bi-building"
          style={{
            fontSize: "60px",
            color: "#60a5fa"
          }}
        ></i>

        <h1
          style={{
            color: "white",
            marginTop: "15px",
            fontWeight: "bold"
          }}
        >
          Employee Management System
        </h1>

        <p
          style={{
            color: "#cbd5e1",
            fontSize: "18px"
          }}
        >
          Manage Employees, Reports and Lifecycle Operations
        </p>
      </div>

      {/* Statistics */}

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          flexWrap: "wrap",
          marginBottom: "50px"
        }}
      >

        <div className="card shadow-lg p-3 text-center" style={{ width: "180px" }}>
          <h2>{totalEmployees}</h2>
          <p>Total Employees</p>
        </div>

        <div className="card shadow-lg p-3 text-center" style={{ width: "180px" }}>
         <h2>{activeEmployees}</h2>
          <p>Active</p>
        </div>

        <div className="card shadow-lg p-3 text-center" style={{ width: "180px" }}>
          <h2>{inactiveEmployees}</h2>
          <p>Inactive</p>
        </div>

      </div>

      {/* Action Cards */}

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          flexWrap: "wrap"
        }}
      >

        {/* Add Employee */}

        <div
          style={cardStyle}
          onClick={() => navigate("/add")}
          onMouseOver={(e) =>
            handleHover(
              e,
              "linear-gradient(to right,#00c6ff,#0072ff)"
            )
          }
          onMouseOut={handleOut}
        >
          <i className="bi bi-person-plus-fill fs-1"></i>

          <h4>Add Employee</h4>

          <small>
            Register new employees
          </small>
        </div>

        {/* Delete Employee */}

        <div
          style={cardStyle}
          onClick={() => navigate("/delete")}
          onMouseOver={(e) =>
            handleHover(
              e,
              "linear-gradient(to right,#ff416c,#ff4b2b)"
            )
          }
          onMouseOut={handleOut}
        >
          <i className="bi bi-person-dash-fill fs-1"></i>

          <h4>Delete Employee</h4>

          <small>
            Remove employee records
          </small>
        </div>

        {/* Retrieve */}

        <div
          style={cardStyle}
          onClick={() => navigate("/retrieve")}
          onMouseOver={(e) =>
            handleHover(
              e,
              "linear-gradient(to right,#11998e,#38ef7d)"
            )
          }
          onMouseOut={handleOut}
        >
          <i className="bi bi-search fs-1"></i>

          <h4>Retrieve Employees</h4>

          <small>
            Search employee details
          </small>
        </div>

        {/* View */}

        <div
          style={cardStyle}
          onClick={() => navigate("/view")}
          onMouseOver={(e) =>
            handleHover(
              e,
              "linear-gradient(to right,#f7971e,#ffd200)"
            )
          }
          onMouseOut={handleOut}
        >
          <i className="bi bi-people-fill fs-1"></i>

          <h4>View Employees</h4>

          <small>
            Browse all employees
          </small>
        </div>

        {/* Lifecycle */}

        <div
          style={cardStyle}
          onClick={() =>
            navigate("/employeelifecycledashboard")
          }
          onMouseOver={(e) =>
            handleHover(
              e,
              "linear-gradient(to right,#8e2de2,#4a00e0)"
            )
          }
          onMouseOut={handleOut}
        >
          <i className="bi bi-bar-chart-line-fill fs-1"></i>

          <h4>Employee Lifecycle</h4>

          <small>
            Analytics and reporting
          </small>
        </div>


        {/* Bulk Upload */}

<div
  style={cardStyle}
  onClick={() => navigate("/bulk-upload")}
  onMouseOver={(e) =>
    handleHover(
      e,
      "linear-gradient(to right,#36D1DC,#5B86E5)"
    )
  }
  onMouseOut={handleOut}
>
  <i className="bi bi-file-earmark-excel-fill fs-1"></i>

  <h4>Bulk Upload</h4>

  <small>
    Upload Employees via Excel
  </small>
</div>

      </div>

      {/* Footer */}

      <div
        style={{
          textAlign: "center",
          marginTop: "70px",
          color: "#94a3b8"
        }}
      >
        © 2026 Employee Management System
      </div>

    </div>
  );
}

export default Dashboard;