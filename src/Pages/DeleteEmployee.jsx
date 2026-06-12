import axios from "axios";
import { useState } from "react";

function DeleteEmployee() {

  const [name, setName] = useState("");

  const [employees, setEmployees] = useState([]);

  // SEARCH EMPLOYEE

  const searchEmployee = async (value) => {

    setName(value);

    if (value.trim() === "") {

      setEmployees([]);

      return;
    }

    try {

      const response = await axios.get(
        `http://localhost:8080/employees/search/name/${value}`,
        {
          auth: {
            username: "admin",
            password: "admin123"
          }
        }
      );

      setEmployees(response.data);

    } catch (error) {

      console.log(error);

      setEmployees([]);
    }
  };

  // DELETE EMPLOYEE

  const deleteEmployee = async (id) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete?"
      );

    if (!confirmDelete) {

      return;
    }

    try {

      await axios.delete(
        `http://localhost:8080/employees/${id}`,
        {
          auth: {
            username: "admin",
            password: "admin123"
          }
        }
      );

      alert("Employee Deleted Successfully");

      setEmployees(
        employees.filter(
          (employee) => employee.id !== id
        )
      );

    } catch (error) {

      console.log(error);

      alert("Error Deleting Employee");
    }
  };

  return (

    <div
      style={{
        minHeight: "100vh",
        background:
        "linear-gradient(to right, #141e30, #243b55)",
        padding: "50px",
        fontFamily: "Arial"
      }}
    >

      {/* SEARCH BOX */}

      <div
        style={{
          width: "500px",
          margin: "0 auto",
          backgroundColor: "white",
          padding: "40px",
          borderRadius: "20px",
          boxShadow:
            "0px 10px 30px rgba(0,0,0,0.4)"
        }}
      >

        <h1
          style={{
            textAlign: "center",
            marginBottom: "30px",
            color: "#243b55"
          }}
        >
          Delete Employee
        </h1>

        <input
          type="text"
          placeholder="Type Employee Name"
          value={name}
          onChange={(e) =>
            searchEmployee(e.target.value)
          }
          style={{
            width: "100%",
            padding: "15px",
            borderRadius: "10px",
            border: "1px solid gray",
            fontSize: "16px",
            boxSizing: "border-box"
          }}
        />

      </div>

      {/* EMPLOYEE DROPDOWN */}

      <div
        style={{
          width: "500px",
          margin: "20px auto"
        }}
      >

        {

          employees.length > 0 && (

            <div
              style={{
                backgroundColor: "white",
                borderRadius: "15px",
                overflow: "hidden",
                boxShadow:
                  "0px 5px 15px rgba(0,0,0,0.3)"
              }}
            >

              {

                employees.map((employee) => (

                  <div
                    key={employee.id}
                    style={{
                      padding: "20px",
                      borderBottom:
                        "1px solid #e5e7eb",
                      display: "flex",
                      justifyContent:
                        "space-between",
                      alignItems: "center"
                    }}
                  >

                    <div>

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

                      <p
                        style={{
                          margin: "0",
                          color: "#555"
                        }}
                      >
                        Salary :
                        ₹{employee.salary}
                      </p>

                    </div>

                    <button
                      onClick={() =>
                        deleteEmployee(
                          employee.id
                        )
                      }
                      style={{
                        backgroundColor: "#ef4444",
                        color: "white",
                        border: "none",
                        padding:
                          "12px 18px",
                        borderRadius: "10px",
                        cursor: "pointer",
                        fontWeight: "bold"
                      }}
                    >
                      Delete
                    </button>

                  </div>
                ))
              }

            </div>
          )
        }

      </div>

    </div>
  );
}

export default DeleteEmployee;