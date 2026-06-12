import axios from "axios";
import { useEffect, useState } from "react";

function EmployeeProfile() {

  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  useEffect(() => {
    getEmployees();
  }, []);

  const getEmployees = async () => {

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

        console.log(response.data);   // ADD THIS

        setEmployees(response.data);

    }
    catch(error){

        console.log(error);

    }

}
  return (

    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "linear-gradient(to right, #141e30, #243b55)",
        padding: "40px",
        fontFamily: "Arial"
      }}
    >

      {/* Employee List */}

      <div
        style={{
          width: "35%",
          background: "white",
          borderRadius: "20px",
          padding: "20px",
          marginRight: "30px",
          boxShadow: "0px 8px 20px rgba(0,0,0,0.3)",
          overflowY: "auto",
          maxHeight: "85vh"
        }}
      >

        <h2
          style={{
            textAlign: "center",
            color: "#243b55",
            marginBottom: "20px"
          }}
        >
          Employees
        </h2>

        {
          employees.map((employee) => (

            <div
              key={employee.id}
              onClick={() => setSelectedEmployee(employee)}
              style={{
                padding: "15px",
                marginBottom: "10px",
                borderRadius: "10px",
                backgroundColor: "#f3f4f6",
                cursor: "pointer",
                transition: "0.3s"
              }}
            >

              <h3
                style={{
                  margin: "0",
                  color: "#243b55"
                }}
              >
                {employee.name}
              </h3>

              <p
                style={{
                  margin: "5px 0",
                  color: "gray"
                }}
              >
                {employee.email}
              </p>

            </div>

          ))
        }

      </div>

      {/* Profile Card */}

      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >

        {

          selectedEmployee ? (

            <div
              style={{
                width: "450px",
                background: "white",
                borderRadius: "20px",
                padding: "30px",
                textAlign: "center",
                boxShadow: "0px 10px 25px rgba(0,0,0,0.3)"
              }}
            >

              <img
                src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                alt="Employee"
                style={{
                  width: "130px",
                  height: "130px",
                  borderRadius: "50%",
                  marginBottom: "20px"
                }}
              />

              <h2
                style={{
                  color: "#243b55"
                }}
              >
                {selectedEmployee.name}
              </h2>

              <hr />

              <div
                style={{
                  textAlign: "left",
                  marginTop: "20px",
                  fontSize: "18px"
                }}
              >

                <p>
                  <strong>ID :</strong> {selectedEmployee.id}
                </p>

                <p>
                  <strong>Email :</strong> {selectedEmployee.email}
                </p>

                <p>
                  <strong>Salary :</strong> ₹{selectedEmployee.salary}
                </p>

                <p>
                  <strong>Hire Date :</strong> {selectedEmployee.hireDate}
                </p>

                <p>
                  <strong>Status :</strong>

                  <span
                    style={{
                      color:
                        selectedEmployee.status === "Active"
                          ? "green"
                          : "red",
                      fontWeight: "bold",
                      marginLeft: "10px"
                    }}
                  >
                    {selectedEmployee.status}
                  </span>

                </p>

              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-around",
                  marginTop: "30px"
                }}
              >

                <button
                  style={{
                    backgroundColor: "#2563eb",
                    color: "white",
                    border: "none",
                    padding: "12px 20px",
                    borderRadius: "10px",
                    cursor: "pointer",
                    fontSize: "16px"
                  }}
                >
                  Edit
                </button>

                <button
                  style={{
                    backgroundColor: "#ef4444",
                    color: "white",
                    border: "none",
                    padding: "12px 20px",
                    borderRadius: "10px",
                    cursor: "pointer",
                    fontSize: "16px"
                  }}
                >
                  Delete
                </button>

              </div>

            </div>

          ) : (

            <div
              style={{
                color: "white",
                fontSize: "28px",
                fontWeight: "bold"
              }}
            >
              Select an Employee to View Profile
            </div>

          )

        }

      </div>

    </div>

  );

}

export default EmployeeProfile;