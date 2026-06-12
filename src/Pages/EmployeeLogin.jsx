import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function EmployeeLogin() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [employee, setEmployee] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  // =========================
  // LOGIN
  // =========================

  const loginEmployee = async () => {

    try {

      const response = await axios.post(
        "http://localhost:8080/employees/login",
        {
          email,
          password
        }
      );
      console.log("Employee Data:", response.data);

      setEmployee(response.data);

      alert("Login Successful");

    } catch (error) {

      console.log(error);

      alert("Invalid Credentials");
    }
  };

  // =========================
  // LOGOUT
  // =========================

  const logout = () => {

    const confirmLogout =
      window.confirm("Are you sure you want to logout?");

    if (confirmLogout) {

      setEmployee(null);
      setEmail("");
      setPassword("");

      navigate("/");
    }
  };

  // =========================
  // UPDATE
  // =========================

  const updateEmployee = async () => {

    try {

      const response = await axios.put(
        `http://localhost:8080/employees/update/${employee.id}`,
        employee,
        {
          auth: {
            username: "employee",
            password: "emp123"
          }
        }
      );

      setEmployee(response.data);

      setIsEditing(false);

      alert("Profile Updated Successfully");

    } catch (error) {

      console.log(error);

      alert("Update Failed");
    }
  };

  // =========================
  // STYLES
  // =========================

  const inputStyle = {
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: "1px solid #d1d5db",
    marginBottom: "18px",
    fontSize: "15px",
    boxSizing: "border-box"
  };

  return (

    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#0f172a,#1e3a8a,#2563eb)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px",
        fontFamily: "Poppins, sans-serif"
      }}
    >

      <div
        style={{
          width: "500px",
          background: "white",
          borderRadius: "25px",
          overflow: "hidden",
          boxShadow:
            "0px 15px 40px rgba(0,0,0,0.3)"
        }}
      >

        {/* HEADER */}

        <div
          style={{
            background:
              "linear-gradient(to right,#2563eb,#06b6d4)",
            padding: "35px",
            textAlign: "center",
            color: "white"
          }}
        >

          <i
            className="bi bi-person-badge-fill"
            style={{
              fontSize: "55px"
            }}
          ></i>

          <h2
            style={{
              marginTop: "10px"
            }}
          >
            Employee Portal
          </h2>

          <p>
            Access and manage your profile
          </p>

        </div>

        <div
          style={{
            padding: "35px"
          }}
        >

          {/* LOGIN FORM */}

          {!employee && (

            <>

              <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                style={inputStyle}
              />

              <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                style={inputStyle}
              />

              <button
                onClick={loginEmployee}
                className="btn btn-primary w-100"
                style={{
                  padding: "12px",
                  fontSize: "18px"
                }}
              >
                <i className="bi bi-box-arrow-in-right me-2"></i>
                Login
              </button>

            </>
          )}

          {/* EMPLOYEE DETAILS */}

          {employee && (

            <>

              <div
                style={{
                  textAlign: "center",
                  marginBottom: "25px"
                }}
              >

                <i
                  className="bi bi-person-circle"
                  style={{
                    fontSize: "75px",
                    color: "#2563eb"
                  }}
                ></i>

                <h3
                  style={{
                    marginTop: "10px"
                  }}
                >
                  Welcome, {employee.name}
                </h3>

                <span
                  className={
                    employee.status === "Active"
                      ? "badge bg-success"
                      : "badge bg-danger"
                  }
                >
                  {employee.status}
                </span>

              </div>

              <input
                type="text"
                value={employee.name || ""}
                disabled={!isEditing}
                onChange={(e) =>
                  setEmployee({
                    ...employee,
                    name: e.target.value
                  })
                }
                style={inputStyle}
              />

              <input
                type="email"
                value={employee.email || ""}
                disabled={!isEditing}
                onChange={(e) =>
                  setEmployee({
                    ...employee,
                    email: e.target.value
                  })
                }
                style={inputStyle}
              />

              <input
                type="number"
                value={employee.salary || ""}
                disabled={!isEditing}
                onChange={(e) =>
                  setEmployee({
                    ...employee,
                    salary: e.target.value
                  })
                }
                style={inputStyle}
              />

              <input
                type="password"
                value={employee.password || ""}
                disabled={!isEditing}
                onChange={(e) =>
                  setEmployee({
                    ...employee,
                    password: e.target.value
                  })
                }
                style={inputStyle}
              />

              <select
                value={employee.status || "Active"}
                disabled={!isEditing}
                onChange={(e) =>
                  setEmployee({
                    ...employee,
                    status: e.target.value
                  })
                }
                style={inputStyle}
              >
                <option value="Active">
                  Active
                </option>

                <option value="Inactive">
                  Inactive
                </option>
              </select>

              {!isEditing ? (

                <button
                  onClick={() =>
                    setIsEditing(true)
                  }
                  className="btn btn-warning w-100 mb-3"
                >
                  <i className="bi bi-pencil-square me-2"></i>
                  Edit Profile
                </button>

              ) : (

                <button
                  onClick={updateEmployee}
                  className="btn btn-success w-100 mb-3"
                >
                  <i className="bi bi-check-circle me-2"></i>
                  Update Profile
                </button>

              )}

              <button
                onClick={logout}
                className="btn btn-outline-danger w-100"
              >
                <i className="bi bi-box-arrow-right me-2"></i>
                Logout
              </button>

            </>
          )}

        </div>

      </div>

    </div>
  );
}

export default EmployeeLogin;